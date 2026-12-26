import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteProvider } from '@memories/shared/site'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteProvider>
      <App />
    </SiteProvider>
  </StrictMode>,
)
