/**
 * IndexNow (https://www.indexnow.org): notifies Bing, Yandex, Naver, Seznam and Yep of the site's URLs.
 * Run AFTER a deployment is live (engines fetch the key file from the site to verify ownership):
 *   npm run indexnow            → every URL of the live sitemap
 *   npm run indexnow -- <url>…  → only the given URLs
 * The key is public by design; its file is public/<key>.txt.
 */
const SITE = 'https://www.andrianantenaina-angelo.site'
const KEY = 'e973ae1f2657e39680040a0bed856140'

const fromArgs = process.argv.slice(2)
let urls = fromArgs
if (!urls.length) {
  const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text()
  urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
}

const keyCheck = await fetch(`${SITE}/${KEY}.txt`)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error('Fichier de clé IndexNow absent du site en ligne : déployez avant de lancer ce script.')
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls })
})
// 200 = accepted, 202 = accepted (key validation pending)
console.log(`IndexNow : ${urls.length} URL envoyées → HTTP ${res.status} ${res.statusText}`)
if (res.status >= 400) {
  console.error(await res.text())
  process.exit(1)
}
