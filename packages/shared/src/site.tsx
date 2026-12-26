import { createContext, useContext, useState, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { anniversary, type Calendar } from './date'
import { Symbols } from './Symbols'
import { loadLetters, openedLetters, type Letter } from './letters'
import { LetterBody } from './letter-body'

const allLetters = loadLetters(
  import.meta.glob<string>('../../../content/letters/*.md', { query: '?raw', import: 'default', eager: true }),
)

// While developing, /?date=2026-12-26 previews the site on another day.
// The shift is read once, before the router tidies the address.
const preview = import.meta.env.DEV ? new URLSearchParams(location.search).get('date') : null
const shift = preview && /^\d{4}-\d{2}-\d{2}$/.test(preview)
  ? Date.parse(preview + 'T00:00:00+08:00') + (Date.now() + 8 * 3600000) % 86400000 - Date.now()
  : 0
export const now = () => new Date(Date.now() + shift)

interface Site {
  today: Calendar
  letters: Letter[]
  // Opens the list of letters, or one letter when its id is given.
  openLetter: (id?: string) => void
}
const Context = createContext<Site | null>(null)
export function useSite() {
  return useContext(Context)!
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [today, setToday] = useState(() => anniversary(now()))
  const letters = useMemo(() => openedLetters(allLetters, today.iso), [today.iso])
  const mailbox = useRef<HTMLDialogElement>(null)
  // reading: the open letter; from: the letter just left, to return to its row.
  const [view, setView] = useState<{ reading?: string; from?: string }>({})
  function openLetter(id?: string) {
    setView({ reading: id })
    mailbox.current?.showModal()
  }
  useLayoutEffect(() => {
    if (!view.from && mailbox.current) mailbox.current.scrollTop = 0
  }, [view])
  useEffect(() => {
    function update() {
      const next = anniversary(now())
      setToday((old) => (old.date === next.date ? old : next))
    }
    const timer = setInterval(update, 1000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  const reading = letters.find((e) => e.id === view.reading)
  return (
    <Context.Provider value={{ today, letters, openLetter }}>
      <Symbols />
      {children}
      <dialog
        ref={mailbox}
        id="letter"
        aria-labelledby={reading ? undefined : 'letterTitle'}
        aria-label={reading?.title}
        onClick={(e) => {
          if (e.target === mailbox.current) mailbox.current.close()
        }}
      >
        <article>
          <button className="round close" onClick={() => mailbox.current?.close()} aria-label="收起信件">
            <svg className="icon">
              <use href="#close" />
            </svg>
          </button>
          {reading ? (
            <>
              <button className="mail-back" autoFocus onClick={() => setView({ from: reading.id })}>
                <svg className="icon" aria-hidden="true">
                  <use href="#arrow" />
                </svg>
                返回信箱
              </button>
              <section className="mail" key={reading.id}>
                <LetterBody blocks={reading.blocks} />
                <div className="sign">{reading.date.replaceAll('-', '.')}</div>
              </section>
            </>
          ) : (
            <>
              <h2 id="letterTitle">
                信箱
                <svg>
                  <use href="#heart" />
                </svg>
              </h2>
              {letters.length === 0 && <p>信箱里还没有信。</p>}
              <ul className="mail-list">
                {letters.map((e) => (
                  <li key={e.id}>
                    <button autoFocus={e.id === view.from} onClick={() => setView({ reading: e.id })}>
                      <b>{e.title}</b>
                      <time dateTime={e.date}>{e.date.replaceAll('-', '.')}</time>
                      {e.description && <span>{e.description}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </dialog>
    </Context.Provider>
  )
}
