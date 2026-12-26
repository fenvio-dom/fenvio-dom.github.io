import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { spelled } from '@memories/shared/date'
import { imageReferrer } from '@memories/shared/images'
import type { MouseEvent, TouchEvent } from 'react'
import { useSite } from '@memories/shared/site'
import { openingPhoto, type Photo } from '../album'
import { Arrow as Icon, Plane, Title } from '../Stationery'

// Left goes back in time and right goes forward, stopping at both ends.
const clamp = (n: number, count: number) => Math.min(Math.max(n, 0), count - 1)
const pad = (n: number) => String(n).padStart(2, '0')

const label = (photo: Photo) => (photo.annual ? '年度照片' : photo.title)

function Picture({ photo, id, lazy }: { photo: Photo; id?: string; lazy?: boolean }) {
  const [failed, setFailed] = useState<string>()
  if (photo.src === failed)
    return (
      <span id={id} className="missing">
        照片没有加载出来
      </span>
    )
  return (
    <img
      id={id}
      src={photo.src}
      referrerPolicy={imageReferrer(photo.src)}
      fetchPriority={id === 'heroPhoto' ? 'high' : 'auto'}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      alt={id ? [photo.date, label(photo)].filter(Boolean).join(' · ') : ''}
      onError={() => setFailed(photo.src)}
    />
  )
}

// The handwritten line on the wide bottom edge of a print.
// The photo of the year carries its year. Other photos show text only when the
// file name (or photos.json) says something, so IMG_1234 leaves the edge blank.
function Caption({ photo, as: Tag }: { photo: Photo; as: 'span' | 'figcaption' }) {
  const dated = photo.annual || photo.title || photo.date !== String(photo.year)
  // 二零二零年, plus the day when photos.json gives one.
  const when = spelled(photo.year) + '年' + photo.date.slice(4).replace('.', ' ')
  return (
    <Tag className="caption" aria-live="polite">
      {photo.title && (
        <svg className="icon">
          <use href="#pin" />
        </svg>
      )}
      {dated && <span className="when">{when}</span>}
      {photo.title && <span className="place">{photo.title}</span>}
      <svg viewBox="0 0 50 45" className="sketch" aria-hidden="true">
        <path d="M23 39C-9 19 4-4 20 18 35-8 54 6 23 39ZM26 39C-9 18 5 2 20 20 36-5 51 7 21 41" />
      </svg>
    </Tag>
  )
}

// At either end the arrow is hidden but keeps its place, so nothing shifts.
function Arrow({ label, prev, move, end }: { label: string; prev?: boolean; move: (delta: number) => void; end: boolean }) {
  return (
    <button
      className={prev ? 'round prev' : 'round next'}
      aria-label={label}
      disabled={end}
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

export function Album({ photos }: { photos: Photo[] }) {
  if (!photos.length) return <p className="loading">这里还没有照片，过一会儿再来看看。</p>
  return <Pages photos={photos} />
}

// The big print shows the photo of the year. The other photos of that year hang
// on the wall below, and both open in the same viewer.
function Pages({ photos }: { photos: Photo[] }) {
  const { today } = useSite()
  const [current, setCurrent] = useState(() => openingPhoto(photos, Number(today.iso.slice(0, 4))))
  const album = useRef<HTMLDialogElement>(null)

  const thumbs = useRef<HTMLDivElement>(null)
  const wall = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // The first photo of each year is its cover: the photo of the year if it exists.
  const covers = useMemo(
    () =>
      photos.flatMap((photo, index) => (photo.year !== photos[index - 1]?.year ? [{ ...photo, index }] : [])),
    [photos],
  )
  const photo = photos[current]
  const yearIndex = covers.findIndex((cover) => cover.year === photo.year)
  const cover = covers[yearIndex]
  // The print peeking out from behind is the next year's, or the one before at the end.
  const behind = covers[yearIndex + 1] ?? covers[yearIndex - 1]
  const inYear = photos.flatMap((item, index) => (item.year === photo.year ? [{ ...item, index }] : []))
  const others = inYear.filter((item) => !item.annual)
  const summary =
    cover.story ||
    (!cover.annual
      ? `${photo.year} 年收了 ${others.length} 张照片。`
      : `这是 ${photo.year} 年的年度照片。`)

  const openAlbum = (index: number) => {
    setCurrent(index)
    album.current?.showModal()
  }
  const move = useCallback(
    (delta: number) => {
      if (document.querySelector('#letter[open]')) return
      if (album.current?.open) {
        setCurrent((index) => clamp(index + delta, photos.length))
      } else {
        setCurrent(covers[clamp(yearIndex + delta, covers.length)].index)
      }
    },
    [covers, photos.length, yearIndex],
  )

  // Keep the highlighted thumbnail in view inside the viewer.
  useEffect(() => {
    const row = thumbs.current
    const selected = row?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (row && selected) row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.clientWidth) / 2
  }, [current])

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
      <section className="cover" aria-label="时光相册">
        <div className="intro">
          <Title english="Our Album">时光相册</Title>
          <p>
            {summary}
            {cover.annual && others.length > 0 && (
              <button className="more" onClick={() => wall.current?.scrollIntoView({ behavior: 'smooth' })}>
                这一年还有 {others.length} 张 ↓
              </button>
            )}
          </p>
          <div className="actions">
            <button className="primary" onClick={() => openAlbum(cover.index)}>
              放大查看
              <Icon />
            </button>
            <Plane />
          </div>
        </div>
        <div className="shelf">
          {covers.length > 1 && <Arrow prev label="上一年" move={move} end={yearIndex === 0} />}
          <div className="frame">
            <div className="stack" {...swipe}>
              {behind && (
                <div className="backprint">
                  <Picture photo={behind} />
                </div>
              )}
              <button className="print" onClick={() => openAlbum(cover.index)} aria-label="放大查看">
                <Picture photo={cover} id="heroPhoto" />
                <Caption photo={cover} as="span" />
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
          </div>
          {covers.length > 1 && <Arrow label="下一年" move={move} end={yearIndex === covers.length - 1} />}
        </div>
      </section>
      {others.length > 0 && (
        <section ref={wall} className="wall" aria-labelledby="wallTitle">
          <h2 id="wallTitle">
            {photo.year} 年的照片<small>{others.length} 张</small>
          </h2>
          <div className="pins">
            {others.map((item) => (
              <button
                key={item.src}
                aria-label={'放大查看 ' + (item.title || item.date)}
                onClick={() => openAlbum(item.index)}
              >
                <Picture photo={item} lazy />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <dialog ref={album} id="album" aria-label="时光相册" onClick={closeBackdrop}>
        <div className="viewer">
          <div className="bar">
            <h2>时光相册</h2>
            <span id="count">
              {photo.annual ? String(photo.year) : `${pad(others.findIndex((item) => item.index === current) + 1)} / ${pad(others.length)}`}
            </span>
            <button className="round close" aria-label="关闭相册" onClick={() => album.current?.close()}>
              <svg className="icon">
                <use href="#close" />
              </svg>
            </button>
          </div>
          <div className="stage" {...swipe}>
            <Arrow prev label="上一张" move={move} end={current === 0} />
            <figure className="instant">
              <i className="tape" />
              <Picture photo={photo} id="full" />
              <Caption photo={photo} as="figcaption" />
            </figure>
            <Arrow label="下一张" move={move} end={current === photos.length - 1} />
          </div>
          {photos.some((item) => item.story) && <p id="story">{photo.story}</p>}
          {photos.length > covers.length && (
            <div id="thumbs" ref={thumbs}>
              {(inYear.length > 1 ? inYear : []).map((item) => (
                <button
                  key={item.src}
                  className={item.annual ? 'annual' : undefined}
                  aria-label={label(item) || item.date}
                  aria-pressed={item.index === current}
                  onClick={() => setCurrent(item.index)}
                >
                  <Picture photo={item} lazy />
                  {item.annual && <span>年度</span>}
                </button>
              ))}
            </div>
          )}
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
