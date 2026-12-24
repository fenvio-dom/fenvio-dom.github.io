import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSite, Visibility } from '@memories/shared/site'
import { cloud } from '@memories/shared/cloud'
import { withEntries } from './album'
import type { MouseEvent, TouchEvent } from 'react'
import type { Photo } from './album'
import { Header, Introduction } from './Stationery'

const wrap = (n: number, count: number) => (n + count) % count
const pad = (n: number) => String(n).padStart(2, '0')

function Picture({ photo, id }: { photo: Photo; id?: string }) {
  const [failed, setFailed] = useState<string>()
  const [image, setImage] = useState<{ path: string; url: string }>()
  const path = photo.entry?.object_path
  useEffect(() => {
    if (!path || !cloud) return
    let stopped = false
    let url = ''
    cloud.storage
      .from('memories')
      .download(path)
      .then(({ data }) => {
        if (stopped || !data) return
        url = URL.createObjectURL(data)
        setImage({ path, url })
      })
    return () => {
      stopped = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [path])
  const source = path && image?.path === path ? image.url : photo.src
  const src = source === failed ? photo.illustration : source
  return (
    <img
      id={id}
      src={src}
      referrerPolicy="no-referrer"
      fetchPriority={id === 'heroPhoto' ? 'high' : 'auto'}
      alt={id === 'heroPhoto' || id === 'full' ? photo.place + ' · ' + photo.date : ''}
      onError={src === photo.illustration ? undefined : () => setFailed(src)}
    />
  )
}

function Arrow({ label, prev, move }: { label: string; prev?: boolean; move: (delta: number) => void }) {
  return (
    <button
      className={prev ? 'round prev' : 'round next'}
      aria-label={label}
      onClick={() => move(prev ? -1 : 1)}
    >
      <svg className="icon">
        <use href="#arrow" />
      </svg>
    </button>
  )
}

function closeBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close()
}

export function App({ photos }: { photos: Photo[] }) {
  const { today, openLetter, entries } = useSite()
  const slides = useMemo(() => withEntries(photos, entries), [photos, entries])
  return (
    <Gallery
      key={slides.map((p) => p.entry?.id ?? p.year).join(':')}
      photos={slides}
      today={today}
      openLetter={openLetter}
    />
  )
}

function Gallery({
  photos,
  today,
  openLetter,
}: {
  photos: Photo[]
  today: ReturnType<typeof useSite>['today']
  openLetter: () => void
}) {
  const [current, setCurrent] = useState(0)
  const album = useRef<HTMLDialogElement>(null)

  const strip = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // A year has one cover, but may have several pages in the album.
  const covers = useMemo(
    () =>
      photos.flatMap((photo, index) => (photo.year !== photos[index - 1]?.year ? [{ ...photo, index }] : [])),
    [photos],
  )
  const photo = photos[current]
  const yearIndex = covers.findIndex((cover) => cover.year === photo.year)
  const nextCover = covers[wrap(yearIndex + 1, covers.length)]

  const openAlbum = () => album.current?.showModal()
  const move = useCallback(
    (delta: number) => {
      if (document.querySelector('#letter[open]')) return
      if (album.current?.open) {
        setCurrent((index) => wrap(index + delta, photos.length))
      } else {
        setCurrent(covers[wrap(yearIndex + delta, covers.length)].index)
      }
    },
    [covers, photos.length, yearIndex],
  )

  useEffect(() => {
    const row = strip.current
    const selected = row?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (row && selected && row.scrollWidth > row.clientWidth) {
      row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.clientWidth) / 2
    }
  }, [yearIndex])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || document.querySelector('#letter[open]')) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move])

  const swipe = {
    onTouchStart(event: TouchEvent) {
      const point = event.touches[0]
      touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!touch.current) return
      const dx = event.changedTouches[0].clientX - touch.current.x
      const dy = event.changedTouches[0].clientY - touch.current.y
      touch.current = null
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) move(dx < 0 ? 1 : -1)
    },
  }

  return (
    <>
      <Header openAlbum={openAlbum} openLetter={openLetter} />
      <main>
        <section className="cover" aria-label={today.countdown}>
          <Introduction today={today} openAlbum={openAlbum} />
          <div className="stack" {...swipe}>
            <div className="backprint">
              <Picture photo={nextCover} id="backPhoto" />
            </div>
            <button className="print" onClick={openAlbum} aria-label="放大查看">
              <Picture photo={photo} id="heroPhoto" />
              <span className="caption" aria-live="polite">
                <svg className="icon">
                  <use href="#pin" />
                </svg>
                <span id="place">{photo.place}</span>
                <span id="when">{photo.date}</span>
                <svg viewBox="0 0 50 45" className="sketch" aria-hidden="true">
                  <path d="M23 39C-9 19 4-4 20 18 35-8 54 6 23 39ZM26 39C-9 18 5 2 20 20 36-5 51 7 21 41" />
                </svg>
              </span>
            </button>
            <i className="tape" />
            <svg className="spark s1">
              <use href="#spark" />
            </svg>
            <svg className="spark s2">
              <use href="#spark" />
            </svg>
            <svg viewBox="0 0 82 72" className="rays" aria-hidden="true">
              <path d="M8 38Q16 17 25 6M28 47Q54 24 62 24M38 63l36-3" />
            </svg>
          </div>
        </section>
        <section className="timeline" aria-label="按年份查看">
          <Arrow prev label="上一年" move={move} />
          <div id="years" ref={strip}>
            {covers.map((cover) => (
              <button
                key={cover.year}
                aria-label={cover.year + ' 年，' + cover.place}
                aria-pressed={cover.year === photo.year}
                onClick={() => setCurrent(cover.index)}
              >
                <span>
                  <Picture photo={cover} />
                </span>
                <b>{cover.year}</b>
              </button>
            ))}
          </div>
          <Arrow label="下一年" move={move} />
        </section>
      </main>

      <dialog ref={album} id="album" aria-label="时光相册" onClick={closeBackdrop}>
        <div className="viewer">
          <div className="bar">
            <h2>时光相册</h2>
            <span id="count">
              {pad(current + 1)} / {pad(photos.length)}
            </span>
            <button className="round close" aria-label="关闭相册" onClick={() => album.current?.close()}>
              <svg className="icon">
                <use href="#close" />
              </svg>
            </button>
          </div>
          <div className="stage" {...swipe}>
            <Arrow prev label="上一张" move={move} />
            <Picture photo={photo} id="full" />
            <Arrow label="下一张" move={move} />
          </div>
          <div aria-live="polite" className="notes">
            <div id="detail">
              {photo.date} · {photo.place}
            </div>
            <p id="story">{photo.story}</p>
            {photo.entry && <Visibility key={photo.entry.id} entry={photo.entry} />}
          </div>
          <div id="tabs">
            {covers.map((cover) => (
              <button
                key={cover.year}
                aria-pressed={cover.year === photo.year}
                onClick={() => setCurrent(cover.index)}
              >
                {cover.year}
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
