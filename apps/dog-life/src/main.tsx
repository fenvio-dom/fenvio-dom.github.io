import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteProvider, useSite } from '@memories/shared/site'
import { Garden } from './game/Garden'

function Home() {
  const { today, openLetter, member } = useSite()
  return <Garden key={String(member)} today={today} openLetter={openLetter} member={member} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteProvider>
      <Home />
    </SiteProvider>
  </StrictMode>,
)
