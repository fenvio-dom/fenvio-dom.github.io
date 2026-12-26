import { useEffect, useRef, useState } from 'react'
import { useSite } from '@memories/shared/site'
import { createAlbum, firstPhoto, loadListing, loadSettings, type FirstPhoto, type Photo } from './album'
import { Router, useNav } from './router'
import { Header } from './Stationery'
import { Home } from './pages/Home'
import { Album } from './pages/Album'

// Start reading photos.json right away, so the album is ready when it opens.
const settings = loadSettings().then(async (config) => {
  const listing = await loadListing(config)
  return { photos: createAlbum(config, listing), first: firstPhoto(config, listing) }
})

function useSettings() {
  const [value, setValue] = useState<{ photos: Photo[]; first?: FirstPhoto }>()
  useEffect(() => {
    let live = true
    settings.then((next) => live && setValue(next))
    return () => {
      live = false
    }
  }, [])
  return value
}

export function App() {
  return (
    <Router>
      <Pages />
    </Router>
  )
}

function Pages() {
  const { page } = useNav()
  const { today, openLetter } = useSite()
  const loaded = useSettings()
  const main = useRef<HTMLElement>(null)
  const shown = useRef(page)

  useEffect(() => {
    document.title = (page === 'album' ? '时光相册 · ' : '') + today.countdown + ' · 小狗，出门了'
  }, [page, today])

  // After switching pages, start at the top and move focus to the new content.
  useEffect(() => {
    if (shown.current === page) return
    shown.current = page
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [page])

  return (
    <>
      <Header openLetter={() => openLetter()} />
      <main ref={main} tabIndex={-1}>
        {page === 'home' ? (
          <Home first={loaded?.first} />
        ) : loaded ? (
          <Album photos={loaded.photos} />
        ) : (
          <p className="loading">正在翻开相册…</p>
        )}
      </main>
    </>
  )
}
