import type { Entry } from '@memories/shared/cloud'

// These illustrations and their captions are intentionally public.
const memories = [
  { year: 2020, place: '山水之间', story: '一叶小舟划过，水面上的山也跟着晃了晃。' },
  { year: 2021, place: '山中小阁', story: '穿过一片松林，抬头看见红色的屋檐。' },
  { year: 2022, place: '草地午后', story: '找一棵大树，坐到影子慢慢变长。' },
  { year: 2023, place: '雪山与湖', story: '抬头一座雪山，低头又是一座。' },
  { year: 2024, place: '古城落日', story: '太阳落到城楼后面，屋檐镶上了一道金边。' },
  { year: 2025, place: '江边晚风', story: '桥上的灯一盏盏亮起来，江面也有了星星。' },
  { year: 2026, place: '灯火夜市', story: '沿着一串串灯笼，慢慢走进夜色。' },
]
export interface Photo {
  year: number
  date: string
  place: string
  story: string
  illustration: string
  src: string
  entry?: Entry
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function imageUrl(value: unknown, base?: string): string | undefined {
  if (typeof value !== 'string' || !value.trim()) return
  try {
    const url = new URL(value.trim(), base)
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    return
  }
}

export function createAlbum(config: unknown): Photo[] {
  const settings = isRecord(config) ? config : {}
  const years = isRecord(settings.years) ? settings.years : {}
  const directory = imageUrl(settings.baseUrl)
    ?.replace(/[?#].*$/, '')
    .replace(/\/?$/, '/')

  return memories.flatMap(({ year, place, story }) => {
    const illustration = `/assets/${year}.svg`
    const original = { year, date: String(year), place, story, illustration }
    const entries = years[year]
    if (!Array.isArray(entries) || !entries.length) {
      return [{ ...original, src: directory ? directory + year + '.webp' : illustration }]
    }
    const photos: Photo[] = []
    for (const entry of entries) {
      const item: Record<string, unknown> = isRecord(entry) ? entry : { src: entry }
      const src = imageUrl(item.src, directory)
      if (!src) continue
      photos.push({
        ...original,
        src,
        date: typeof item.day === 'string' ? year + '.' + item.day : original.date,
        place: typeof item.place === 'string' ? item.place : place,
        story: typeof item.story === 'string' ? item.story : story,
      })
    }
    return photos.length ? photos : [{ ...original, src: illustration }]
  })
}

export async function loadAlbum(): Promise<Photo[]> {
  try {
    const response = await fetch('/photos.json', { signal: AbortSignal.timeout(3000) })
    if (!response.ok) throw new Error(String(response.status))
    return createAlbum(await response.json())
  } catch {
    return createAlbum(null)
  }
}

export function withEntries(base: Photo[], entries: Entry[]): Photo[] {
  const remote = entries
    .filter((e) => e.kind === 'photo' && e.object_path)
    .map((entry) => {
      const year = Number(entry.taken_on.slice(0, 4))
      const illustration = base.find((p) => p.year === year)?.illustration ?? '/assets/dog.svg'
      return {
        year,
        illustration,
        src: illustration,
        entry,
        place: entry.title,
        story: entry.body,
        date: entry.taken_on.replaceAll('-', '.'),
      }
    })
  return [...remote, ...base].sort((a, b) => a.year - b.year)
}
