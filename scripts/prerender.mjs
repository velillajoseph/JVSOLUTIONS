// Renders the page to static HTML after `vite build`, so visitors and search engines get
// the full content before any JavaScript runs. The client then hydrates it.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const template = await readFile(`${root}dist/index.html`, 'utf8')
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href)

const html = render()
if (!template.includes('<!--app-->')) throw new Error('index.html is missing the <!--app--> marker')
await writeFile(`${root}dist/index.html`, template.replace('<!--app-->', html))
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log(`prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KiB of markup)`)
