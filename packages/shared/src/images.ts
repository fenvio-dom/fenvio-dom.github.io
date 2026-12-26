// Our image host only accepts requests that name this site as the referrer,
// so send the bare origin there. Every other host gets no referrer at all.
export const imageHost = 'img.xiao-hei.com'

export function imageReferrer(src: string): 'strict-origin' | 'no-referrer' {
  try {
    const url = new URL(src, 'https://xiao-hei.com')
    return url.protocol === 'https:' && url.hostname === imageHost ? 'strict-origin' : 'no-referrer'
  } catch {
    return 'no-referrer'
  }
}
