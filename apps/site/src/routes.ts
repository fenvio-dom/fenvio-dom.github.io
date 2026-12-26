export type Page = 'home' | 'album'

export const paths: Record<Page, string> = { home: '/', album: '/album/' }

// Old links still work: /#album opened the album, and /dog-life/ was the yard,
// which is gone. Any other unknown path shows the home page.
export function pageOf(pathname: string, hash = ''): Page {
  const path = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  if (path === paths.album || (path === paths.home && hash === '#album')) return 'album'
  return 'home'
}
