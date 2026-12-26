import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createAlbum, firstPhoto, openingPhoto, photoTitle } from '../apps/site/src/album.ts'

const baseUrl = 'https://img.xiao-hei.com'
const listing = {
  home: { key: 'Photos/home.jpg', v: 'aaaa1111' },
  years: [
    { year: 2020, cover: { key: 'Photos/trip/2020/annual.jpg', v: 'bbbb2222' }, photos: [{ key: 'Photos/trip/2020/西湖 #1.jpg' }] },
    { year: 2021, cover: null, photos: [{ key: 'Photos/trip/2021/IMG_0042.jpg' }] },
    { year: 2022, cover: null, photos: [] },
  ],
}

test('only years with photos appear, and nothing is invented for the others', () => {
  for (const config of [null, {}, { years: { 2020: ['file:///private.jpg', 'http://insecure.test/a.jpg', 'local.webp'] } }])
    assert.deepEqual(createAlbum(config), [])
  assert.deepEqual([...new Set(createAlbum({ baseUrl }, listing).map((p) => p.year))], [2020, 2021])
})

test('the photo of the year comes first and file names are encoded and versioned', () => {
  const [annual, lake, camera] = createAlbum({ baseUrl }, listing)
  assert.deepEqual(annual, {
    year: 2020, date: '2020', title: '', story: '', annual: true,
    src: baseUrl + '/Photos/trip/2020/annual.jpg?v=bbbb2222',
  })
  assert.equal(lake.src, baseUrl + '/Photos/trip/2020/%E8%A5%BF%E6%B9%96%20%231.jpg')
  assert.equal(lake.title, '西湖 #1')
  assert.equal(lake.annual, false)
  assert.equal(camera.title, '')
})

test('camera, chat and random file names are not used as titles', () => {
  for (const name of ['IMG_1234', 'DSC00012', '20240901_183000', 'mmexport1700000000000', '0a1b2c3d4e5f6a7b', '3', 'IMG_0001 (2)'])
    assert.equal(photoTitle('Photos/trip/2020/' + name + '.jpg'), '', name)
  for (const name of ['西湖', '0901 生日', 'first walk', 'IMG_公园'])
    assert.equal(photoTitle('Photos/trip/2020/' + name + '.jpg'), name, name)
})

test('a year listed by hand in photos.json replaces that year only', () => {
  const album = createAlbum(
    { baseUrl, years: { 2021: ['first.webp', { src: 'other/second.jpg', day: '09.01', place: '北京', story: '秋天' }] } },
    listing,
  )
  assert.equal(album.length, 4)
  assert.equal(album[2].src, baseUrl + '/first.webp')
  assert.deepEqual(album[3], {
    year: 2021, date: '2021.09.01', title: '北京', story: '秋天', annual: false, src: baseUrl + '/other/second.jpg',
  })
})

test('the home page shows Photos/home.jpg or no photo at all', () => {
  assert.deepEqual(firstPhoto({ baseUrl }, listing), { src: baseUrl + '/Photos/home.jpg?v=aaaa1111' })
  for (const none of [undefined, null, { home: null, years: listing.years }])
    assert.equal(firstPhoto({ baseUrl }, none), undefined)
})

test('annual.jpg listed among the other photos is still the photo of the year', () => {
  const [first, second] = createAlbum(
    { baseUrl },
    { home: null, years: [{ year: 2026, cover: null, photos: [{ key: 'Photos/trip/2026/aaa.jpg' }, { key: 'Photos/trip/2026/annual.jpg' }] }] },
  )
  assert.equal(first.annual, true)
  assert.equal(first.title, '')
  assert.equal(first.src, baseUrl + '/Photos/trip/2026/annual.jpg')
  assert.equal(second.title, 'aaa')
})

test('the album opens on this year, or the nearest year with an annual photo', () => {
  const photo = (year, annual = true) => ({ year, annual })
  const photos = [photo(2020), photo(2022), photo(2022, false), photo(2025, false), photo(2026)]
  const opens = (year) => photos[openingPhoto(photos, year)].year
  assert.equal(opens(2026), 2026)
  assert.equal(opens(2030), 2026)
  assert.equal(opens(2025), 2026) // 2025 has no annual photo
  assert.equal(opens(2021), 2020) // a tie goes to the earlier year
  assert.equal(openingPhoto([photo(2020, false), photo(2024, false)], 2026), 1)
})
