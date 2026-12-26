import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { pageOf, paths, type Page } from './routes'

interface Navigation {
  page: Page
  go: (page: Page) => void
}
const Context = createContext<Navigation | null>(null)
export function useNav() {
  return useContext(Context)!
}

const current = () => pageOf(location.pathname, location.hash)

// Pages switch in place with the History API, so the site never reloads
// between the home page and the album.
export function Router({ children }: { children: ReactNode }) {
  const [page, setPage] = useState(current)
  useEffect(() => {
    if (location.pathname + location.hash !== paths[page]) history.replaceState(null, '', paths[page])
    history.scrollRestoration = 'manual'
    const back = () => setPage(current())
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
    // Only the address of the first page needs tidying, so this runs once.
  }, [])
  function go(next: Page) {
    if (next === page) return
    history.pushState(null, '', paths[next])
    setPage(next)
  }
  return <Context.Provider value={{ page, go }}>{children}</Context.Provider>
}

export function Link({ to, onClick, ...props }: { to: Page } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { page, go } = useNav()
  return (
    <a
      {...props}
      href={paths[to]}
      aria-current={page === to ? 'page' : undefined}
      onClick={(event) => {
        onClick?.(event)
        // Let the browser handle new tabs and windows.
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return
        event.preventDefault()
        go(to)
      }}
    />
  )
}
