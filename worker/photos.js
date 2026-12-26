// Lists the site's photos in the R2 bucket, so uploading a file is all it takes.
//   Photos/home.jpg              the photo on the home page
//   Photos/trip/2020/annual.jpg  the photo of the year
//   Photos/trip/2020/<name>.jpg  every other photo of that year
// Only those keys are ever listed. Nothing else in the bucket is exposed.
const IMAGE = '\\.(?:jpe?g|png|webp|gif|avif)$'
const HOME = new RegExp('^Photos/home' + IMAGE, 'i')
const COVER = new RegExp('^Photos/trip/(\\d{4})/annual' + IMAGE, 'i')
const IN_YEAR = new RegExp('^Photos/trip/(\\d{4})/[^./][^/]*' + IMAGE, 'i')
const ORIGINS = ['https://xiao-hei.com', 'https://www.xiao-hei.com', 'http://localhost:5173']

async function list(bucket, prefix) {
  const objects = []
  let cursor
  do {
    const page = await bucket.list({ prefix, cursor })
    objects.push(...page.objects)
    cursor = page.truncated ? page.cursor : undefined
  } while (cursor)
  return objects
}

// The version changes when a file is replaced, so browsers fetch the new picture
// instead of the cached one.
const entry = (object) => ({ key: object.key, v: object.etag.slice(0, 8) })
// home.jpg and home.png can both exist; the one uploaded last wins.
const newest = (a, b) => (a && a.uploaded > b.uploaded ? a : b)

export async function listPhotos(bucket) {
  const [homes, trips] = await Promise.all([list(bucket, 'Photos/home.'), list(bucket, 'Photos/trip/')])

  let home
  for (const object of homes) if (HOME.test(object.key)) home = newest(home, object)

  const years = new Map()
  const year = (value) => {
    if (!years.has(value)) years.set(value, { cover: undefined, photos: [] })
    return years.get(value)
  }
  for (const object of trips) {
    const cover = COVER.exec(object.key)
    if (cover) {
      const found = year(Number(cover[1]))
      found.cover = newest(found.cover, object)
      continue
    }
    const inside = IN_YEAR.exec(object.key)
    if (inside) year(Number(inside[1])).photos.push(object)
  }

  return {
    home: home ? entry(home) : null,
    years: [...years]
      .sort(([a], [b]) => a - b)
      .map(([value, { cover, photos }]) => ({
        year: value,
        cover: cover ? entry(cover) : null,
        photos: photos.sort((a, b) => a.key.localeCompare(b.key, 'zh', { numeric: true })).map(entry),
      })),
  }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 })
    if (new URL(request.url).pathname !== '/') return new Response('Not found', { status: 404 })
    const headers = { 'Cache-Control': 'public, max-age=60', Vary: 'Origin' }
    const origin = request.headers.get('Origin')
    if (ORIGINS.includes(origin)) headers['Access-Control-Allow-Origin'] = origin
    return Response.json(await listPhotos(env.PHOTOS), { headers })
  },
}
