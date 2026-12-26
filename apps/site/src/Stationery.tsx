import type { ReactNode } from 'react'
import { Link } from './router'

export function Header({ openLetter }: { openLetter: () => void }) {
  return (
    <header>
      <Link to="home" className="logo" aria-label="小狗，出门了，回到首页">
        <img src="/assets/dog.svg" alt="" />
        小狗，出门了
      </Link>
      <nav aria-label="主导航">
        <Link to="home" className="nav-home">
          首页
        </Link>
        <Link to="album">时光相册</Link>
        <button id="read" onClick={openLetter}>
          <svg viewBox="0 0 32 26" aria-hidden="true">
            <g fill="#fffdf7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <rect x="2" y="3" width="28" height="20" rx="2" />
              <path d="m3 4 13 11L29 4" />
            </g>
            <use href="#heart" x="11" y="10" width="11" height="11" />
          </svg>
          信箱
        </button>
      </nav>
    </header>
  )
}

// The handwritten page title: a line of English, the heading, and anything below it.
export function Title({ english, children, below }: { english: string; children: ReactNode; below?: ReactNode }) {
  return (
    <>
      <div className="english" lang="en">
        {english}
        <svg viewBox="0 0 45 45" aria-hidden="true">
          <path d="m8 9 15 16M2 33l15 1M33 2l1 16" />
        </svg>
      </div>
      <h1>
        {children}
        <svg className="love" aria-hidden="true">
          <use href="#heart" />
        </svg>
        <svg className="marker" viewBox="0 0 290 30" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#ffdb6d" d="M2 16Q126-4 285 7l-5 6 8 6Q120 12 9 29l2-6-10-2Z" />
        </svg>
      </h1>
      {below}
    </>
  )
}

export function Arrow() {
  return (
    <svg className="icon">
      <use href="#arrow" />
    </svg>
  )
}

export function Plane() {
  return (
    <svg className="plane" viewBox="0 0 260 130" fill="none" aria-hidden="true">
      <path
        d="M4 77c67 86 155-26 93-28-48-1 19 139 110-2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeDasharray="6 7"
        strokeLinecap="round"
      />
      <g stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" transform="rotate(8 220 34)">
        <path d="M192 36 253 3l-18 57-20-15-9 8-1-15Z" fill="#fffcf1" />
        <path d="m205 38 48-35-42 39-5 11Z" fill="#90b4e1" />
        <path d="m211 42 4 3" />
      </g>
    </svg>
  )
}
