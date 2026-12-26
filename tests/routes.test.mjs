import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pageOf } from '../apps/site/src/routes.ts'

test('addresses map to the two pages, old links included', () => {
  for (const path of ['/', '/index.html', '/dog-life/', '/dog-life', '/nothing/here', '/album/x']) assert.equal(pageOf(path), 'home', path)
  for (const path of ['/album/', '/album', '/album/index.html']) assert.equal(pageOf(path), 'album', path)
  assert.equal(pageOf('/', '#album'), 'album')
  assert.equal(pageOf('/', '#other'), 'home')
})
