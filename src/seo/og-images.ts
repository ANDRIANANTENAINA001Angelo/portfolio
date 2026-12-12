/**
 * Open Graph images (1200×630 JPEG) for case studies, generated at build time from each project's
 * first screenshot and title with ImageMagick (`magick`). Node-only: called from vite.config.ts.
 *
 * Images are committed in public/images/og/. By default only missing ones are generated (new project);
 * OG_REGENERATE=1 npm run build regenerates all of them (after changing a title or main screenshot).
 * If ImageMagick is not installed (e.g. on the host), generation is skipped and committed images are used.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { projects, ogImagePath } from '../data/projects'
import { SITE_NAME, JOB_TITLE } from '../config'

const FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
const FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
const INK = '#1a2621'
const PAPER = '#f2f4ef'
const GREEN = '#7cc39c'

/**
 * Share of the screenshot height to crop at the top: some screenshots include the desktop bar
 * and browser chrome (personal tabs), which must not appear in a social preview.
 */
const TOP_CROP: Record<string, number> = { 'assistant-sav-ia-ecommerce': 0, 'ai-photo-album': 0, 'predictor-bot': 0.13 }
const DEFAULT_TOP_CROP = 0.235

const hasMagick = () => {
  try {
    execFileSync('magick', ['-version'], { stdio: 'ignore' })
    return existsSync(FONT_BOLD) && existsSync(FONT)
  } catch {
    return false
  }
}

export function generateOgImages(publicDir: string, outDir: string) {
  const force = process.env.OG_REGENERATE === '1'
  const todo = projects.filter(p => p.images[0] && (force || !existsSync(join(publicDir, ogImagePath(p)))))
  if (!todo.length) return
  if (!hasMagick()) {
    console.warn(`[og] ImageMagick absent : ${todo.length} image(s) OG non générée(s) (${todo.map(p => p.slug).join(', ')})`)
    return
  }
  for (const p of todo) {
    const [main, tech] = p.title.fr.split(' — ')
    const out = join(publicDir, ogImagePath(p))
    mkdirSync(dirname(out), { recursive: true })
    const keep = Math.round((1 - (TOP_CROP[p.slug] ?? DEFAULT_TOP_CROP)) * 100)
    execFileSync('magick', [
      '-size', '1200x630', `xc:${INK}`,
      // Screenshot on the right
      '(', join(publicDir, p.images[0].src), '-gravity', 'south', '-crop', `100%x${keep}%+0+0`, '+repage',
      '-resize', '580x630^', '-gravity', 'northwest', '-extent', '580x630', ')',
      '-gravity', 'east', '-composite',
      // Title block on the left
      '-fill', GREEN, '-draw', 'rectangle 56,72 136,78',
      '(', '-size', '520x300', '-background', 'none', '-fill', PAPER, '-font', FONT_BOLD, '-pointsize', '46',
      '-interline-spacing', '6', '-gravity', 'northwest', `caption:${main}`, ')',
      '-gravity', 'northwest', '-geometry', '+56+110', '-composite',
      ...(tech
        ? ['(', '-size', '520x90', '-background', 'none', '-fill', GREEN, '-font', FONT_BOLD, '-pointsize', '28',
           '-gravity', 'northwest', `caption:${tech}`, ')', '-gravity', 'northwest', '-geometry', '+56+420', '-composite']
        : []),
      '-fill', PAPER, '-font', FONT_BOLD, '-pointsize', '22', '-gravity', 'southwest', '-annotate', '+56+78', SITE_NAME,
      '-fill', GREEN, '-font', FONT, '-pointsize', '20', '-annotate', '+56+48', JOB_TITLE.fr,
      '-quality', '86', '-strip', out
    ])
    // public/ was already copied into dist/ by Vite: copy the new image there too
    const built = join(outDir, ogImagePath(p))
    mkdirSync(dirname(built), { recursive: true })
    copyFileSync(out, built)
    console.log(`[og] ${ogImagePath(p)}`)
  }
}
