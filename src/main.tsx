import '@fontsource-variable/inter'
import '@fontsource/marcellus'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { COHESION } from './components/liquid-glass/engine'

// Liquid Glass melts glass buttons that come within a few px of each other into one body. It
// can't tell a fixed button from one scrolling past beneath it, so the nav's "Book a free call"
// melted into page buttons sliding under it (a crown of bumps). This site never sets buttons
// that close on purpose, so melting is switched off with the kit's own documented switch.
COHESION.on = false

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build is prerendered to HTML (scripts/prerender.mjs): hydrate it.
// In dev the root holds only the <!--app--> placeholder comment, so check for elements.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
