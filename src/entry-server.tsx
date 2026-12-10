import { renderToString } from 'react-dom/server'
import { App } from './App'

/** Used at build time only, by scripts/prerender.mjs, so the page ships as real HTML. */
export function render() {
  return renderToString(<App />)
}
