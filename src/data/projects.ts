// Site is served from '/', kept as a plain string so this module also loads in vite.config.ts
const img = (path: string) => `/images/projects/${path}`

export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  id: string
  slug: string
  /** Used in URL: /projets/{slug}/{tech-slug} */
  techSlug: string
  /** Last content update (YYYY-MM-DD): sitemap lastmod and JSON-LD dateModified */
  dateModified: string
  title: { fr: string; en: string }
  shortDescription: { fr: string; en: string }
  longDescription: { fr: string; en: string }
  challenge: { fr: string; en: string }
  solution: { fr: string; en: string }
  /** Simple text pipeline, e.g. "Source → step → step → output" */
  architecture?: { fr: string; en: string }
  results: { fr: string; en: string }
  technologies: string[]
  tags: string[]
  images: ProjectImage[]
  /** Fallback note shown when a live demo link has expired, instead of a dead link */
  demoNote?: { fr: string; en: string }
  github?: string
  demo?: string
  featured: boolean
  year: string
  status: 'completed' | 'in-progress' | 'live'
  /** `value` may differ by language (decimal separator) */
  metrics?: { label: { fr: string; en: string }; value: string | { fr: string; en: string } }[]
}

export const projects: Project[] = [
  {
    id: 'assistant-sav-ia-ecommerce',
    slug: 'assistant-sav-ia-ecommerce',
    dateModified: '2026-12-12',
    techSlug: 'rag-mcp-openai',
    title: {
      fr: 'Assistant SAV IA pour e-commerce — RAG + MCP + OpenAI',
      en: 'AI Customer Support Assistant for E-commerce — RAG + MCP + OpenAI'
    },
    shortDescription: {
      fr: 'Agent IA de service après-vente qui combine RAG sur les politiques, deux serveurs MCP et un routeur LLM. 13/14 réponses correctes à l’évaluation.',
      en: 'AI customer support agent combining RAG over company policies, two MCP servers and an LLM router. 13/14 correct answers in evaluation.'
    },
    longDescription: {
      fr: 'Assistant de service après-vente pour Varotra Mahomby, un e-commerce fictif basé à Madagascar (électroménager, artisanat, produits du terroir). Réalisé en 24 heures dans le cadre d’un test technique pour e-tsiry, puis déployé en HTTPS sur un VPS. L’assistant répond aux clients en combinant les politiques de l’entreprise (retours, remboursements, livraison internationale, réclamations), leurs données de commande et des calculs fiables. Méthode : conception, spécification et architecture par moi ; implémentation accélérée avec Claude Code ; chaque étape relue, testée et évaluée avant d’être livrée.',
      en: 'Customer support assistant for Varotra Mahomby, a fictional e-commerce company based in Madagascar (home appliances, crafts, local produce). Built in 24 hours as a technical test for e-tsiry, then deployed over HTTPS on a VPS. The assistant answers customers by combining company policies (returns, refunds, international shipping, claims), their order data and reliable calculations. Method: design, specification and architecture by me; implementation accelerated with Claude Code; every step reviewed, tested and evaluated before delivery.'
    },
    challenge: {
      fr: 'Un client pose des questions libres qui mélangent règles et données personnelles (« Ma commande est arrivée abîmée : combien serai-je remboursé, en ariary ? »). L’assistant doit choisir les bonnes sources, ne jamais inventer un montant, refuser ce qui sort de son périmètre, résister aux injections cachées dans un document ou une réclamation, et ne jamais exposer les commandes d’un autre client.',
      en: 'Customers ask free-form questions that mix rules and personal data (“My order arrived damaged: how much will I be refunded, in ariary?”). The assistant must pick the right sources, never invent an amount, decline out-of-scope requests, resist injections hidden in a document or a claim, and never expose another customer’s orders.'
    },
    solution: {
      fr: 'Un routeur (petit LLM, sortie structurée stricte) classe chaque question (RAG, MCP, hybride, hors sujet, clarification) et ne donne à l’agent que les outils utiles. L’agent OpenAI enchaîne les appels d’outils (6 étapes maximum) via un dispatcher qui valide les arguments, impose l’identifiant client côté code et journalise tout. Deux serveurs MCP séparés par niveau de privilège : « store » (stdio, SQLite en lecture seule sauf création de réclamation) et « services » (Streamable HTTP, remboursements et devises, sans accès aux données clients). Le RAG est local : Chroma, embeddings e5 multilingues, seuil de similarité calibré à 0,84. Les calculs sont faits par le code, jamais par le LLM. Sécurité en couches contre l’injection, confirmation humaine avant toute écriture, interface de chat avec étapes en direct, administration de la base de connaissances et évaluation automatique.',
      en: 'A router (small LLM, strict structured output) classifies each question (RAG, MCP, hybrid, off-topic, clarification) and only hands the agent the tools it needs. The OpenAI agent runs a tool-call loop (6 steps max) through a dispatcher that validates arguments, enforces the customer ID in code and logs everything. Two MCP servers split by privilege level: “store” (stdio, SQLite read-only except claim creation) and “services” (Streamable HTTP, refunds and currency conversion, no access to customer data). RAG runs locally: Chroma, multilingual e5 embeddings, similarity threshold calibrated at 0.84. Calculations are done by code, never by the LLM. Layered defences against prompt injection, human confirmation before any write, a chat interface showing live steps, a knowledge-base admin and automated evaluation.'
    },
    architecture: {
      fr: 'Question du client → routeur gpt-4.1-mini (sortie structurée) → agent OpenAI (boucle d’outils) → dispatcher (validation, identifiant client imposé, journal) → RAG local (Chroma + e5) · MCP store (stdio, SQLite) · MCP services (HTTP, remboursements et devises) → réponse sourcée et vérifiée',
      en: 'Customer question → gpt-4.1-mini router (structured output) → OpenAI agent (tool loop) → dispatcher (validation, enforced customer ID, logs) → local RAG (Chroma + e5) · MCP store (stdio, SQLite) · MCP services (HTTP, refunds and currencies) → sourced, checked answer'
    },
    results: {
      fr: 'Sur 14 cas d’évaluation (dont injections et document piégé) : 13/14 réponses correctes (93 %), routage conforme 14/14, latence moyenne 5,2 s. L’échec restant était un faux négatif du critère (« $ US » au lieu de « USD »). En relisant les réponses, j’ai aussi trouvé un faux positif (un retour à 45 jours annoncé possible) : corrigé en faisant calculer les jours par le code. Limites assumées : authentification des clients simulée, détection d’injection par expressions régulières contournable (la défense principale reste l’encapsulation des données et les contrôles du code), évaluation par mots-clés à compléter par un LLM-juge.',
      en: 'On 14 evaluation cases (including injections and a booby-trapped document): 13/14 correct answers (93%), routing 14/14, average latency 5.2 s. The remaining failure was a false negative of the criterion (“US $” instead of “USD”). Reviewing the answers, I also found a false positive (a 45-day return wrongly described as possible): fixed by having code compute the number of days. Known limits: simulated customer authentication, regex-based injection detection that can be bypassed (the main defence is data encapsulation and code-level checks), keyword-based evaluation to be complemented by an LLM judge.'
    },
    technologies: ['Python', 'OpenAI API', 'MCP (Model Context Protocol)', 'RAG', 'Chroma', 'FastAPI', 'SQLite', 'Claude Code'],
    tags: ['ai', 'llm', 'rag', 'mcp'],
    images: [
      { src: img('assistant-sav-ia-ecommerce/hybrid-answer.webp'), alt: 'Assistant SAV IA : réponse hybride RAG + MCP avec remboursement calculé, conversion en ariary et sources citées' },
      { src: img('assistant-sav-ia-ecommerce/steps-live.webp'), alt: 'Agent IA e-commerce : étapes affichées en direct (routage, lecture de la commande via MCP, analyse)' },
      { src: img('assistant-sav-ia-ecommerce/admin.webp'), alt: 'Administration de la base de connaissances RAG : documents indexés et nombre de passages' },
      { src: img('assistant-sav-ia-ecommerce/mobile-rag.webp'), alt: 'Chatbot SAV sur mobile : réponse RAG sur le délai de retour avec la politique citée' }
    ],
    github: 'https://github.com/ANDRIANANTENAINA001Angelo/varotra-sav',
    demo: 'https://agent-varotra.andrianantenaina-angelo.site/chat',
    featured: true,
    year: '2026',
    status: 'live',
    metrics: [
      { label: { fr: 'Réponses correctes', en: 'Correct answers' }, value: '13/14' },
      { label: { fr: 'Routage conforme', en: 'Routing accuracy' }, value: '14/14' },
      { label: { fr: 'Latence moyenne', en: 'Average latency' }, value: { fr: '5,2 s', en: '5.2 s' } }
    ]
  },
  {
    id: 'goalpay',
    slug: 'goalpay',
    dateModified: '2026-12-12',
    techSlug: 'laravel-postgresql-websockets',
    title: {
      fr: 'GoalPay — Plateforme FinTech',
      en: 'GoalPay — FinTech Platform'
    },
    shortDescription: {
      fr: 'SaaS de paiements numériques automatisés et sécurisés. Co-fondé et développé de A à Z.',
      en: 'Automated & secure digital payments SaaS. Co-founded and built from the ground up.'
    },
    longDescription: {
      fr: 'GoalPay est une plateforme FinTech dédiée à l’automatisation et à la sécurisation des paiements numériques à Madagascar. En tant que co-fondateur et Software Engineer, j’ai conçu l’architecture complète, les modules de paiement, le portefeuille électronique, les webhooks et la communication temps réel.',
      en: 'GoalPay is a FinTech platform dedicated to automating and securing digital payments in Madagascar. As co-founder and Software Engineer, I designed the complete architecture, payment modules, e-wallet, webhooks and real-time communication.'
    },
    challenge: {
      fr: 'Construire un système de paiement fiable, sécurisé et scalable capable d’intégrer les opérateurs de mobile money malgaches tout en garantissant la traçabilité et la conformité.',
      en: 'Build a reliable, secure and scalable payment system capable of integrating Malagasy mobile money operators while ensuring traceability and compliance.'
    },
    solution: {
      fr: 'Architecture robuste, PostgreSQL, WebSockets, files d’attente, tâches planifiées, authentification & rôles, documentation OpenAPI, et mécanismes cryptographiques.',
      en: 'Robust architecture, PostgreSQL, WebSockets, queues, scheduled tasks, auth & roles, OpenAPI documentation, and cryptographic mechanisms.'
    },
    architecture: {
      fr: 'Opérateurs Mobile Money → API Laravel (auth, wallet, règles métier) → PostgreSQL → files d’attente (jobs asynchrones) → webhooks sortants → notifications temps réel (WebSockets).',
      en: 'Mobile Money operators → Laravel API (auth, wallet, business rules) → PostgreSQL → queues (async jobs) → outgoing webhooks → real-time notifications (WebSockets).'
    },
    results: {
      fr: '4 500+ transactions traitées pour un volume de 100M+ Ariary. Système en production avec suivi temps réel et automatisation des flux entrants/sortants Mobile Money.',
      en: '4,500+ transactions processed for a volume of 100M+ Ariary. Production system with real-time tracking and automated Mobile Money incoming/outgoing flows.'
    },
    technologies: ['Laravel', 'PostgreSQL', 'WebSockets', 'REST APIs', 'Swagger/OpenAPI', 'PHPUnit', 'Redis', 'Queues'],
    tags: ['fintech', 'fullstack', 'saas'],
    images: [
      { src: img('goalpay/acceuil.webp'), alt: 'GoalPay : page d’accueil de la plateforme de paiement' },
      { src: img('goalpay/portal-payment.webp'), alt: 'GoalPay Portal de Paiement' },
      { src: img('goalpay/donation.webp'), alt: 'GoalPay Donation' }
    ],
    demo: 'https://goalpay.mg',
    featured: true,
    year: '2025 – Présent',
    status: 'live',
    metrics: [
      { label: { fr: 'Transactions', en: 'Transactions' }, value: '4 500+' },
      { label: { fr: 'Volume traité', en: 'Volume processed' }, value: '100M+ Ar' }
    ]
  },
  {
    id: 'predictor-bot',
    slug: 'predictor-bot',
    dateModified: '2026-11-19',
    techSlug: 'fastapi-xgboost-mlflow',
    title: {
      fr: 'PredictorBot — Pipeline MLOps',
      en: 'PredictorBot — MLOps Pipeline'
    },
    shortDescription: {
      fr: 'Pipeline MLOps complet pour la prédiction des cours de devise en temps réel (mémoire de Master).',
      en: 'Full MLOps pipeline for real-time currency exchange rate prediction (Master thesis).'
    },
    longDescription: {
      fr: 'Conception et réalisation d’une plateforme MLOps de prédiction des taux de change (mémoire de Master, en partenariat avec Code & Scale) intégrant l’ensemble du cycle de vie d’un modèle de Machine Learning : collecte, feature engineering, entraînement, versioning, déploiement et API d’inférence.',
      en: 'Design and implementation of an MLOps platform for exchange rate prediction (Master thesis, in partnership with Code & Scale) covering the full machine learning lifecycle: collection, feature engineering, training, versioning, deployment and inference API.'
    },
    challenge: {
      fr: 'Industrialiser un modèle de prédiction de devise de bout en bout avec monitoring, reproductibilité et déploiement automatisé.',
      en: 'Industrialize an end-to-end currency prediction model with monitoring, reproducibility and automated deployment.'
    },
    solution: {
      fr: 'Collecte quasi temps réel via l’API Twelve Data (toutes les 2 minutes), feature engineering (46 features : lags, rendements, volatilité, sessions de marché), modèle XGBoost réentraîné automatiquement chaque heure, tracking et registre de modèles MLflow (27 runs suivis) avec promotion automatique du meilleur modèle en production, API d’inférence FastAPI et dashboard web de suivi temps réel.',
      en: 'Near real-time collection via the Twelve Data API (every 2 minutes), feature engineering (46 features: lags, returns, volatility, market sessions), XGBoost model automatically retrained every hour, MLflow experiment tracking and model registry (27 runs tracked) with automatic promotion of the best model to production, FastAPI inference API and a real-time monitoring web dashboard.'
    },
    architecture: {
      fr: 'Twelve Data (collecte toutes les 2 min) → feature engineering (46 features) → PostgreSQL → entraînement XGBoost (réentraînement horaire) → MLflow (27 runs suivis, registry, promotion auto) → API FastAPI (/predict) → dashboard web temps réel.',
      en: 'Twelve Data (collection every 2 min) → feature engineering (46 features) → PostgreSQL → XGBoost training (hourly retraining) → MLflow (27 runs tracked, registry, auto-promotion) → FastAPI API (/predict) → real-time web dashboard.'
    },
    results: {
      fr: 'Un pipeline qui tourne seul, sans intervention manuelle : collecte, feature engineering, réentraînement, évaluation et promotion du meilleur modèle s’enchaînent automatiquement toutes les heures, avec 27 runs tracés et reproductibles dans MLflow. L’enjeu du projet était l’industrialisation du cycle de vie ML (reproductibilité, monitoring, déploiement continu), pas la performance brute du modèle de prédiction de marché.',
      en: 'A pipeline that runs unattended: collection, feature engineering, retraining, evaluation and promotion of the best model chain automatically every hour, with 27 runs tracked and reproducible in MLflow. The focus of this project was industrializing the ML lifecycle (reproducibility, monitoring, continuous deployment), not raw market-prediction model performance.'
    },
    technologies: ['Python', 'FastAPI', 'XGBoost', 'MLflow', 'PostgreSQL', 'APScheduler', 'Docker', 'CI/CD'],
    tags: ['mlops', 'ai', 'backend'],
    images: [
      { src: img('predictor-bot/ui.webp'), alt: 'PredictorBot — dashboard temps réel (valeur réelle vs prédiction)' },
      { src: img('predictor-bot/mlflow-trained-model.webp'), alt: 'PredictorBot — suivi des runs MLflow' },
      { src: img('predictor-bot/stage-model.webp'), alt: 'PredictorBot — registre de modèles MLflow (staging/prod)' },
      { src: img('predictor-bot/dashboard.webp'), alt: 'PredictorBot — visualisation du dashboard' }
    ],
    demoNote: {
      fr: 'La démo en ligne a expiré — captures du dashboard et du suivi MLflow ci-dessous.',
      en: 'The live demo has expired — dashboard and MLflow tracking screenshots below.'
    },
    featured: true,
    year: '2025 – 2026',
    status: 'completed'
  },
  {
    id: 'ai-photo-album',
    slug: 'ai-photo-album',
    dateModified: '2026-12-12',
    techSlug: 'laravel-fastapi-opencv-llm',
    title: {
      fr: 'AI Photo Album',
      en: 'AI Photo Album'
    },
    shortDescription: {
      fr: 'Organisation intelligente d’albums photo : reconnaissance faciale locale, puis groupement des scènes et mise en page par l’API OpenAI (GPT-4.1 nano).',
      en: 'Intelligent photo album organization: local face recognition, then scene grouping and page layout through the OpenAI API (GPT-4.1 nano).'
    },
    longDescription: {
      fr: 'Application web permettant l’organisation intelligente d’albums photo. Architecture hybride coût-optimisée combinant vision classique et LLM pour le groupement contextuel.',
      en: 'Web application for intelligent photo album organization. Cost-optimized hybrid architecture combining classical vision and LLM for contextual grouping.'
    },
    challenge: {
      fr: 'Offrir une expérience d’organisation photo intelligente tout en maîtrisant les coûts d’appels LLM.',
      en: 'Deliver an intelligent photo organization experience while keeping LLM call costs under control.'
    },
    solution: {
      fr: 'Reconnaissance faciale via OpenCV/dlib (sans appel LLM) + GPT-4.1 Nano pour le groupement contextuel et suggestions de mise en page. Prompts ultra-compacts (~15 tokens/photo) sur une taxonomie de 15 catégories de scènes.',
      en: 'Facial recognition via OpenCV/dlib (no LLM calls) + GPT-4.1 Nano for contextual grouping and layout suggestions. Ultra-compact prompts (~15 tokens/photo) across a taxonomy of 15 scene categories.'
    },
    architecture: {
      fr: 'Photos → détection de visages (OpenCV/dlib, local) → clustering → taxonomie de scènes (15 catégories) → appel LLM compact (GPT-4.1 Nano) pour le groupement contextuel → API Laravel/FastAPI.',
      en: 'Photos → face detection (OpenCV/dlib, local) → clustering → scene taxonomy (15 categories) → compact LLM call (GPT-4.1 Nano) for contextual grouping → Laravel/FastAPI API.'
    },
    results: {
      fr: 'Architecture hybride qui réduit drastiquement le coût par photo tout en conservant une qualité de regroupement et de suggestion élevée.',
      en: 'Hybrid architecture that drastically reduces cost per photo while maintaining high grouping and suggestion quality.'
    },
    technologies: ['Laravel', 'FastAPI', 'Python', 'OpenCV', 'dlib', 'OpenAI', 'PostgreSQL', 'REST APIs'],
    tags: ['ai', 'computer-vision', 'llm'],
    images: [
      { src: img('ai-photo-album/accueil.webp'), alt: 'AI Photo Album : page d’accueil du studio d’albums événementiels, de vos photos à un album mis en page par l’IA' },
      { src: img('ai-photo-album/parcours.webp'), alt: 'AI Photo Album : parcours en trois étapes (import des photos, validation des moments regroupés par l’IA, composition de l’album)' },
      { src: img('ai-photo-album/dashboard.webp'), alt: 'AI Photo Album : tableau de bord pour créer un album événementiel (import, validation des moments, mise en page IA)' },
      { src: img('ai-photo-album/groupement.webp'), alt: 'AI Photo Album : groupement des photos par personnage suggéré par l’IA, avec les difficultés signalées' },
      { src: img('ai-photo-album/editeur.webp'), alt: 'AI Photo Album : éditeur de pages d’album avec glisser-déposer des photos et bouton de mise en page IA' }
    ],
    demo: 'https://album.andrianantenaina-angelo.site',
    featured: true,
    year: '2025 – Présent',
    status: 'live'
  },
  {
    id: 'hebreu-whisper',
    slug: 'hebreu-whisper',
    dateModified: '2026-12-12',
    techSlug: 'laravel-fastapi-speech-ocr',
    title: {
      fr: 'Hébreu Whisper — Transcription & Analyse',
      en: 'Hebrew Whisper — Transcription & Analysis'
    },
    shortDescription: {
      fr: 'Application d’IA pour la transcription et l’analyse de contenus en hébreu ancien (Speech-to-Text + OCR + correction linguistique).',
      en: 'AI application for transcription and analysis of ancient Hebrew content (Speech-to-Text + OCR + linguistic correction).'
    },
    longDescription: {
      fr: 'Application d’intelligence artificielle dédiée à la transcription et à l’analyse de contenus en hébreu ancien. Elle intègre Speech-to-Text, OCR et des traitements linguistiques pour automatiser l’extraction d’informations.',
      en: 'Artificial intelligence application dedicated to the transcription and analysis of ancient Hebrew content. It integrates Speech-to-Text, OCR and linguistic processing to automate information extraction.'
    },
    challenge: {
      fr: 'Obtenir une transcription fiable de l’hébreu ancien (audio + documents scannés) alors que les modèles standards ont un taux d’erreur très élevé.',
      en: 'Achieve reliable transcription of ancient Hebrew (audio + scanned documents) while standard models have a very high error rate.'
    },
    solution: {
      fr: 'Pipeline hybride : Google Cloud Speech-to-Text + OCR, puis rescoring linguistique custom (KenLM + lexique hébraïque) pour corriger les erreurs. Depuis l’interface de correction, une auto-correction par GPT (API OpenAI) reprend ensuite la sortie paragraphe par paragraphe : plusieurs segments partent en un seul appel pour donner le contexte au modèle, chaque segment est balisé pour être réécrit isolément en base, la consigne interdit de changer le sens, et le résultat reste soumis à la validation humaine.',
      en: 'Hybrid pipeline: Google Cloud Speech-to-Text + OCR, followed by custom linguistic rescoring (KenLM + Hebrew lexicon) to correct errors. From the correction interface, a GPT auto-correction step (OpenAI API) then reworks the output paragraph by paragraph: several segments are sent in a single call so the model has context, each segment is tagged so it can be rewritten on its own in the database, the instructions forbid changing the meaning, and the result still goes through human review.'
    },
    architecture: {
      fr: 'Audio / scans → Google Cloud Speech-to-Text + OCR → rescoring linguistique (KenLM + lexique hébraïque) → API Laravel/FastAPI → interface de correction → auto-correction par paragraphe (GPT, API OpenAI) → validation humaine.',
      en: 'Audio / scans → Google Cloud Speech-to-Text + OCR → linguistic rescoring (KenLM + Hebrew lexicon) → Laravel/FastAPI API → correction UI → paragraph-level auto-correction (GPT, OpenAI API) → human review.'
    },
    results: {
      fr: 'Réduction du WER de ~140 % à 10 % sur un corpus d’hébreu ancien grâce au pipeline de correction linguistique.',
      en: 'WER reduced from ~140% to 10% on an ancient Hebrew corpus thanks to the linguistic correction pipeline.'
    },
    technologies: ['Laravel', 'FastAPI', 'Google Cloud Speech-to-Text', 'OCR', 'PostgreSQL', 'KenLM', 'OpenAI API (GPT)'],
    tags: ['ai', 'speech', 'ocr', 'nlp'],
    images: [
      { src: img('hebreu-whisper/acceuil.webp'), alt: 'Hébreu Whisper : page d’accueil de l’application de transcription d’hébreu ancien' },
      { src: img('hebreu-whisper/connexion.webp'), alt: 'Hébreu Whisper : page de connexion' },
      { src: img('hebreu-whisper/page-correction-ia.webp'), alt: 'Hébreu Whisper : transcription d’hébreu ancien et auto-correction par IA' },
      { src: img('hebreu-whisper/page-transcription-reference.webp'), alt: 'Hébreu Whisper : transcription comparée à une référence de la bibliothèque' },
      { src: img('hebreu-whisper/page-transcription-reference-mobile.webp'), alt: 'Hébreu Whisper sur mobile : transcription et référence de la bibliothèque' }
    ],
    featured: true,
    year: '2025 – Présent',
    status: 'live',
    metrics: [
      { label: { fr: 'WER initial', en: 'Initial WER' }, value: '~140 %' },
      { label: { fr: 'WER final', en: 'Final WER' }, value: '10 %' }
    ]
  }
]

export function metricValue(value: string | { fr: string; en: string }, lang: 'fr' | 'en'): string {
  return typeof value === 'string' ? value : value[lang]
}

/** Open Graph image of a case study (generated at build time by src/seo/og-images.ts) */
export const ogImagePath = (project: Project) => `/images/og/${project.slug}.jpg`

const normTech = (tech: string) => tech.toLowerCase().replace(/\(.*?\)/g, '').replace(/\bapi\b/g, '').trim()

/**
 * Similar case studies, computed at build time from shared tags (weight 2) and technologies (weight 1).
 * Ties keep the order of `projects`.
 */
export function similarProjects(slug: string, limit = 3): Project[] {
  const source = getProjectBySlug(slug)
  if (!source) return []
  const techs = new Set(source.technologies.map(normTech))
  return projects
    .filter(p => p.slug !== slug)
    .map(p => ({
      p,
      score:
        2 * p.tags.filter(tag => source.tags.includes(tag)).length +
        p.technologies.filter(tech => techs.has(normTech(tech))).length
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.p)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

export function getProjectUrl(project: Project, lang: 'fr' | 'en' = 'fr'): string {
  // Trailing slash: see trailingSlash() in src/i18n.ts
  return lang === 'fr'
    ? `/projets/${project.slug}/${project.techSlug}/`
    : `/en/projects/${project.slug}/${project.techSlug}/`
}