import { PGlite } from '@electric-sql/pglite'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('RLS separates visitors, other accounts and both members', async () => {
  const db = new PGlite()
  try {
    // Minimal fixtures for the Supabase roles, request identity and storage tables.
    await db.exec(`
      create role anon; create role authenticated;
      create schema auth;create schema storage;
      create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as
        $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      create table storage.buckets(id text primary key, name text, public boolean);
      create table storage.objects(bucket_id text,name text);
      alter table storage.objects enable row level security;
      grant usage on schema auth,storage to anon,authenticated;
      grant select on storage.objects to anon,authenticated;
    `)
    await db.exec(await readFile('supabase/migrations/202612240001_access.sql', 'utf8'))
    const ids = [1, 2, 3].map((i) => '00000000-0000-0000-0000-00000000000' + i)
    for (const id of ids) await db.query('insert into auth.users values ($1)', [id])
    await db.exec(`
      insert into public.household values (1,'${ids[0]}'),(2,'${ids[1]}');
      insert into public.entries(kind,title,object_path) values
        ('photo','A','one'),('letter','B',null),('photo','C','two');
      update public.entries set visibility='public' where title='A';
      insert into storage.objects values ('memories','one'),('memories','two'),('memories','orphan'),('other','one');
    `)
    const rows = async (sql) => (await db.query(sql)).rows
    const view = async () => [
      (await rows('select title from entries order by title')).map((r) => r.title).join(''),
      (await rows('select name from storage.objects order by name')).map((r) => r.name).join(','),
    ]
    const login = async (i) =>
      db.exec(`reset role;set role authenticated;set request.jwt.claim.sub='${ids[i]}'`)
    await db.exec('set role anon')
    assert.deepEqual(await view(), ['A', 'one'])
    await assert.rejects(db.exec("update entries set visibility='members'"))
    await assert.rejects(db.exec("select care('feed')"))
    await login(2)
    assert.deepEqual(await view(), ['A', 'one'])
    assert.deepEqual(await rows("update entries set visibility='public' returning title"), [])
    assert.deepEqual(await rows('select * from puppy'), [])
    await assert.rejects(db.exec("select care('feed')"))
    await assert.rejects(db.exec('update household set user_id=auth.uid()'))
    for (const n of [0, 1]) {
      await login(n)
      assert.deepEqual(await view(), ['ABC', 'one,two'])
      await assert.rejects(db.exec("update entries set body='anonymous edit'"))
      await assert.rejects(db.exec('update puppy set energy=101'))
      await assert.rejects(db.exec("select care('invalid')"))
      await db.exec("select care('play')")
    }
    assert.equal((await rows('select energy from puppy'))[0].energy, 60)
    await db.exec(
      "update entries set visibility='members' where title='A';update entries set visibility='public' where title='B';reset role; set role anon",
    )
    assert.deepEqual(await view(), ['B', ''])
  } finally {
    await db.close()
  }
})
