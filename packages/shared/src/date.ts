export type Phase = 'daily' | 'soon' | 'day'
export const soon = 7

// Compare calendar days in China, independent of the browser's time zone.
const day = 86400000
const start = Date.UTC(2019, 11, 26)

export function anniversary(now = new Date()) {
  const china = new Date(now.getTime() + 8 * 3600000)
  const year = china.getUTCFullYear()
  const today = Date.UTC(year, china.getUTCMonth(), china.getUTCDate())
  const thisYear = Date.UTC(year, 11, 26)
  const nextYear = today > thisYear ? year + 1 : year
  const days = Math.max(0, (today - start) / day)
  const remaining = (Date.UTC(nextYear, 11, 26) - today) / day
  const years = nextYear - 2019
  const date = china.toISOString().slice(0, 10).replaceAll('-', '.')
  const onDay = remaining === 0 && years > 0
  const countdown = onDay ? `相遇 ${years} 周年快乐！` : `距相遇 ${years} 周年还有 ${remaining} 天`
  // The home page changes with the calendar: the anniversary itself, the week
  // leading up to it, and every other day.
  const phase: Phase = onDay ? 'day' : remaining >= 1 && remaining <= soon ? 'soon' : 'daily'
  return { date, iso: date.replaceAll('.', '-'), years, days, remaining, onDay, phase, countdown }
}

const digits = '零一二三四五六七八九'
// 7 → 七, 12 → 十二, 20 → 二十, for counting years in words.
export function chinese(n: number) {
  if (n < 10) return digits[n]
  const tens = Math.floor(n / 10)
  return (tens > 1 ? digits[tens] : '') + '十' + (n % 10 ? digits[n % 10] : '')
}

// 2020 → 二零二零, a year read digit by digit.
export const spelled = (year: number) => String(year).replace(/\d/g, (d) => digits[Number(d)])

// Wall-clock time in China as HH:MM:SS.
export function clock(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600000).toISOString().slice(11, 19)
}

export type Calendar = ReturnType<typeof anniversary>
