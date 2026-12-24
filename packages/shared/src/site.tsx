import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
  type FormEvent,
} from 'react'
import { anniversary, type Calendar } from './date'
import { cloud, getContent, type Entry } from './cloud'
import { Symbols } from './Symbols'

interface Site {
  today: Calendar
  entries: Entry[]
  member: boolean
  openLetter: () => void
  refresh: () => void
}
const Context = createContext<Site | null>(null)
export function useSite() {
  return useContext(Context)!
}

export function Visibility({ entry }: { entry: Entry }) {
  const { member, refresh } = useSite()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const published = entry.visibility === 'public'
  if (!member) return null
  async function toggle() {
    if (!cloud || busy) return
    if (!published && !confirm('公开后，任何人都可以阅读、保存和转发这条内容，包括图片和文字。确认公开吗？'))
      return
    setBusy(true)
    try {
      const result = await cloud
        .from('entries')
        .update({ visibility: published ? 'members' : 'public' })
        .eq('id', entry.id)
        .eq('visibility', entry.visibility)
        .select('id')
        .single()
      if (result.error) throw result.error
      refresh()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="access">
      {published ? '公开' : '仅我们'} ·{' '}
      <button disabled={busy} onClick={toggle}>
        {published ? '改为仅我们' : '公开给所有人'}
      </button>
      {error && ' · 操作失败，请刷新'}
    </div>
  )
}

function Account({ uid, offline }: { uid: string | null; offline: boolean }) {
  const { member, refresh } = useSite()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (!cloud) return null
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!cloud) return
    const data = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const response = uid
        ? await cloud.auth.signOut({ scope: 'local' })
        : await cloud.auth.signInWithPassword({
            email: String(data.get('email')).trim(),
            password: String(data.get('password')),
          })
      if (response.error) throw response.error
    } catch {
      setError(uid ? '退出失败，请重试' : '登录失败，请检查账号或网络')
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="account">
      {offline && (
        <p>
          云端暂时不可用，当前显示公开插画。
          <button type="button" onClick={refresh}>
            重试
          </button>
        </p>
      )}
      {uid ? (
        <span>{member ? '已登录 · 双人空间' : '此账号仅可浏览公开内容'}</span>
      ) : (
        <>
          <strong>成员登录</strong>
          <input
            required
            name="email"
            type="email"
            autoComplete="username"
            aria-label="邮箱"
            placeholder="邮箱"
          />
          <input
            required
            name="password"
            type="password"
            autoComplete="current-password"
            aria-label="密码"
            placeholder="密码"
          />
        </>
      )}
      <button disabled={busy}>{uid ? '退出登录' : '登录'}</button>
      {error && <span role="alert">{error}</span>}
    </form>
  )
}

const empty = { entries: [] as Entry[], member: false }
export function SiteProvider({ children }: { children: ReactNode }) {
  const [today, setToday] = useState(anniversary)
  const [uid, setUid] = useState<string | null>(null)
  const [content, setContent] = useState(empty)
  const [offline, setOffline] = useState(false)
  const [version, setVersion] = useState(0)
  const letter = useRef<HTMLDialogElement>(null)
  const generation = useRef(0)
  const refresh = useCallback(() => setVersion((v) => v + 1), [])
  useEffect(() => {
    function update() {
      const now = anniversary()
      setToday((old) => (old.date === now.date ? old : now))
    }
    const timer = setInterval(update, 1000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  useEffect(() => {
    document.title = today.countdown + ' · 小狗，出门了'
  }, [today])
  useEffect(() => {
    if (!cloud) return
    let previousUser: string | null | undefined
    const { data } = cloud.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        if (previousUser === (session?.user.id ?? null)) return
        previousUser = session?.user.id ?? null
        generation.current++
        setContent(empty)
        setUid(session?.user.id ?? null)
        refresh()
      }
    })
    const active = () => {
      if (!document.hidden) refresh()
    }
    document.addEventListener('visibilitychange', active)
    return () => {
      data.subscription.unsubscribe()
      document.removeEventListener('visibilitychange', active)
    }
  }, [refresh])
  useEffect(() => {
    if (!cloud) return
    const id = ++generation.current
    getContent(uid)
      .then((next) => {
        if (id !== generation.current) return
        setContent(next)
        setOffline(false)
      })
      .catch(() => {
        if (id !== generation.current) return
        setContent(empty)
        setOffline(true)
      })
    return () => {
      generation.current++
    }
  }, [uid, version])
  const letters = content.entries.filter((e) => e.kind === 'letter')
  return (
    <Context.Provider value={{ today, ...content, openLetter: () => letter.current?.showModal(), refresh }}>
      <Symbols />
      {children}
      <dialog
        ref={letter}
        id="letter"
        aria-labelledby="letterTitle"
        onClick={(e) => {
          if (e.target === letter.current) letter.current.close()
        }}
      >
        <article>
          <button className="round close" onClick={() => letter.current?.close()} aria-label="收起信件">
            <svg className="icon">
              <use href="#close" />
            </svg>
          </button>
          <h2 id="letterTitle">
            庭院信箱
            <svg>
              <use href="#heart" />
            </svg>
          </h2>
          <p>{today.onDay ? today.countdown : '欢迎来和小黑一起玩！'}</p>
          <p>院子里的小狗最喜欢追球。玩累了，来相册里翻翻这几年的风景吧。</p>
          <div className="sign">{today.date}</div>
          {letters.map((e) => (
            <section className="mail" key={e.id}>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <small>{e.taken_on}</small>
              <Visibility entry={e} />
            </section>
          ))}
          <Account key={uid ?? 'visitor'} uid={uid} offline={offline} />
        </article>
      </dialog>
    </Context.Provider>
  )
}
