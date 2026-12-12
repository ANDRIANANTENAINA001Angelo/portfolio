/**
 * IndexNow (https://www.indexnow.org): notifies Bing (and ChatGPT Search / Copilot), Yandex, Naver,
 * Seznam and Yep of new or updated URLs. The key is public by design; its file is public/<key>.txt.
 *
 *   node scripts/indexnow.mjs --build   → last step of `npm run build`. Runs on Render (RENDER=true)
 *                                        or with INDEXNOW=1; sends the URLs of dist/sitemap.xml that are new
 *                                        or whose <lastmod> changed compared with the live sitemap
 *                                        (INDEXNOW_ALL=1: every URL). Never fails the build.
 *   npm run indexnow                    → manual: every URL of the live sitemap
 *   npm run indexnow -- <url>…          → manual: only the given URLs
 *
 * A page is only re-submitted when its date changes: update `dateModified` in src/data/*.ts
 * (or CONTENT_MODIFIED in src/config.ts) when its content changes.
 */
import { readFileSync } from 'node:fs'

const SITE = 'https://www.andrianantenaina-angelo.site'
const KEY = 'e973ae1f2657e39680040a0bed856140'
const TIMEOUT = 15000

const get = async url => {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) })
  return res.ok ? res.text() : ''
}
const parseSitemap = xml =>
  new Map([...xml.matchAll(/<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]))

async function submit(urls) {
  // The key file must be reachable on the live site (it is, as long as it stays in public/)
  if ((await get(`${SITE}/${KEY}.txt`)).trim() !== KEY) throw new Error('fichier de clé absent du site en ligne')
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(TIMEOUT)
  })
  // 200 / 202 = accepted
  if (res.status >= 400) throw new Error(`HTTP ${res.status} ${await res.text()}`)
  console.log(`[indexnow] ${urls.length} URL envoyées → HTTP ${res.status}`)
  for (const u of urls) console.log(`  ${u}`)
}

async function fromBuild() {
  const enabled = process.env.RENDER === 'true' || process.env.INDEXNOW === '1'
  if (!enabled || process.env.INDEXNOW === '0') {
    console.log('[indexnow] ignoré hors Render (INDEXNOW=1 pour forcer)')
    return
  }
  const built = parseSitemap(readFileSync('dist/sitemap.xml', 'utf8'))
  let urls = [...built.keys()]
  if (process.env.INDEXNOW_ALL !== '1') {
    const live = parseSitemap(await get(`${SITE}/sitemap.xml`).catch(() => ''))
    if (live.size) urls = urls.filter(u => live.get(u) !== built.get(u))
  }
  if (!urls.length) {
    console.log('[indexnow] aucune page nouvelle ou modifiée (lastmod inchangés)')
    return
  }
  await submit(urls)
}

async function manual(args) {
  const urls = args.length ? args : [...parseSitemap(await get(`${SITE}/sitemap.xml`)).keys()]
  await submit(urls)
}

const args = process.argv.slice(2)
if (args[0] === '--build') {
  // The build must never fail because of IndexNow (network, search engine down…)
  await fromBuild().catch(e => console.warn(`[indexnow] non envoyé : ${e.message}`))
} else {
  await manual(args).catch(e => {
    console.error(`[indexnow] ${e.message}`)
    process.exit(1)
  })
}
