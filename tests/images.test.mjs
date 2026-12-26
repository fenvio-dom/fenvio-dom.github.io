import assert from 'node:assert/strict'
import { test } from 'node:test'
import { imageReferrer } from '../packages/shared/src/images.ts'

test('only our HTTPS image host receives the site origin', () => {
  assert.equal(imageReferrer('https://img.xiao-hei.com/a.webp'), 'strict-origin')
  assert.equal(imageReferrer('https://IMG.xiao-hei.com/a%20b.jpg'), 'strict-origin')
  for (const src of [
    'http://img.xiao-hei.com/a.webp',
    'https://img.xiao-hei.com.evil.test/a.webp',
    'https://evil.test/?u=img.xiao-hei.com',
    'https://cdn.example.org/a.webp',
    '/assets/2020.svg',
    'not a url::',
  ])
    assert.equal(imageReferrer(src), 'no-referrer', src)
})
