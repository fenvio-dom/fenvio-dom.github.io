import { test } from 'node:test'
import assert from 'node:assert/strict'
import { anniversary } from '../packages/shared/src/date.ts'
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
