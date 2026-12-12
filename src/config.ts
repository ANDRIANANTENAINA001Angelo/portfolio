/**
 * Site configuration — change ONLY here.
 * Used for SEO, Open Graph, canonical URLs, sitemap and llms.txt.
 *
 * Production builds always use PROD_URL (it is baked into the pre-rendered HTML).
 * VITE_SITE_URL only overrides it in dev (`npm run dev`).
 * Must stay loadable from vite.config.ts (Node), hence the optional `import.meta.env`.
 */
export const PROD_URL = 'https://www.andrianantenaina-angelo.site'

const env = import.meta.env as Record<string, string | boolean | undefined> | undefined
const devUrl = env?.DEV ? (env.VITE_SITE_URL as string | undefined) : undefined

export const SITE_URL = (devUrl || PROD_URL).replace(/\/$/, '')

/** Brand name: always "Angelo ANDRIANANTENAINA" (see brand-perso/02-plateforme-de-marque.md) */
export const SITE_NAME = 'Angelo ANDRIANANTENAINA'
export const ALT_NAME = 'ANDRIANANTENAINA Angelo'
/**
 * Where I live and work (JSON-LD address, llms.txt, About page, contact, FAQ).
 * Education stays tied to ENI Fianarantsoa: do not use this for the school.
 */
/** Last update of the general texts in src/data/content.ts (home, about, FAQ): update when they change */
export const CONTENT_MODIFIED = '2026-12-12'

export const LOCATION = { city: 'Antananarivo', country: 'Madagascar', countryCode: 'MG' } as const
export const LOCATION_LABEL = `${LOCATION.city}, ${LOCATION.country}`

/** Professional title, everywhere the main title is shown (hero, About, JSON-LD, og:image:alt, llms.txt) */
export const JOB_TITLE = { fr: 'Développeur IA freelance', en: 'Freelance AI Developer' } as const
/** Entrepreneurship is a proof point, not a title */
export const GOALPAY_ROLE = { fr: 'Co-fondateur de GoalPay', en: 'Co-founder of GoalPay' } as const

export const OG_IMAGE = `${SITE_URL}/preview-opengraph.jpg`
export const PROFILE_IMAGE = `${SITE_URL}/images/profile.jpg`

export const SOCIAL = {
  email: 'contact@andrianantenaina-angelo.site',
  phone: '+261345992047',
  whatsapp: 'https://wa.me/261345992047',
  github: 'https://github.com/ANDRIANANTENAINA001Angelo',
  linkedin: 'https://www.linkedin.com/in/andrianantenaina-angelo',
  facebook: 'https://web.facebook.com/andrianantenaina.angelo.ia/',
  codeur: 'https://www.codeur.com/-angeloa25og',
  booking: 'https://calendly.com/a-angelo-mada/30min'
} as const

export interface OnlineProfile {
  label: string
  url: string
  /** What this profile is for, shown on the About page */
  role: { fr: string; en: string }
  group: 'pro' | 'freelance' | 'code' | 'community'
}

/**
 * Every official profile. Single source for the About page (rel="me" links),
 * JSON-LD `sameAs` and llms.txt: add a profile here and it appears everywhere.
 * Only list profiles confirmed to be mine (several homonyms exist).
 */
export const PROFILES: OnlineProfile[] = [
  {
    label: 'LinkedIn',
    url: SOCIAL.linkedin,
    role: { fr: 'Parcours, recommandations et publications', en: 'Background, recommendations and posts' },
    group: 'pro'
  },
  {
    label: 'GitHub',
    url: SOCIAL.github,
    role: { fr: 'Code source et projets open source', en: 'Source code and open-source projects' },
    group: 'code'
  },
  {
    label: 'Google Developer Profile',
    url: 'https://g.dev/andrianantenaina-angelo-mada',
    role: { fr: 'Profil développeur Google', en: 'Google developer profile' },
    group: 'code'
  },
  {
    label: 'Codeur.com',
    url: SOCIAL.codeur,
    role: { fr: 'Profil freelance (missions en France)', en: 'Freelance profile (French market)' },
    group: 'freelance'
  },
  {
    label: 'Malt',
    url: 'https://www.malt.fr/profile/angeloandrianantenaina',
    role: { fr: 'Profil freelance (missions en France et en Europe)', en: 'Freelance profile (France and Europe)' },
    group: 'freelance'
  },
  // ComeUp: profile exists but its content is not aligned with the brand yet.
  // Uncomment once the profile is rewritten (see brand-perso/03-textes-prets-a-coller.md).
  // {
  //   label: 'ComeUp',
  //   url: 'https://comeup.com/fr/@angelo-av',
  //   role: { fr: 'Services freelance à prix fixe', en: 'Fixed-price freelance services' },
  //   group: 'freelance'
  // },
  {
    label: 'Remote OK',
    url: 'https://remoteok.com/@andrianantenaina_angelo',
    role: { fr: 'Profil pour les missions remote internationales', en: 'Profile for international remote work' },
    group: 'freelance'
  },
  {
    label: 'Facebook (Page pro)',
    url: SOCIAL.facebook,
    role: { fr: 'Actualités et contact', en: 'News and contact' },
    group: 'community'
  },
  {
    label: 'Facebook',
    url: 'https://web.facebook.com/angelo.andrianantenaina.927/',
    role: { fr: 'Profil personnel', en: 'Personal profile' },
    group: 'community'
  }
]

/** GoalPay, the company I co-founded (Organization entity in JSON-LD) */
export const GOALPAY = { name: 'GoalPay', url: 'https://goalpay.mg' } as const
