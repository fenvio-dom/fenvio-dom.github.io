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
  return { date, years, days, onDay, countdown }
}

export type Calendar = ReturnType<typeof anniversary>
