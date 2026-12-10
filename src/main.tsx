import '@fontsource-variable/inter'
import '@fontsource/marcellus'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'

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
