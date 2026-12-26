import assert from 'node:assert/strict'
import { test } from 'node:test'
import worker, { listPhotos } from '../worker/photos.js'

const object = (key, uploaded = 1) => ({ key, etag: 'abcdef0123456789', uploaded: new Date(uploaded) })

// Returns two objects per page, so paging is exercised too.
const bucket = (...objects) => ({
  async list({ prefix, cursor = 0 }) {
    const found = objects.filter((item) => item.key.startsWith(prefix))
    return { objects: found.slice(cursor, cursor + 2), truncated: cursor + 2 < found.length, cursor: cursor + 2 }
  },
})

test('only the home photo and the trip photos are listed', async () => {
  const listing = await listPhotos(
    bucket(
      object('Photos/'),
      object('Photos/cut dog.jpg'),
      object('Photos/home.jpg', 1),
      object('Photos/home.PNG', 2),
      object('Photos/trip/'),
      object('Photos/trip/2020/'),
      object('Photos/trip/2020/10.jpg'),
      object('Photos/trip/2020/2.JPEG'),
      object('Photos/trip/2020/._2.jpg'),
      object('Photos/trip/2020/notes.txt'),
      object('Photos/trip/2020/deep/a.jpg'),
      object('Photos/trip/2019/annual.JPG'),
      object('Photos/trip/2021.jpg'),
      object('secret/2020.jpg'),
    ),
  )
  assert.deepEqual(listing, {
    home: { key: 'Photos/home.PNG', v: 'abcdef01' },
    years: [
      { year: 2019, cover: { key: 'Photos/trip/2019/annual.JPG', v: 'abcdef01' }, photos: [] },
      {
        year: 2020,
        cover: null,
        photos: [
          { key: 'Photos/trip/2020/2.JPEG', v: 'abcdef01' },
          { key: 'Photos/trip/2020/10.jpg', v: 'abcdef01' },
        ],
      },
    ],
  })
})

test('only our own pages may read the list from a browser', async () => {
  const env = { PHOTOS: bucket() }
  const get = (origin, init) =>
    worker.fetch(new Request('https://photos.xiao-hei.com/', { headers: { Origin: origin }, ...init }), env)
  assert.equal((await get('https://xiao-hei.com')).headers.get('Access-Control-Allow-Origin'), 'https://xiao-hei.com')
  assert.equal((await get('https://evil.test')).headers.get('Access-Control-Allow-Origin'), null)
  assert.equal((await get('https://xiao-hei.com', { method: 'POST' })).status, 405)
  assert.equal((await worker.fetch(new Request('https://photos.xiao-hei.com/x'), env)).status, 404)
})
