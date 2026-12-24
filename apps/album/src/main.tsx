import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteProvider } from '@memories/shared/site'
import { App } from './App'
import { loadAlbum } from './album'

const root = createRoot(document.getElementById('root')!)
loadAlbum().then((photos) =>
  root.render(
    <StrictMode>
      <SiteProvider>
        <App photos={photos} />
      </SiteProvider>
    </StrictMode>,
  ),
)
