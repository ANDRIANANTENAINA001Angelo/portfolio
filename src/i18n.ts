/**
 * Locale-aware URLs. French lives at the root, English under /en.
 * Kept free of browser and Vite-only APIs: it is also imported by vite.config.ts
 * to generate the sitemap and llms.txt at build time.
 */
import { services, getServiceBySlug, type Service } from './data/services'
import { projects, getProjectUrl, type Project } from './data/projects'
import { articles, getArticleBySlug, type Article } from './data/articles'
import { CONTENT_MODIFIED } from './config'

export type Lang = 'fr' | 'en'
export const LANGS: Lang[] = ['fr', 'en']

export type PageKind = 'home' | 'about' | 'services' | 'service' | 'project' | 'resources' | 'article'

/**
 * Public URLs end with "/": pages are pre-rendered as x/index.html, and the host
 * (Render) serves that file for "/x/" but rewrites "/x" to the SPA shell.
 */
export const trailingSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

/** Prefix an FR path (optionally with #hash) for the given language. */
export function withLang(path: string, lang: Lang): string {
  const [rawPath, hash] = path.split('#')
  const p = rawPath || '/'
  const out = trailingSlash(lang === 'en' ? (p === '/' ? '/en' : `/en${p}`) : p)
  return hash ? `${out}#${hash}` : out
}

export const homePath = (lang: Lang) => withLang('/', lang)
export const servicesPath = (lang: Lang) => withLang('/services', lang)
export const servicePath = (service: Service, lang: Lang) =>
  withLang(`/services/${service.slug[lang]}`, lang)
export const projectPath = (project: Project, lang: Lang) => getProjectUrl(project, lang)
export const aboutPath = (lang: Lang) => (lang === 'fr' ? '/a-propos/' : '/en/about/')
export const resourcesPath = (lang: Lang) => (lang === 'fr' ? '/ressources/' : '/en/resources/')
/** Only defined when the article exists in that language */
export const articlePath = (article: Article, lang: Lang): string | undefined => {
  const t = article.translations[lang]
  if (!t) return undefined
  return lang === 'fr' ? `/ressources/${t.slug}/` : `/en/resources/${t.slug}/`
}

/**
 * Resolves an inline link target from content strings (see utils/richText.ts):
 * service:ID, project:SLUG, article:ID (optionally with #anchor), or a FR path ("/a-propos/", "/#faq") localised for `lang`.
 */
export function resolveTarget(target: string, lang: Lang): string | undefined {
  if (target.startsWith('/')) return withLang(target, lang)
  const [ref, hash] = target.split('#')
  const path = resolveRef(ref, lang)
  return path && hash ? `${path}#${hash}` : path
}

function resolveRef(target: string, lang: Lang): string | undefined {
  const [kind, id] = target.split(':')
  if (kind === 'service') {
    const s = services.find(x => x.id === id)
    return s && servicePath(s, lang)
  }
  if (kind === 'project') {
    const p = projects.find(x => x.slug === id)
    return p && projectPath(p, lang)
  }
  if (kind === 'article') {
    const a = articles.find(x => x.id === id)
    return a && (articlePath(a, lang) ?? articlePath(a, lang === 'fr' ? 'en' : 'fr'))
  }
  return undefined
}

interface RouteLike {
  meta: Record<string, unknown>
  params: Record<string, string | string[] | undefined>
}

/** Same page in another language (used by the language switch and hreflang). */
export function alternatePath(route: RouteLike, target: Lang): string {
  const page = route.meta.page as PageKind | undefined
  const lang = (route.meta.lang as Lang | undefined) ?? 'fr'
  const slug = String(route.params.slug ?? '')
  if (page === 'about') return aboutPath(target)
  if (page === 'resources') return resourcesPath(target)
  if (page === 'article') {
    const article = getArticleBySlug(slug, lang)
    return (article && articlePath(article, target)) ?? resourcesPath(target)
  }
  if (page === 'services') return servicesPath(target)
  if (page === 'service') {
    const service = getServiceBySlug(slug, lang)
    return service ? servicePath(service, target) : servicesPath(target)
  }
  if (page === 'project') {
    const project = projects.find(p => p.slug === slug)
    return project ? projectPath(project, target) : homePath(target)
  }
  return homePath(target)
}

export interface SitePage {
  kind: PageKind
  /** Missing language = page not translated (articles only) */
  paths: Partial<Record<Lang, string>>
  /** Last content update (YYYY-MM-DD) */
  lastmod: string
}

const latest = (dates: string[]) => dates.reduce((a, b) => (b > a ? b : a), '')

/** Most recent update across the site's content (home, about, ProfilePage) */
export const siteLastModified = () =>
  latest([CONTENT_MODIFIED, ...services.map(s => s.dateModified), ...projects.map(p => p.dateModified), ...articles.map(a => a.dateModified)])

/** Every pre-rendered page, with its FR/EN alternates. */
export function allPages(): SitePage[] {
  const both = (fn: (l: Lang) => string) => ({ fr: fn('fr'), en: fn('en') })
  const site = siteLastModified()
  return [
    { kind: 'home', paths: both(homePath), lastmod: site },
    { kind: 'about', paths: both(aboutPath), lastmod: site },
    { kind: 'services', paths: both(servicesPath), lastmod: latest([CONTENT_MODIFIED, ...services.map(s => s.dateModified)]) },
    ...services.map(s => ({ kind: 'service' as const, paths: both(l => servicePath(s, l)), lastmod: s.dateModified })),
    ...projects.map(p => ({ kind: 'project' as const, paths: both(l => projectPath(p, l)), lastmod: p.dateModified })),
    { kind: 'resources', paths: both(resourcesPath), lastmod: latest(articles.map(a => a.dateModified)) },
    ...articles.map(a => ({
      kind: 'article' as const,
      lastmod: a.dateModified,
      paths: Object.fromEntries(
        LANGS.flatMap(l => {
          const path = articlePath(a, l)
          return path ? [[l, path]] : []
        })
      ) as Partial<Record<Lang, string>>
    }))
  ]
}
