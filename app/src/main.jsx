import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/figtree/index.css'
import App from './App.jsx'
import './styles/base.css'
import './styles/art.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/log.css'
import './styles/projects.css'
import './styles/path.css'
import './styles/skills.css'
import './styles/contact.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
