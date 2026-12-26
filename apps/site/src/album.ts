import { imageReferrer } from '@memories/shared/images'

export interface Photo {
  year: number
  date: string
  // The place or the file name; empty when there is nothing worth showing.
  title: string
  story: string
  src: string
  // The photo of the year, from Photos/trip/<year>/annual.jpg.
  annual: boolean
}

// What the photo Worker (worker/photos.js) reports about the R2 bucket.
export interface Entry {
  key: string
  v?: string
}
export interface Listing {
  home: Entry | null
  years: { year: number; cover: Entry | null; photos: Entry[] }[]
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

function directoryOf(settings: Record<string, unknown>): string | undefined {
  return imageUrl(settings.baseUrl)
    ?.replace(/[?#].*$/, '')
    .replace(/\/?$/, '/')
}

function entryUrl(entry: unknown, directory: string | undefined): string | undefined {
  if (!directory || !isRecord(entry) || typeof entry.key !== 'string') return
  const path = entry.key.split('/').map(encodeURIComponent).join('/')
  const version = typeof entry.v === 'string' ? '?v=' + encodeURIComponent(entry.v) : ''
  return imageUrl(path + version, directory)
}

// Camera, chat app and random file names say nothing, so they are not shown.
const meaningless =
  /^(?:(?:img|dsc|dscf|dscn|pxl|mvimg|mmexport|wx_camera|screenshot|微信图片)?[\d\s_\-.()~]*|[0-9a-f]{16,}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i

export function photoTitle(key: string): string {
  const name = key.slice(key.lastIndexOf('/') + 1).replace(/\.[^.]*$/, '')
  return meaningless.test(name) ? '' : name
}

// Years and photos come from the bucket. photos.json can still list a year by
// hand under "years", which then replaces what the bucket holds for that year.
export function createAlbum(config: unknown, listing?: Listing | null): Photo[] {
  const settings = isRecord(config) ? config : {}
  const manual = isRecord(settings.years) ? settings.years : {}
  const directory = directoryOf(settings)
  const years = new Map<number, Photo[]>()

  for (const { year, cover, photos } of listing?.years ?? []) {
    const found: Photo[] = []
    const add = (entry: Entry, annual: boolean) => {
      const src = entryUrl(entry, directory)
      if (src)
        found.push({ year, date: String(year), title: annual ? '' : photoTitle(entry.key), story: '', src, annual })
    }
    if (cover) add(cover, true)
    // The Worker may report annual.jpg among the other photos; it is still the
    // photo of the year, so it goes first and its file name is not shown.
    const annual = (entry: Entry) => /\/annual\.[^./]+$/i.test(entry.key)
    for (const photo of photos.filter(annual)) add(photo, true)
    for (const photo of photos.filter((entry) => !annual(entry))) add(photo, false)
    years.set(year, found)
  }

  for (const [key, entries] of Object.entries(manual)) {
    if (!/^\d{4}$/.test(key) || !Array.isArray(entries)) continue
    const found: Photo[] = []
    for (const entry of entries) {
      const item: Record<string, unknown> = isRecord(entry) ? entry : { src: entry }
      const src = imageUrl(item.src, directory)
      if (!src) continue
      found.push({
        year: Number(key),
        date: typeof item.day === 'string' ? key + '.' + item.day : key,
        title: typeof item.place === 'string' ? item.place : '',
        story: typeof item.story === 'string' ? item.story : '',
        src,
        annual: false,
      })
    }
    if (found.length) years.set(Number(key), found)
  }

  return [...years].sort(([a], [b]) => a - b).flatMap(([, photos]) => photos)
}

// The album opens on this year's annual photo, or else the one from the nearest
// year (the earlier one on a tie). Without any annual photo, the nearest year.
export function openingPhoto(photos: Photo[], year: number): number {
  const covers = photos.filter((photo, index) => photo.year !== photos[index - 1]?.year)
  const annual = covers.filter((photo) => photo.annual)
  const nearest = (annual.length ? annual : covers).reduce((best, photo) =>
    Math.abs(photo.year - year) < Math.abs(best.year - year) ? photo : best,
  )
  return photos.indexOf(nearest)
}

export interface FirstPhoto {
  src: string
}

// The home page photo on the anniversary: Photos/home.jpg in the bucket, or nothing.
export function firstPhoto(config: unknown, listing?: Listing | null): FirstPhoto | undefined {
  const src = entryUrl(listing?.home, directoryOf(isRecord(config) ? config : {}))
  return src ? { src } : undefined
}

export async function loadSettings(): Promise<unknown> {
  try {
    const response = await fetch('/photos.json', { signal: AbortSignal.timeout(3000) })
    if (!response.ok) throw new Error(String(response.status))
    return await response.json()
  } catch {
    return null
  }
}

function exists(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const image = new Image()
    image.referrerPolicy = imageReferrer(src)
    image.onload = () => resolve(true)
    image.onerror = () => resolve(false)
    image.src = src
  })
}

// Without the Worker a browser cannot see what is in a folder, but it can still
// try the known address of the home photo and of each year's photo.
async function findKnown(directory: string | undefined): Promise<Listing> {
  const find = async (key: string) => {
    const src = entryUrl({ key }, directory)
    return src && (await exists(src)) ? { key } : null
  }
  const home = find('Photos/home.jpg')
  const years = await Promise.all(
    Array.from({ length: new Date().getFullYear() - 2018 }, async (_, i) => {
      const year = 2019 + i
      const cover = await find(`Photos/trip/${year}/annual.jpg`)
      return cover ? { year, cover, photos: [] } : undefined
    }),
  )
  return { home: await home, years: years.filter((year) => year !== undefined) }
}

export async function loadListing(config: unknown): Promise<Listing> {
  const settings = isRecord(config) ? config : {}
  try {
    if (typeof settings.api !== 'string') throw new Error('no api')
    const response = await fetch(settings.api, { signal: AbortSignal.timeout(4000) })
    if (!response.ok) throw new Error(String(response.status))
    const listing: unknown = await response.json()
    if (!isRecord(listing) || !Array.isArray(listing.years)) throw new Error('bad listing')
    return listing as unknown as Listing
  } catch (error) {
    console.warn('照片清单读取失败，只查找首页照片和年度照片', error)
    return findKnown(directoryOf(settings))
  }
}
