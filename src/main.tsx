import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App.tsx'
import { setupGlobalEffects } from './utils/globalEffects'

// Som de clique global (cursor tematico fica em styles/globals.css)
setupGlobalEffects()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
