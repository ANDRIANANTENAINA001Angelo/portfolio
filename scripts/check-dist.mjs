/**
 * Post-build checks on dist/: one <h1> per page, unique titles and meta descriptions (lengths),
 * JSON-LD blocks that parse, and no broken internal links (including #anchors).
 * Usage: npm run build && node scripts/check-dist.mjs
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const DIST = 'dist'
const errors0 = []
const SITE = 'https://www.andrianantenaina-angelo.site'
const KEY_TITLE_MAX = 60
const DESC_MAX = 155

const pages = []
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name === 'index.html') pages.push(p)
  }
}
walk(DIST)
// Only real pages (those in the sitemap): verification files from public/ (Yandex…) are not pages
const sitemapPaths = new Set(
  [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE, '') || '/')
)
pages.splice(0, pages.length, ...pages.filter(p => sitemapPaths.has('/' + relative(DIST, p).replace(/index\.html$/, ''))))
if (pages.length !== sitemapPaths.size) errors0.push(`${sitemapPaths.size - pages.length} page(s) du sitemap absente(s) de dist/`)

const decode = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const urlOf = file => '/' + relative(DIST, file).replace(/index\.html$/, '')
const fileOf = path => {
  const clean = decodeURI(path.split('#')[0].split('?')[0])
  if (/\.[a-z0-9]+$/i.test(clean)) return join(DIST, clean)
  return join(DIST, clean, 'index.html')
}

const errors = [...errors0]
const warnings = []
const titles = new Map()
const descs = new Map()
const html = new Map(pages.map(p => [p, readFileSync(p, 'utf8')]))

for (const [file, src] of html) {
  const url = urlOf(file)
  const h1 = (src.match(/<h1[\s>]/g) ?? []).length
  if (h1 !== 1) errors.push(`${url}: ${h1} <h1>`)

  const title = decode(src.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
  const desc = decode(src.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
  if (!title) errors.push(`${url}: <title> manquant`)
  if (!desc) errors.push(`${url}: meta description manquante`)
  if (title.length > KEY_TITLE_MAX) warnings.push(`${url}: title ${title.length} car. « ${title} »`)
  if (desc.length > DESC_MAX) errors.push(`${url}: description ${desc.length} car.`)
  titles.set(title, [...(titles.get(title) ?? []), url])
  descs.set(desc, [...(descs.get(desc) ?? []), url])

  for (const m of src.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]) } catch (e) { errors.push(`${url}: JSON-LD invalide (${e.message})`) }
  }

  for (const m of src.matchAll(/href="([^"]+)"/g)) {
    let href = decode(m[1])
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/'
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const target = fileOf(href)
    if (!existsSync(target)) { errors.push(`${url}: lien cassé ${href}`); continue }
    const hash = href.split('#')[1]
    if (hash && target.endsWith('.html')) {
      const targetSrc = html.get(target) ?? readFileSync(target, 'utf8')
      if (!targetSrc.includes(`id="${hash}"`)) errors.push(`${url}: ancre absente ${href}`)
    }
  }
}

for (const [t, urls] of titles) if (urls.length > 1) errors.push(`title dupliqué « ${t} » : ${urls.join(', ')}`)
for (const [d, urls] of descs) if (urls.length > 1) errors.push(`description dupliquée : ${urls.join(', ')}`)

console.log(`${pages.length} pages vérifiées`)
for (const w of warnings) console.log(`AVERTISSEMENT ${w}`)
for (const e of errors) console.log(`ERREUR ${e}`)
process.exit(errors.length ? 1 : 0)
