import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createAlbum } from '../apps/album/src/album.ts'

test('empty or invalid settings keep every illustration', () => {
  for (const config of [
    null,
    {},
    { years: { 2020: ['file:///private.jpg', 'http://insecure.test/a.jpg', 'local.webp'] } },
  ]) {
    const album = createAlbum(config)
    assert.equal(album.length, 7)
    album.forEach((p, i) => assert.equal(p.src, '/assets/' + (2020 + i) + '.svg'))
  }
})

test('CDN directory supports custom paths and per-photo details', () => {
  const album = createAlbum({
    baseUrl: 'https://cdn.example.org/us',
    years: { 2021: ['first.webp', { src: 'other/second.jpg', day: '09.01', place: '北京', story: '秋天' }] },
  })
  assert.equal(album.length, 8)
  assert.equal(album[0].src, 'https://cdn.example.org/us/2020.webp')
  assert.equal(album[1].src, 'https://cdn.example.org/us/first.webp')
  assert.equal(album[2].src, 'https://cdn.example.org/us/other/second.jpg')
  assert.equal(album[2].date, '2021.09.01')
  assert.equal(album[2].place, '北京')
  assert.equal(album[2].story, '秋天')
  assert.equal(album[3].year, 2022)
})

test('a single direct URL overrides only its own year', () => {
  const link = 'https://images.example.org/path/a.jpg?width=900'
  const album = createAlbum({ years: { 2023: [link] } })
  assert.equal(album[3].src, link)
  assert.equal(album[4].src, album[4].illustration)
})
