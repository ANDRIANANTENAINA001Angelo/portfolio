import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import type {} from 'vite-ssg' // adds `ssgOptions` to Vite's config type
import { fileURLToPath, URL } from 'node:url'
import { copyFile, mkdir, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { allPages } from './src/i18n'
import { llmsTxt, robotsTxt, sitemapXml } from './src/seo/static-files'
import { generateOgImages } from './src/seo/og-images'

const outDir = fileURLToPath(new URL('./dist', import.meta.url))
const publicDir = fileURLToPath(new URL('./public', import.meta.url))

async function listHtml(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(e => (e.isDirectory() ? listHtml(join(dir, e.name)) : Promise.resolve([join(dir, e.name)])))
  )
  return nested.flat().filter(f => f.endsWith('.html'))
}

/**
 * vite-ssg writes flat files (services.html). Also write services/index.html so the page
 * is served at the clean URL whether the host resolves "x.html" or "x/index.html".
 */
async function addDirectoryIndexes() {
  for (const file of await listHtml(outDir)) {
    const rel = relative(outDir, file)
    if (rel.endsWith('index.html')) continue
    const target = join(outDir, rel.replace(/\.html$/, ''), 'index.html')
    await mkdir(dirname(target), { recursive: true })
    await copyFile(file, target)
  }
}

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  base: '/',
  ssgOptions: {
    script: 'async',
    formatting: 'none',
    dirStyle: 'flat',
    // Every page in both languages, generated from the services and projects data
    // (rendered without the trailing slash; addDirectoryIndexes() then serves them at "/x/")
    includedRoutes: () =>
      allPages()
        .flatMap(p => Object.values(p.paths))
        .map(path => (path === '/' ? path : path.replace(/\/$/, ''))),
    // SEO files generated from the same data as the pages. After this, `npm run build` also runs
    // scripts/check-dist.mjs (SEO checks, fails the build) and scripts/indexnow.mjs --build (see package.json).
    async onFinished() {
      generateOgImages(publicDir, outDir)
      await writeFile(join(outDir, 'sitemap.xml'), sitemapXml())
      await writeFile(join(outDir, 'robots.txt'), robotsTxt())
      await writeFile(join(outDir, 'llms.txt'), llmsTxt())
      await addDirectoryIndexes()
    }
  }
})
