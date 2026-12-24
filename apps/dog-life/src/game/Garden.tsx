import { useEffect, useRef, useState } from 'react'
import type { Calendar } from '@memories/shared/date'
import type { Action, play, Status } from './play'
import { Icon } from './Icons'

const actions = [
  ['feed', '喂食'],
  ['play', '玩球'],
  ['pet', '摸摸'],
  ['sleep', '睡觉'],
] as const

export function Garden({
  today,
  openLetter,
  member,
}: {
  today: Calendar
  openLetter: () => void
  member: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const speech = useRef<HTMLDivElement>(null)
  const help = useRef<HTMLDialogElement>(null)
  const game = useRef<ReturnType<typeof play>>(null)
  const [status, setStatus] = useState<Status>()
  const [message, speak] = useState('')
  const [syncError, setSyncError] = useState(false)
  const [error, setError] = useState(false)
  const letter = useRef(openLetter)
  letter.current = openLetter
  useEffect(() => {
    let stopped = false
    import('./play')
      .then(({ play }) => {
        if (!stopped && canvas.current && speech.current) {
          game.current = play(
            canvas.current,
            speech.current,
            setStatus,
            speak,
            () => letter.current(),
            member,
            setSyncError,
          )
        }
      })
      .catch((reason) => {
        console.error(reason)
        setError(true)
      })
    return () => {
      stopped = true
      game.current?.dispose()
      game.current = null
    }
  }, [member])
  function act(action: Action) {
    game.current?.act(action)
  }
  return (
    <div className="yard">
      <canvas ref={canvas} aria-label="小黑的庭院，点击草地或用方向键移动" />
      <div className="hud">
        <div className="pet-status">
          <div className="pet-name">
            <Icon name="paw" />
            小黑
          </div>
          {(
            [
              ['food', '饱腹'],
              ['joy', '心情'],
              ['energy', '体力'],
            ] as const
          ).map(([key, title]) => {
            const n = Math.round(status?.[key] ?? 0)
            return (
              <div key={key} className={'meter ' + key} aria-label={title + ' ' + n} title={title + ' ' + n}>
                <Icon name={key} />
                <div>
                  <i style={{ width: n + '%' }} />
                </div>
              </div>
            )
          })}
        </div>
        <div className="day">
          <div>
            <Icon name="joy" />
            {today.onDay ? (
              '相遇 ' + today.years + ' 周年快乐！'
            ) : (
              <>
                相遇 <b>{today.days}</b> 天
              </>
            )}
          </div>
          <small>{today.onDay ? '2019.12.26 — ' + today.date : today.countdown}</small>
        </div>
        <div className="tools">
          <a href="/album/" aria-label="时光相册">
            <Icon name="album" />
            <span>相册</span>
          </a>
          <button onClick={openLetter} aria-label="庭院信箱">
            <Icon name="letter" />
            <span>信件</span>
          </button>
          <button onClick={() => help.current?.showModal()} aria-label="玩法说明">
            <Icon name="help" />
          </button>
        </div>
      </div>
      <div ref={speech} className="bubble" aria-live="polite">
        {message}
      </div>
      {error ? (
        <div className="game-error">
          庭院需要支持 WebGL 2 的浏览器。<a href="/album/">翻开时光相册</a>
        </div>
      ) : (
        <>
          {!status && <div className="game-error">小黑正在跑过来…</div>}
          <div className="dock">
            {actions.map(([value, label]) => (
              <button disabled={!status} key={value} onClick={() => act(value)}>
                <Icon name={value} />
                {label}
              </button>
            ))}
          </div>
          <div className="tip">
            {syncError ? (
              '同步中断，恢复后以云端为准'
            ) : (
              <>
                点击草地移动<span> · WASD / 方向键也可以</span>
                {member ? ' · 双人空间' : ''}
              </>
            )}
          </div>
        </>
      )}
      <dialog
        ref={help}
        className="help"
        onClick={(e) => {
          if (e.target === help.current) help.current.close()
        }}
      >
        <article>
          <button className="round close" aria-label="关闭说明" onClick={() => help.current?.close()}>
            <svg className="icon">
              <use href="#close" />
            </svg>
          </button>
          <h2>小黑的庭院</h2>
          <p>点草地，或用 WASD 和方向键带小黑散步。点点它的小脑袋，看看它的反应。</p>
          <p>
            左上角依次是饱腹、心情和体力。去饭碗旁吃饭，追球玩耍，困了就回小窝睡觉。再点一次睡觉可以叫醒它。
          </p>
          <p>
            点红信箱读信，点相册翻看一起走过的地方。
            {member ? '两人共用小黑的云端存档。' : '游客进度保存在这个浏览器里。'}
          </p>
          <div className="sign">2019.12.26 — {today.date}</div>
        </article>
      </dialog>
    </div>
  )
}
