import type { Calendar } from '@memories/shared/date'
export function Header({ openAlbum, openLetter }: { openAlbum: () => void; openLetter: () => void }) {
  return (
    <header>
      <a href="/dog-life/" className="logo" aria-label="小狗，出门了，回到庭院">
        <img src="/assets/dog.svg" alt="" />
        小狗，出门了
      </a>
      <nav aria-label="主导航">
        <a href="/dog-life/" className="home">
          回到庭院
        </a>
        <button onClick={openAlbum}>时光相册</button>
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

export function Introduction({ openAlbum, today }: { openAlbum: () => void; today: Calendar }) {
  return (
    <div className="intro">
      <div className="english" lang="en">
        Our Days Together
        <svg viewBox="0 0 45 45" aria-hidden="true">
          <path d="m8 9 15 16M2 33l15 1M33 2l1 16" />
        </svg>
      </div>
      <h1>
        {today.onDay ? `相遇${today.years}周年` : '相遇的日子'}
        <svg className="love" aria-hidden="true">
          <use href="#heart" />
        </svg>
        <svg className="marker" viewBox="0 0 290 30" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#ffdb6d" d="M2 16Q126-4 285 7l-5 6 8 6Q120 12 9 29l2-6-10-2Z" />
        </svg>
      </h1>
      <div className="dates">
        <time>2019.12.26</time>
        <span></span>
        <time>{today.date}</time>
      </div>
      <p>
        {today.countdown}
        <br />
        小黑，咱俩已经认识 {today.days} 天了。
      </p>
      <div className="actions">
        <button className="primary" onClick={openAlbum}>
          翻开相册
          <svg className="icon">
            <use href="#arrow" />
          </svg>
        </button>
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
      </div>
    </div>
  )
}
