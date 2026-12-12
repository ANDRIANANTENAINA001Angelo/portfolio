/**
 * Service catalogue — single source for the services section, the service pages,
 * JSON-LD (Service / Offer), the sitemap and llms.txt.
 * Prices are indicative ranges in EUR; the final quote follows the discovery call.
 */
export type L<T = string> = { fr: T; en: T }

export interface ServiceOffer {
  name: L
  description: L
  priceMin: number
  priceMax: number
  /** 'project' = one-off price, 'month' = monthly retainer, 'day' = daily rate */
  unit: 'project' | 'month' | 'day'
  timeline?: L
}

export interface ServiceFaq {
  q: L
  a: L
}

export interface ServiceStep {
  title: L
  text: L
}

/** Optional block for agencies (subcontracting, white label), rendered on the service page */
export interface AgencySection {
  title: L
  intro: L
  points: L<string[]>
}

export interface Service {
  id: string
  slug: L
  /** Short name used in cards, nav and breadcrumbs */
  title: L
  /** <title> and H1 of the service page, carries the target query */
  seoTitle: L
  /** Last content update (YYYY-MM-DD): sitemap lastmod and JSON-LD dateModified */
  dateModified: string
  metaDescription: L
  /** Answer-first summary (AEO): who, what, where, how much, how long */
  summary: L
  /** One-line hook for cards */
  tagline: L
  forWho: L<string[]>
  problems: L<string[]>
  offers: ServiceOffer[]
  faq: ServiceFaq[]
  /** What the client receives (optional, rendered before the offers) */
  deliverables?: L<string[]>
  /** Service-specific process; falls back to the generic process from content.ts */
  process?: ServiceStep[]
  /** Main tools and technologies (optional) */
  stack?: string[]
  agencySection?: AgencySection
  /** Short cross-link paragraph under the summary (supports inline links, see utils/richText.ts) */
  note?: L
  relatedProjects: string[]
  relatedServices: string[]
  keywords: L
}

export const services: Service[] = [
  {
    id: 'ai-agents-rag-mcp',
    dateModified: '2026-12-12',
    slug: { fr: 'developpement-agents-ia-rag-mcp', en: 'ai-agent-rag-mcp-development' },
    title: { fr: 'Agents IA, RAG & MCP', en: 'AI agents, RAG & MCP' },
    seoTitle: {
      fr: 'Développeur agents IA, RAG & MCP freelance',
      en: 'Freelance AI agent, RAG & MCP developer'
    },
    metaDescription: {
      fr: 'Développement d’agents IA, d’assistants RAG et d’intégrations MCP, de la preuve de concept à la production. Sous-traitance et marque blanche pour agences.',
      en: 'AI agents, RAG assistants and MCP integrations, from proof of concept to production. Subcontracting and white-label work for agencies.'
    },
    summary: {
      fr: 'Je conçois et développe des agents IA qui répondent à partir de vos documents (RAG) et agissent dans vos outils via le Model Context Protocol (MCP) : assistant SAV, assistant interne, recherche documentaire, agent qui lit et met à jour vos données. Chaque projet est évalué sur de vrais cas avant la mise en production. Je travaille en direct pour des entreprises ou en sous-traitance, en marque blanche, pour des agences. Basé à Madagascar (UTC+3), en français ou en anglais. Comptez 1 000 à 2 500 € pour une preuve de concept, 2 000 à 5 000 € pour un assistant RAG et 4 000 à 10 000 € pour un agent avec outils MCP en production.',
      en: 'I design and build AI agents that answer from your documents (RAG) and act in your tools through the Model Context Protocol (MCP): customer support assistant, internal assistant, document search, an agent that reads and updates your data. Every project is evaluated on real cases before going to production. I work directly for companies or as a white-label subcontractor for agencies. Based in Madagascar (UTC+3), in English or French. Expect €1,000 to €2,500 for a proof of concept, €2,000 to €5,000 for a RAG assistant and €4,000 to €10,000 for an agent with MCP tools in production.'
    },
    tagline: {
      fr: 'Des agents IA qui citent leurs sources, agissent dans vos outils et sont évalués avant d’être livrés.',
      en: 'AI agents that cite their sources, act in your tools and are evaluated before delivery.'
    },
    forWho: {
      fr: [
        'Agences web et studios qui vendent de l’IA à leurs clients et cherchent un développeur IA en renfort',
        'Entreprises qui veulent un assistant fiable sur leurs documents et leurs données',
        'Porteurs de projet qui veulent tester une idée d’agent IA avec un vrai prototype'
      ],
      en: [
        'Web agencies and studios selling AI to their clients and looking for an AI developer to back them up',
        'Companies that want a reliable assistant on their documents and data',
        'Founders who want to test an AI agent idea with a real prototype'
      ]
    },
    problems: {
      fr: [
        'Votre chatbot répond avec assurance… et invente quand l’information n’est pas dans vos documents.',
        'L’IA doit consulter des commandes, des tickets ou un CRM, mais sans accès incontrôlé à vos données.',
        'Un client vous demande un agent IA et votre équipe n’a ni le temps ni l’expérience pour le livrer.'
      ],
      en: [
        'Your chatbot answers confidently… and makes things up when the information is not in your documents.',
        'The AI needs to look up orders, tickets or a CRM, but without uncontrolled access to your data.',
        'A client asks you for an AI agent and your team has neither the time nor the experience to deliver it.'
      ]
    },
    deliverables: {
      fr: [
        'Un agent ou un assistant en ligne (API, interface de chat ou intégration dans votre outil)',
        'Une base de connaissances indexée, avec ajout et retrait de documents',
        'Des outils MCP séparés par niveau de privilège, avec confirmation humaine avant toute écriture',
        'Un jeu d’évaluation (questions types, cas pièges, injections) et son rapport',
        'Des journaux de chaque appel d’outil, la documentation et le code sur votre dépôt'
      ],
      en: [
        'An agent or assistant online (API, chat interface or integration in your tool)',
        'An indexed knowledge base, with document upload and removal',
        'MCP tools split by privilege level, with human confirmation before any write',
        'An evaluation set (typical questions, edge cases, injections) and its report',
        'Logs of every tool call, documentation and code on your repository'
      ]
    },
    process: [
      {
        title: { fr: 'Cadrage', en: 'Scoping' },
        text: {
          fr: 'Cas d’usage, sources de données, outils à connecter, risques et critères de réussite fixés par écrit.',
          en: 'Use case, data sources, tools to connect, risks and success criteria agreed in writing.'
        }
      },
      {
        title: { fr: 'Prototype', en: 'Prototype' },
        text: {
          fr: 'Une première version testable rapidement sur vos vrais documents et vos vraies questions.',
          en: 'A first version you can test quickly on your real documents and questions.'
        }
      },
      {
        title: { fr: 'Évaluation', en: 'Evaluation' },
        text: {
          fr: 'Jeu de questions avec réponses attendues, cas hors sujet et tentatives d’injection ; on mesure avant de déployer.',
          en: 'A question set with expected answers, off-topic cases and injection attempts; we measure before deploying.'
        }
      },
      {
        title: { fr: 'Mise en production', en: 'Production' },
        text: {
          fr: 'Déploiement sur votre hébergement, limites d’usage, journalisation, documentation et accès remis à votre nom.',
          en: 'Deployment on your hosting, usage limits, logging, documentation and access handed over in your name.'
        }
      },
      {
        title: { fr: 'Suivi', en: 'Follow-up' },
        text: {
          fr: 'Relecture des conversations réelles, ajout de documents, ajustement des consignes et nouvelles évaluations.',
          en: 'Review of real conversations, new documents, prompt adjustments and new evaluation runs.'
        }
      }
    ],
    stack: ['OpenAI API', 'Claude (Anthropic)', 'MCP (Model Context Protocol)', 'RAG : Chroma, pgvector', 'FastAPI', 'Laravel', 'n8n', 'Python'],
    offers: [
      {
        name: { fr: 'Prototype / preuve de concept', en: 'Prototype / proof of concept' },
        description: {
          fr: 'Un agent ou un assistant testable sur un périmètre réduit, pour valider l’idée, la qualité des réponses et le coût avant d’investir davantage.',
          en: 'An agent or assistant you can test on a narrow scope, to validate the idea, answer quality and cost before investing further.'
        },
        priceMin: 1000,
        priceMax: 2500,
        unit: 'project',
        timeline: { fr: '1 à 2 semaines', en: '1 to 2 weeks' }
      },
      {
        name: { fr: 'Assistant RAG sur vos documents', en: 'RAG assistant on your documents' },
        description: {
          fr: 'Assistant qui répond à partir de vos documents (PDF, pages, FAQ) en citant ses sources, et qui dit « je ne sais pas » quand l’information manque. Interface d’administration de la base de connaissances incluse.',
          en: 'Assistant that answers from your documents (PDFs, pages, FAQs) with cited sources, and says “I don’t know” when the information is missing. Knowledge-base admin included.'
        },
        priceMin: 2000,
        priceMax: 5000,
        unit: 'project',
        timeline: { fr: '2 à 4 semaines', en: '2 to 4 weeks' }
      },
      {
        name: { fr: 'Agent IA avec outils MCP en production', en: 'AI agent with MCP tools in production' },
        description: {
          fr: 'Agent qui combine RAG et actions dans vos systèmes (commandes, tickets, CRM, calculs) via des serveurs MCP, avec routage, validation des appels, confirmation humaine et évaluation automatique.',
          en: 'Agent combining RAG and actions in your systems (orders, tickets, CRM, calculations) through MCP servers, with routing, call validation, human confirmation and automated evaluation.'
        },
        priceMin: 4000,
        priceMax: 10000,
        unit: 'project',
        timeline: { fr: '4 à 8 semaines', en: '4 to 8 weeks' }
      },
      {
        name: { fr: 'Renfort pour agences / marque blanche', en: 'Agency support / white label' },
        description: {
          fr: 'Je rejoins votre équipe sur un projet IA client, dans vos outils et sous votre marque : développement, revue de code, évaluation. Au jour ou au forfait.',
          en: 'I join your team on a client AI project, in your tools and under your brand: development, code review, evaluation. Daily rate or fixed price.'
        },
        priceMin: 250,
        priceMax: 400,
        unit: 'day'
      }
    ],
    agencySection: {
      title: { fr: 'Vous êtes une agence ?', en: 'Are you an agency?' },
      intro: {
        fr: 'Vous avez vendu un projet d’agent IA ou d’assistant RAG à un client, ou vous voulez en proposer sans recruter ? Je travaille en sous-traitance, discrètement, comme un membre de votre équipe.',
        en: 'You have sold an AI agent or RAG assistant project to a client, or want to offer one without hiring? I work as a subcontractor, discreetly, as a member of your team.'
      },
      points: {
        fr: [
          'Marque blanche : livrables, documentation et démos à votre nom ; je n’entre en contact avec votre client que si vous le souhaitez.',
          'Accord de confidentialité (NDA) signé avant le premier échange technique si vous le demandez.',
          'Travail dans vos outils : votre dépôt Git, vos tickets Jira ou Linear, votre Slack, vos conventions de code.',
          'Communication en français ou en anglais, écrite et régulière, adaptée au travail asynchrone.',
          'Fuseau UTC+3 : 1 à 2 heures d’écart avec l’Europe, des plages communes chaque jour ouvré.',
          'Au jour pour un renfort, ou au forfait pour un projet cadré.'
        ],
        en: [
          'White label: deliverables, documentation and demos in your name; I only talk to your client if you want me to.',
          'Non-disclosure agreement (NDA) signed before the first technical exchange if you ask for it.',
          'Work inside your tools: your Git repository, your Jira or Linear tickets, your Slack, your coding conventions.',
          'Communication in English or French, written and regular, suited to async work.',
          'UTC+3 time zone: 1 to 2 hours from Europe, overlapping hours every working day.',
          'Daily rate for team support, or a fixed price for a scoped project.'
        ]
      }
    },
    faq: [
      {
        q: { fr: 'Quelle différence entre un chatbot et un agent IA ?', en: 'What is the difference between a chatbot and an AI agent?' },
        a: {
          fr: 'Un chatbot répond à partir de ce qu’il sait. Un agent IA choisit des outils pour obtenir l’information ou agir : chercher dans vos documents, lire une commande, calculer un remboursement, ouvrir un ticket. Le code contrôle chaque appel d’outil, et les actions sensibles demandent une confirmation.',
          en: 'A chatbot answers from what it knows. An AI agent picks tools to get information or act: search your documents, read an order, compute a refund, open a ticket. Code checks every tool call, and sensitive actions require confirmation.'
        }
      },
      {
        q: { fr: 'Qu’est-ce que le MCP et pourquoi l’utiliser ?', en: 'What is MCP and why use it?' },
        a: {
          fr: 'Le Model Context Protocol est un standard ouvert pour exposer des outils et des données à un modèle d’IA. Vos outils deviennent des serveurs MCP réutilisables par n’importe quel client compatible, et chaque serveur peut avoir ses propres droits : un serveur qui lit les commandes n’a pas besoin d’accéder aux paiements.',
          en: 'The Model Context Protocol is an open standard for exposing tools and data to an AI model. Your tools become MCP servers any compatible client can reuse, and each server can have its own permissions: a server that reads orders does not need access to payments.'
        }
      },
      {
        q: { fr: 'Comment évitez-vous que l’assistant invente des réponses ?', en: 'How do you stop the assistant from making things up?' },
        a: {
          fr: 'Plusieurs garde-fous : un seuil de pertinence calibré sous lequel l’assistant dit qu’il ne sait pas, des sources citées, des montants et des dates calculés par le code et jamais par le modèle, et un jeu d’évaluation relancé à chaque changement important.',
          en: 'Several safeguards: a calibrated relevance threshold below which the assistant says it does not know, cited sources, amounts and dates computed by code and never by the model, and an evaluation set re-run after every significant change.'
        }
      },
      {
        q: { fr: 'Mes données sont-elles envoyées au fournisseur du modèle ?', en: 'Is my data sent to the model provider?' },
        a: {
          fr: 'Seuls les passages utiles à la question sont envoyés au modèle. Les embeddings peuvent être calculés localement, sans envoyer vos documents à un service externe. Le choix du modèle (OpenAI, Claude, ou un modèle open source auto-hébergé) se fait selon vos contraintes de confidentialité, et les comptes restent à votre nom.',
          en: 'Only the passages relevant to the question are sent to the model. Embeddings can be computed locally, without sending your documents to an external service. The model (OpenAI, Claude, or a self-hosted open-source model) is chosen according to your confidentiality constraints, and accounts stay in your name.'
        }
      },
      {
        q: { fr: 'Travaillez-vous en marque blanche pour des agences ?', en: 'Do you work white-label for agencies?' },
        a: {
          fr: 'Oui. Je livre sous votre marque, dans vos outils (Git, Jira ou Linear, Slack), avec un accord de confidentialité si besoin. Vous gardez la relation avec votre client.',
          en: 'Yes. I deliver under your brand, inside your tools (Git, Jira or Linear, Slack), under an NDA if needed. You keep the relationship with your client.'
        }
      },
      {
        q: { fr: 'Utilisez-vous l’IA pour développer ?', en: 'Do you use AI to write code?' },
        a: {
          fr: 'Oui. Je conçois l’architecture et les spécifications moi-même, puis j’utilise Claude Code pour accélérer l’implémentation. Chaque étape est relue, testée et évaluée avant d’être livrée.',
          en: 'Yes. I design the architecture and specifications myself, then use Claude Code to speed up implementation. Every step is reviewed, tested and evaluated before delivery.'
        }
      }
    ],
    relatedProjects: ['assistant-sav-ia-ecommerce', 'ai-photo-album', 'hebreu-whisper'],
    relatedServices: ['automation-ai-agents', 'web-saas-development'],
    keywords: {
      fr: 'développeur agents IA freelance, développement agent IA, assistant RAG, MCP Model Context Protocol, sous-traitance IA agence, marque blanche IA, développeur IA freelance Madagascar',
      en: 'freelance AI agent developer, AI agent development, RAG assistant, MCP Model Context Protocol, AI subcontracting for agencies, white-label AI development, freelance AI developer Madagascar'
    }
  },
  {
    id: 'automation-ai-agents',
    dateModified: '2026-12-12',
    slug: { fr: 'automatisation-n8n-agents-ia', en: 'n8n-automation-ai-agents' },
    title: { fr: 'Automatisation n8n & workflows IA', en: 'n8n Automation & AI Workflows' },
    seoTitle: {
      fr: 'Freelance automatisation n8n et workflows IA',
      en: 'Freelance n8n automation and AI workflows'
    },
    metaDescription: {
      fr: 'Automatisation n8n freelance depuis Madagascar : workflows qui relient vos outils, avec des étapes IA (tri, extraction, rédaction). À partir de 800 €, livré en 1 à 5 semaines.',
      en: 'Freelance n8n automation from Madagascar: workflows connecting your tools, with AI steps (sorting, extraction, drafting). From €800, delivered in 1 to 5 weeks.'
    },
    summary: {
      fr: 'J’automatise les tâches répétitives de votre entreprise avec n8n : des workflows qui relient vos outils (formulaires, CRM, agenda, email, facturation) et y ajoutent des étapes IA pour trier les demandes, extraire des informations, rédiger des réponses ou qualifier des prospects. Basé à Madagascar (UTC+3), je travaille à distance pour des PME et startups francophones. Comptez 800 à 2 500 € pour une automatisation et 1 500 à 4 000 € pour un workflow avec étapes IA, livrés en 1 à 5 semaines.',
      en: 'I automate your company’s repetitive tasks with n8n: workflows connecting your tools (forms, CRM, calendar, email, invoicing) with AI steps that sort requests, extract information, draft replies or qualify leads. Based in Madagascar (UTC+3), I work remotely with SMEs and startups. Expect €800 to €2,500 for an automation and €1,500 to €4,000 for a workflow with AI steps, delivered in 1 to 5 weeks.'
    },
    tagline: {
      fr: 'Vos processus tournent seuls : leads, relances, devis et reporting passent par n8n.',
      en: 'Your processes run on their own: leads, follow-ups, quotes and reporting go through n8n.'
    },
    note: {
      fr: 'Besoin d’un agent sur mesure qui s’appuie sur vos documents (RAG) ou agit dans vos systèmes via MCP ? Voir le service [développement d’agents IA, RAG & MCP](service:ai-agents-rag-mcp).',
      en: 'Need a custom agent grounded in your documents (RAG) or acting in your systems through MCP? See [AI agent, RAG & MCP development](service:ai-agents-rag-mcp).'
    },
    forWho: {
      fr: [
        'PME et indépendants qui copient-collent des données entre leurs outils',
        'Équipes commerciales qui perdent des leads faute de suivi',
        'Services support qui répondent toujours aux mêmes questions'
      ],
      en: [
        'SMEs and freelancers copy-pasting data between their tools',
        'Sales teams losing leads for lack of follow-up',
        'Support teams answering the same questions over and over'
      ]
    },
    problems: {
      fr: [
        'Les demandes entrantes ne sont ni triées ni qualifiées, les bons prospects attendent.',
        'Les relances se font à la main, quand quelqu’un y pense.',
        'Vos outils (formulaire, CRM, agenda, email, facturation) ne se parlent pas.'
      ],
      en: [
        'Incoming requests are neither sorted nor qualified, good prospects wait.',
        'Follow-ups are done by hand, whenever someone remembers.',
        'Your tools (forms, CRM, calendar, email, invoicing) don’t talk to each other.'
      ]
    },
    offers: [
      {
        name: { fr: 'Automatisation de processus avec n8n', en: 'Process automation with n8n' },
        description: {
          fr: 'Workflows n8n qui relient vos outils : leads vers CRM, devis et facturation, relances, synchronisation de données, reporting automatique. Gestion des erreurs et documentation incluses.',
          en: 'n8n workflows connecting your tools: leads to CRM, quotes and invoicing, follow-ups, data sync, automated reporting. Error handling and documentation included.'
        },
        priceMin: 800,
        priceMax: 2500,
        unit: 'project',
        timeline: { fr: '1 à 3 semaines', en: '1 to 3 weeks' }
      },
      {
        name: { fr: 'Workflow n8n avec étapes IA', en: 'n8n workflow with AI steps' },
        description: {
          fr: 'Workflow n8n où un modèle IA trie, résume, extrait ou rédige : qualification de prospects, réponses support préparées, prise de rendez-vous. Actions tracées, validation humaine sur les envois sensibles.',
          en: 'n8n workflow where an AI model sorts, summarises, extracts or drafts: lead qualification, prepared support replies, meeting booking. Logged actions, human approval for sensitive sends.'
        },
        priceMin: 1500,
        priceMax: 4000,
        unit: 'project',
        timeline: { fr: '2 à 5 semaines', en: '2 to 5 weeks' }
      },
      {
        name: { fr: 'Maintenance et évolution', en: 'Maintenance and improvements' },
        description: {
          fr: 'Surveillance de vos workflows et agents, corrections, ajustement des prompts et petites évolutions chaque mois.',
          en: 'Monitoring of your workflows and agents, fixes, prompt tuning and small improvements every month.'
        },
        priceMin: 150,
        priceMax: 400,
        unit: 'month'
      }
    ],
    faq: [
      {
        q: { fr: 'Pourquoi n8n plutôt que Zapier ou Make ?', en: 'Why n8n rather than Zapier or Make?' },
        a: {
          fr: 'n8n peut être auto-hébergé : vos données restent chez vous et le coût ne grimpe pas avec le nombre d’exécutions. Il permet aussi d’intégrer du code et des agents IA quand un outil no-code atteint ses limites. Si vous êtes déjà sur Zapier ou Make, je peux travailler dessus.',
          en: 'n8n can be self-hosted: your data stays with you and costs don’t grow with the number of executions. It also lets me add code and AI agents where no-code tools hit their limits. If you already use Zapier or Make, I can work with them.'
        }
      },
      {
        q: { fr: 'Une étape IA peut-elle se tromper ?', en: 'Can an AI step make mistakes?' },
        a: {
          fr: 'Oui, c’est pourquoi le modèle propose et rédige, mais les actions sont exécutées par des workflows contrôlés. Chaque action est journalisée, et les envois sensibles peuvent passer par une validation humaine.',
          en: 'Yes, which is why the model suggests and drafts while actions are executed by controlled workflows. Every action is logged, and sensitive sends can require human approval.'
        }
      },
      {
        q: { fr: 'Qui paie les coûts des modèles IA et de l’hébergement ?', en: 'Who pays for AI model and hosting costs?' },
        a: {
          fr: 'Les abonnements (hébergement, API des modèles IA) sont à votre nom pour que vous gardiez la main. Je vous indique le coût mensuel estimé avant de démarrer, souvent quelques dizaines d’euros.',
          en: 'Subscriptions (hosting, AI model APIs) are in your name so you stay in control. I give you the estimated monthly cost before we start, often a few dozen euros.'
        }
      }
    ],
    relatedProjects: ['ai-photo-album', 'goalpay'],
    relatedServices: ['ai-agents-rag-mcp', 'data-dashboards', 'ai-content-marketing'],
    keywords: {
      fr: 'freelance n8n, expert automatisation n8n, workflow IA, automatisation IA, automatisation n8n Madagascar',
      en: 'freelance n8n developer, n8n automation expert, AI workflow, AI automation, n8n automation Madagascar'
    }
  },
  {
    id: 'web-saas-development',
    dateModified: '2026-11-19',
    slug: { fr: 'developpement-web-saas', en: 'web-saas-development' },
    title: { fr: 'Développement web & SaaS', en: 'Web & SaaS development' },
    seoTitle: {
      fr: 'Développeur web freelance : site, MVP SaaS et intégrations API',
      en: 'Freelance web developer: websites, SaaS MVPs and API integrations'
    },
    metaDescription: {
      fr: 'Développeur freelance à Madagascar : site vitrine optimisé SEO, MVP SaaS prêt pour vos premiers clients, intégration d’API et de paiements (Mobile Money). De 500 à 8 000 €.',
      en: 'Freelance developer based in Madagascar: SEO-optimised websites, SaaS MVPs ready for your first customers, API and payment integrations (Mobile Money). From €500 to €8,000.'
    },
    summary: {
      fr: 'Je conçois et mets en ligne des sites et des produits web qui tiennent en production : site vitrine optimisé pour Google, MVP SaaS pour tester votre marché avec de vrais clients, intégrations d’API et de paiements. Co-fondateur de GoalPay (plus de 100 millions d’Ariary traités), je travaille à distance depuis Madagascar. Comptez 500 à 1 500 € pour un site, 3 000 à 8 000 € pour un MVP.',
      en: 'I design and ship websites and web products that hold up in production: Google-optimised websites, SaaS MVPs to test your market with real customers, API and payment integrations. Co-founder of GoalPay (over 100 million Ariary processed), I work remotely from Madagascar. Expect €500 to €1,500 for a website and €3,000 to €8,000 for an MVP.'
    },
    tagline: {
      fr: 'Du site qui se trouve sur Google au MVP SaaS utilisé par vos premiers clients.',
      en: 'From a website people find on Google to a SaaS MVP your first customers use.'
    },
    forWho: {
      fr: [
        'Fondateurs qui veulent valider une idée avec un vrai produit',
        'PME dont le site n’apporte aucun contact',
        'Entreprises qui doivent connecter un paiement ou une API tierce'
      ],
      en: [
        'Founders who want to validate an idea with a real product',
        'SMEs whose website brings no leads',
        'Companies that need to connect a payment provider or a third-party API'
      ]
    },
    problems: {
      fr: [
        'Votre site est joli mais invisible sur Google et ne génère aucune demande.',
        'Votre idée de SaaS reste au stade de maquette faute d’équipe technique.',
        'Les paiements et les échanges avec vos partenaires se font encore à la main.'
      ],
      en: [
        'Your website looks nice but is invisible on Google and brings no requests.',
        'Your SaaS idea is stuck at mockup stage for lack of a technical team.',
        'Payments and exchanges with partners are still handled by hand.'
      ]
    },
    offers: [
      {
        name: { fr: 'Site vitrine ou landing page optimisée SEO', en: 'SEO-optimised website or landing page' },
        description: {
          fr: 'Site rapide, lisible par Google et par les moteurs IA, avec formulaire de contact relié à votre email ou CRM et suivi d’audience.',
          en: 'Fast website readable by Google and AI engines, with a contact form wired to your email or CRM and audience tracking.'
        },
        priceMin: 500,
        priceMax: 1500,
        unit: 'project',
        timeline: { fr: '1 à 3 semaines', en: '1 to 3 weeks' }
      },
      {
        name: { fr: 'MVP SaaS', en: 'SaaS MVP' },
        description: {
          fr: 'De l’idée à un produit utilisable par vos premiers clients : comptes utilisateurs, fonctionnalité cœur, paiement, espace d’administration et mise en ligne. Livraisons chaque semaine pour ajuster en route.',
          en: 'From idea to a product your first customers can use: user accounts, core feature, payment, admin area and launch. Weekly deliveries so we can adjust along the way.'
        },
        priceMin: 3000,
        priceMax: 8000,
        unit: 'project',
        timeline: { fr: '4 à 10 semaines', en: '4 to 10 weeks' }
      },
      {
        name: { fr: 'Intégration d’API et de paiements', en: 'API and payment integration' },
        description: {
          fr: 'Connexion de votre application à un moyen de paiement (Mobile Money, carte bancaire) ou à une API tierce, avec webhooks, journalisation et reprise sur erreur.',
          en: 'Connecting your application to a payment method (Mobile Money, cards) or a third-party API, with webhooks, logging and error recovery.'
        },
        priceMin: 600,
        priceMax: 2000,
        unit: 'project',
        timeline: { fr: '1 à 3 semaines', en: '1 to 3 weeks' }
      }
    ],
    faq: [
      {
        q: { fr: 'Le code m’appartient-il ?', en: 'Do I own the code?' },
        a: {
          fr: 'Oui. Le code, les accès et la documentation vous sont remis à la fin du projet, sur votre propre dépôt et votre propre hébergement.',
          en: 'Yes. Code, access and documentation are handed over at the end of the project, on your own repository and hosting.'
        }
      },
      {
        q: { fr: 'Combien de temps pour lancer un MVP ?', en: 'How long does it take to launch an MVP?' },
        a: {
          fr: 'Entre 4 et 10 semaines selon le périmètre. On commence par la fonctionnalité qui prouve la valeur de votre produit, le reste vient ensuite.',
          en: 'Between 4 and 10 weeks depending on scope. We start with the feature that proves your product’s value; the rest comes later.'
        }
      }
    ],
    relatedProjects: ['goalpay'],
    relatedServices: ['automation-ai-agents', 'data-dashboards'],
    keywords: {
      fr: 'développeur freelance Madagascar, développeur web freelance, création MVP SaaS, intégration API paiement, Mobile Money',
      en: 'freelance developer Madagascar, freelance web developer, SaaS MVP development, payment API integration, Mobile Money'
    }
  },
  {
    id: 'data-dashboards',
    dateModified: '2026-11-19',
    slug: { fr: 'data-tableaux-de-bord-modeles-predictifs', en: 'data-dashboards-predictive-models' },
    title: { fr: 'Data & modèles prédictifs', en: 'Data & predictive models' },
    seoTitle: {
      fr: 'Freelance data : tableaux de bord, collecte de données et modèles prédictifs',
      en: 'Freelance data services: dashboards, data collection and predictive models'
    },
    metaDescription: {
      fr: 'Data scientist et ingénieur IA freelance à Madagascar : tableaux de bord KPI, collecte et enrichissement de données, modèles prédictifs mis en production (MLOps). De 500 à 4 000 €.',
      en: 'Freelance data scientist and AI engineer based in Madagascar: KPI dashboards, data collection and enrichment, predictive models in production (MLOps). From €500 to €4,000.'
    },
    summary: {
      fr: 'Je transforme vos données dispersées en décisions : tableaux de bord de suivi mis à jour automatiquement, collecte et enrichissement de données (leads, prix, avis), et modèles prédictifs déployés pour anticiper ventes, stock ou demande. Titulaire d’un Master en IA, je travaille à distance depuis Madagascar. Comptez 500 à 1 800 € pour un tableau de bord ou une collecte, 1 500 à 4 000 € pour un modèle prédictif en production.',
      en: 'I turn scattered data into decisions: automatically refreshed KPI dashboards, data collection and enrichment (leads, prices, reviews), and predictive models deployed to anticipate sales, stock or demand. With a Master’s degree in AI, I work remotely from Madagascar. Expect €500 to €1,800 for a dashboard or a data collection job, €1,500 to €4,000 for a predictive model in production.'
    },
    tagline: {
      fr: 'Des indicateurs fiables à jour, et des prévisions qui tournent en production.',
      en: 'Reliable, up-to-date metrics, and forecasts running in production.'
    },
    forWho: {
      fr: [
        'Dirigeants qui pilotent encore avec des exports Excel',
        'Équipes commerciales qui ont besoin de listes de prospects qualifiées',
        'Entreprises qui veulent anticiper ventes, stock ou demande'
      ],
      en: [
        'Managers still steering with Excel exports',
        'Sales teams that need qualified prospect lists',
        'Companies that want to anticipate sales, stock or demand'
      ]
    },
    problems: {
      fr: [
        'Vos chiffres sont éparpillés entre plusieurs outils et jamais à jour.',
        'Construire une liste de prospects prend des heures de copier-coller.',
        'Votre modèle de prévision vit dans un notebook que personne n’utilise.'
      ],
      en: [
        'Your numbers are scattered across tools and never up to date.',
        'Building a prospect list takes hours of copy-pasting.',
        'Your forecasting model lives in a notebook nobody uses.'
      ]
    },
    offers: [
      {
        name: { fr: 'Tableau de bord KPI', en: 'KPI dashboard' },
        description: {
          fr: 'Vos indicateurs clés réunis dans un tableau de bord mis à jour automatiquement depuis vos outils (ventes, marketing, finance, opérations).',
          en: 'Your key metrics in one dashboard, refreshed automatically from your tools (sales, marketing, finance, operations).'
        },
        priceMin: 600,
        priceMax: 1800,
        unit: 'project',
        timeline: { fr: '1 à 3 semaines', en: '1 to 3 weeks' }
      },
      {
        name: { fr: 'Collecte et enrichissement de données', en: 'Data collection and enrichment' },
        description: {
          fr: 'Collecte automatisée et nettoyage de données publiques (annuaires, avis, prix) et enrichissement de vos listes de prospects, dans le respect des conditions d’utilisation et du RGPD.',
          en: 'Automated collection and cleaning of public data (directories, reviews, prices) and enrichment of your prospect lists, respecting terms of use and GDPR.'
        },
        priceMin: 500,
        priceMax: 1500,
        unit: 'project',
        timeline: { fr: '1 à 2 semaines', en: '1 to 2 weeks' }
      },
      {
        name: { fr: 'Modèle prédictif en production (MLOps)', en: 'Predictive model in production (MLOps)' },
        description: {
          fr: 'Prévision de ventes, de stock ou de demande, servie par une API, avec suivi des expériences, réentraînement automatique et surveillance des performances.',
          en: 'Sales, stock or demand forecasting served by an API, with experiment tracking, automated retraining and performance monitoring.'
        },
        priceMin: 1500,
        priceMax: 4000,
        unit: 'project',
        timeline: { fr: '3 à 6 semaines', en: '3 to 6 weeks' }
      }
    ],
    faq: [
      {
        q: { fr: 'Faut-il beaucoup de données pour un modèle prédictif ?', en: 'Do I need a lot of data for a predictive model?' },
        a: {
          fr: 'Pas forcément. Un historique d’un an de ventes suffit souvent pour une première prévision utile. J’évalue la qualité de vos données lors du premier échange avant de proposer quoi que ce soit.',
          en: 'Not necessarily. One year of sales history is often enough for a useful first forecast. I assess your data quality during the first call before proposing anything.'
        }
      },
      {
        q: { fr: 'Mes données restent-elles confidentielles ?', en: 'Does my data stay confidential?' },
        a: {
          fr: 'Oui. Je travaille sur vos environnements ou sur des accès dédiés, avec un accord de confidentialité si besoin, et je supprime mes copies en fin de mission.',
          en: 'Yes. I work on your environments or dedicated access, under an NDA if needed, and delete my copies at the end of the engagement.'
        }
      }
    ],
    relatedProjects: ['predictor-bot', 'goalpay'],
    relatedServices: ['automation-ai-agents', 'web-saas-development'],
    keywords: {
      fr: 'data scientist freelance Madagascar, tableau de bord KPI, scraping enrichissement leads, modèle prédictif, MLOps freelance',
      en: 'freelance data scientist Madagascar, KPI dashboard, lead scraping and enrichment, predictive model, freelance MLOps'
    }
  },
  {
    id: 'ai-content-marketing',
    dateModified: '2026-11-19',
    slug: { fr: 'creation-contenu-marketing-ia', en: 'ai-content-marketing' },
    title: { fr: 'Contenu marketing avec l’IA', en: 'AI-powered content marketing' },
    seoTitle: {
      fr: 'Création de contenu marketing avec l’IA : articles SEO et réseaux sociaux',
      en: 'AI content marketing: SEO articles and social media'
    },
    metaDescription: {
      fr: 'Création de contenu marketing assistée par IA : articles SEO relus, posts LinkedIn et Facebook, et système automatisé de la veille à la publication. À partir de 300 € par mois.',
      en: 'AI-assisted content marketing: reviewed SEO articles, LinkedIn and Facebook posts, and an automated system from research to publishing. From €300 per month.'
    },
    summary: {
      fr: 'Je produis du contenu marketing avec l’IA, relu par un humain : articles optimisés pour Google et les moteurs IA, posts pour LinkedIn et Facebook. Je peux aussi installer chez vous un système automatisé qui va de la veille à la publication, avec votre validation avant chaque post. Comptez 300 à 900 € par mois pour un pack de contenus, 800 à 2 000 € pour le système automatisé.',
      en: 'I produce AI-assisted, human-reviewed marketing content: articles optimised for Google and AI engines, posts for LinkedIn and Facebook. I can also set up an automated system that goes from research to publishing, with your approval before each post. Expect €300 to €900 per month for a content pack and €800 to €2,000 for the automated system.'
    },
    tagline: {
      fr: 'Une présence régulière sur Google et les réseaux, sans y passer vos soirées.',
      en: 'A steady presence on Google and social media, without spending your evenings on it.'
    },
    forWho: {
      fr: [
        'Indépendants et PME qui publient de façon irrégulière',
        'Entreprises dont le site n’a pas de contenu à indexer',
        'Équipes marketing qui veulent industrialiser leur production'
      ],
      en: [
        'Freelancers and SMEs who publish irregularly',
        'Companies whose website has no content to index',
        'Marketing teams that want to scale their production'
      ]
    },
    problems: {
      fr: [
        'Vous savez qu’il faut publier, mais vous n’avez ni le temps ni la régularité.',
        'Vos concurrents apparaissent dans Google et ChatGPT, pas vous.',
        'Le contenu généré par IA sans relecture sonne faux et abîme votre image.'
      ],
      en: [
        'You know you should publish, but lack the time and consistency.',
        'Your competitors show up on Google and ChatGPT, you don’t.',
        'Unreviewed AI content sounds fake and hurts your brand.'
      ]
    },
    offers: [
      {
        name: { fr: 'Pack de contenus SEO et réseaux sociaux', en: 'SEO and social media content pack' },
        description: {
          fr: 'Chaque mois : articles de blog optimisés SEO et AEO, posts LinkedIn ou Facebook, calendrier éditorial. Rédigés avec l’IA à partir de vos sujets, relus et ajustés à votre ton.',
          en: 'Every month: SEO and AEO-optimised blog articles, LinkedIn or Facebook posts, editorial calendar. Written with AI from your topics, reviewed and adjusted to your voice.'
        },
        priceMin: 300,
        priceMax: 900,
        unit: 'month'
      },
      {
        name: { fr: 'Système automatisé de création de contenu', en: 'Automated content creation system' },
        description: {
          fr: 'Workflow installé chez vous : veille sur vos sujets, proposition d’idées, rédaction des brouillons, validation en un clic, publication programmée sur vos réseaux.',
          en: 'Workflow set up on your side: topic monitoring, idea suggestions, draft writing, one-click approval, scheduled publishing on your social channels.'
        },
        priceMin: 800,
        priceMax: 2000,
        unit: 'project',
        timeline: { fr: '2 à 3 semaines', en: '2 to 3 weeks' }
      }
    ],
    faq: [
      {
        q: { fr: 'Google pénalise-t-il le contenu écrit avec l’IA ?', en: 'Does Google penalise AI-written content?' },
        a: {
          fr: 'Google pénalise le contenu sans valeur, pas l’outil utilisé. Chaque contenu est relu, enrichi de votre expertise et de vos exemples réels avant publication.',
          en: 'Google penalises low-value content, not the tool used. Every piece is reviewed and enriched with your expertise and real examples before publishing.'
        }
      },
      {
        q: { fr: 'Qu’est-ce que l’AEO ?', en: 'What is AEO?' },
        a: {
          fr: 'L’Answer Engine Optimization consiste à structurer vos contenus pour qu’ils soient repris par les moteurs de réponse (ChatGPT, Perplexity, Google AI Overviews) : réponses directes, données structurées, sources claires.',
          en: 'Answer Engine Optimization means structuring your content so answer engines (ChatGPT, Perplexity, Google AI Overviews) reuse it: direct answers, structured data, clear sources.'
        }
      }
    ],
    relatedProjects: [],
    relatedServices: ['automation-ai-agents', 'web-saas-development'],
    keywords: {
      fr: 'création contenu IA, rédaction SEO IA, marketing digital IA, posts LinkedIn automatisés, AEO',
      en: 'AI content creation, AI SEO writing, AI digital marketing, automated LinkedIn posts, AEO'
    }
  }
]

export function getServiceBySlug(slug: string, lang: keyof L): Service | undefined {
  return services.find(s => s.slug[lang] === slug)
}

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id)
}

/** Offers are listed by importance: the first one is the service's main entry price. */
/** Unit suffix for a "from" price (cards) */
export function unitSuffix(offer: ServiceOffer, lang: keyof L): string {
  if (offer.unit === 'month') return lang === 'fr' ? ' / mois' : ' / month'
  if (offer.unit === 'day') return lang === 'fr' ? ' / jour' : ' / day'
  return ''
}

export function startingPrice(service: Service): ServiceOffer {
  return service.offers[0]
}

export function formatPrice(value: number, lang: keyof L): string {
  return lang === 'fr'
    ? `${value.toLocaleString('fr-FR').replace(/ | /g, ' ')} €`
    : `€${value.toLocaleString('en-US')}`
}

export function formatOfferPrice(offer: ServiceOffer, lang: keyof L): string {
  const range = `${formatPrice(offer.priceMin, lang)} – ${formatPrice(offer.priceMax, lang)}`
  if (offer.unit === 'month') return lang === 'fr' ? `${range} / mois` : `${range} / month`
  if (offer.unit === 'day') return lang === 'fr' ? `${range} / jour` : `${range} / day`
  return range
}
