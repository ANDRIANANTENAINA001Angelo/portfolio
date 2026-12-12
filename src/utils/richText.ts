/**
 * Minimal inline-link syntax for content strings stored in src/data/*.ts:
 *   [anchor text](service:ID) · [anchor](project:SLUG) · [anchor](article:ID) · [anchor](/path/)
 * Rendered as router-links by RichText.vue; stripped to plain text for JSON-LD and llms.txt.
 */
export type RichSegment = { text: string; to?: string }

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Removes link markup, keeping the anchor text */
export const plainText = (text: string): string => text.replace(LINK_RE, '$1')

/** Splits text into plain and linked segments; `resolve` maps a target to a site path */
export function parseRich(text: string, resolve: (target: string) => string | undefined): RichSegment[] {
  const out: RichSegment[] = []
  let last = 0
  for (const m of text.matchAll(LINK_RE)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) })
    out.push({ text: m[1], to: resolve(m[2]) })
    last = m.index! + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

/** All link targets found in a text (used by build checks) */
export const linkTargets = (text: string): string[] => [...text.matchAll(LINK_RE)].map(m => m[2])
