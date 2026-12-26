import { useEffect, useState } from 'react'
import { now, useSite } from '@memories/shared/site'
import { chinese, clock, soon, type Calendar } from '@memories/shared/date'
import { imageReferrer } from '@memories/shared/images'
import type { Letter } from '@memories/shared/letters'
import { Rich } from '@memories/shared/rich'
import type { FirstPhoto } from '../album'
import { Link } from '../router'
import { Arrow, Plane, Title } from '../Stationery'

const Num = ({ children }: { children: number }) => <span className="num">{children}</span>

// The date line ends at this very second, Beijing time.
function Dates({ today, ticking }: { today: Calendar; ticking: boolean }) {
  const [time, setTime] = useState(() => clock(now()))
  useEffect(() => {
    if (!ticking) return
    const timer = setInterval(() => setTime(clock(now())), 1000)
    return () => clearInterval(timer)
  }, [ticking])
  return (
    <div className="dates">
      <time dateTime="2019-12-26">2019.12.26</time>
      <span></span>
      <time dateTime={ticking ? today.iso + 'T' + time + '+08:00' : today.iso}>
        {today.date}
        {ticking && <small className="clock">{time}</small>}
      </time>
    </div>
  )
}

function Note({ letter, isToday, openLetter, small }: { letter?: Letter; isToday: boolean; openLetter: (id?: string) => void; small?: boolean }) {
  const opening = letter?.blocks.find((block) => block.type === 'text')
  return (
    <section className={small ? 'note small' : 'note'} aria-labelledby="noteTitle">
      <i className="tape" />
      <h2 id="noteTitle">
        信箱
        <svg aria-hidden="true">
          <use href="#heart" />
        </svg>
      </h2>
      {letter ? (
        <>
          {isToday && <span className="today-tag">今天的信</span>}
          <h3>{letter.title}</h3>
          {opening?.type === 'text' && (
            <p>
              <Rich text={opening.text} />
            </p>
          )}
          <small>{letter.date.replaceAll('-', '.')}</small>
        </>
      ) : (
        <p>信箱里还没有信。</p>
      )}
      <button className="read-more" onClick={() => openLetter(letter?.id)}>
        {letter ? '展开读信' : '打开信箱'}
        <Arrow />
      </button>
    </section>
  )
}

// A string of paper pennants across the top of the page on the anniversary.
function Bunting() {
  const colors = ['#e0453a', '#ffcf4b', '#3a6fbd', '#fffaf0', '#f08a96']
  const flags = Array.from({ length: 13 }, (_, i) => {
    const x = 20 + i * 76
    const y = 14 + Math.sin((i / 12) * Math.PI) * 30
    return { x, y, color: colors[i % colors.length], tilt: (i % 2 ? 4 : -4) + (i - 6) * 1.4 }
  })
  return (
    <svg className="bunting" viewBox="0 0 960 110" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 8Q480 92 960 8" />
      {flags.map((f, i) => (
        <g key={i} transform={`translate(${f.x + 18} ${f.y}) rotate(${f.tilt})`}>
          <path className="flag" style={{ animationDelay: -i * 0.23 + 's' }} d="M-17 0H17L1.5 38Z" fill={f.color} />
        </g>
      ))}
    </svg>
  )
}

function Polaroid({ photo, onError }: { photo: FirstPhoto; onError: () => void }) {
  return (
    <figure className="first">
      <i className="tape" />
      <img
        src={photo.src}
        alt="周年照片"
        referrerPolicy={imageReferrer(photo.src)}
        fetchPriority="high"
        onError={onError}
      />
      <svg className="spark s1" aria-hidden="true">
        <use href="#spark" />
      </svg>
    </figure>
  )
}

export function Home({ first }: { first?: FirstPhoto }) {
  const { today, openLetter, letters } = useSite()
  const todays = letters.find((letter) => letter.date === today.iso)
  const letter = todays ?? letters[0]
  const day = today.days + 1
  const [failed, setFailed] = useState<string>()
  const photo = first && first.src !== failed ? first : undefined

  if (today.phase === 'day') {
    return (
      <section className="cover celebrate" aria-label={today.countdown}>
        <Bunting />
        <div className="intro">
          <Title english="Happy Anniversary" below={<Dates today={today} ticking={false} />}>
            相遇<Num>{today.years}</Num>周年
          </Title>
          <p className="big">
            {chinese(today.years)}年<i>·</i>
            <span className="num">{today.days}</span>天
          </p>
          <p className="soft">小黑，周年快乐！</p>
          <div className="actions">
            <Link to="album" className="primary">
              翻开这{chinese(today.years)}年
              <Arrow />
            </Link>
            <Plane />
          </div>
        </div>
        <div className="keepsake">
          {photo ? (
            <Polaroid photo={photo} onError={() => setFailed(photo.src)} />
          ) : (
            <Note letter={letter} isToday={!!todays} openLetter={openLetter} />
          )}
          {photo && todays && <Note letter={todays} isToday openLetter={openLetter} small />}
        </div>
      </section>
    )
  }

  const coming = today.phase === 'soon'
  return (
    <section className="cover" aria-label={today.countdown}>
      <div className="intro">
        {coming ? (
          <Title english="Almost There" below={<Dates today={today} ticking />}>
            还有<Num>{today.remaining}</Num>天
          </Title>
        ) : (
          <Title english="Our Days Together" below={<Dates today={today} ticking />}>
            相遇第<Num>{day}</Num>天
          </Title>
        )}
        {coming && (
          <div className="steps" role="img" aria-label={`倒数 ${soon} 天，还剩 ${today.remaining} 天`}>
            {Array.from({ length: soon }, (_, i) => (
              <i key={i} className={i < soon + 1 - today.remaining ? 'on' : ''} />
            ))}
          </div>
        )}
        <p>
          {coming
            ? today.remaining === 1
              ? `明天就是相遇 ${today.years} 周年。`
              : `再过 ${today.remaining} 天，就是相遇 ${today.years} 周年。`
            : today.countdown}
        </p>
        {coming && <p className="soft">今天是认识的第 {day} 天</p>}
        <div className="actions">
          <Link to="album" className="primary">
            翻开相册
            <Arrow />
          </Link>
          <Plane />
        </div>
      </div>
      <Note letter={letter} isToday={!!todays} openLetter={openLetter} />
    </section>
  )
}
