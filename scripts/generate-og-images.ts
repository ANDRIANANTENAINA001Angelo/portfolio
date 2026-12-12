/**
 * Generates one 1200×630 Open Graph JPEG per case study (public/images/og/<slug>.jpg)
 * from its first screenshot and its title, using ImageMagick (`magick`).
 * Run after changing a project's title or main screenshot: npx tsx scripts/generate-og-images.ts
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { projects, ogImagePath } from '../src/data/projects'
import { SITE_NAME, JOB_TITLE } from '../src/config'

const FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
const FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
const INK = '#1a2621'
const PAPER = '#f2f4ef'
const GREEN = '#7cc39c'

/**
 * Share of the screenshot height to crop at the top: most screenshots include the desktop bar
 * and browser chrome (personal tabs), which must not appear in a social preview.
 */
const TOP_CROP: Record<string, number> = { 'assistant-sav-ia-ecommerce': 0, 'ai-photo-album': 0, 'predictor-bot': 0.13 }
const DEFAULT_TOP_CROP = 0.235

mkdirSync('public/images/og', { recursive: true })

for (const p of projects) {
  const shot = p.images[0]
  if (!shot) continue
  const [main, tech] = p.title.fr.split(' — ')
  const out = join('public', ogImagePath(p))
  execFileSync('magick', [
    '-size', '1200x630', `xc:${INK}`,
    // Screenshot on the right half
    '(', join('public', shot.src), '-gravity', 'south', '-crop', `100%x${Math.round((1 - (TOP_CROP[p.slug] ?? DEFAULT_TOP_CROP)) * 100)}%+0+0`, '+repage',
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
  console.log(out)
}
