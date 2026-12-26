import { test } from 'node:test'
import assert from 'node:assert/strict'
import { anniversary, chinese, clock } from '../packages/shared/src/date.ts'
const at = (time) => anniversary(new Date(time + '+08:00'))

test('China midnight and leap years', () => {
  assert.equal(at('2019-12-26T12:00').days, 0)
  assert.equal(at('2026-12-25T23:59').countdown, '距相遇 7 周年还有 1 天')
  const day = at('2026-12-26T00:00')
  assert.equal(day.days, 2557)
  assert.equal(day.countdown, '相遇 7 周年快乐！')
  assert.equal(at('2026-12-27T00:00').countdown, '距相遇 8 周年还有 364 天')
  assert.equal(at('2027-12-26T18:00').countdown, '相遇 8 周年快乐！')
  assert.equal(at('2028-12-26T00:00').days, 3288)
})

test('clock shows China time whatever the browser zone', () => {
  assert.equal(clock(new Date('2026-12-25T23:59:08+08:00')), '23:59:08')
  assert.equal(clock(new Date('2026-12-25T16:00:00Z')), '00:00:00')
})

test('home page phases around the anniversary', () => {
  const phase = (t) => at(t).phase
  assert.equal(phase('2026-12-18T12:00'), 'daily')
  assert.equal(phase('2026-12-19T00:00'), 'soon')
  assert.equal(at('2026-12-19T00:00').remaining, 7)
  assert.equal(phase('2026-12-25T23:59'), 'soon')
  assert.equal(phase('2026-12-26T00:00'), 'day')
  assert.equal(phase('2026-12-26T23:59'), 'day')
  assert.equal(phase('2026-12-27T00:00'), 'daily')
  assert.equal(at('2026-12-26T09:00').iso, '2026-12-26')
})

test('years in words', () => {
  assert.deepEqual([1, 7, 10, 12, 20, 23].map(chinese), ['一', '七', '十', '十二', '二十', '二十三'])
})
