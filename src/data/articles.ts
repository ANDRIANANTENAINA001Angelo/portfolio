/**
 * Resources (articles). Written answer-first for AEO: `answer` is the 2–3 sentence reply
 * engines can quote, then sections, then a FAQ (FAQPage JSON-LD).
 * An article may exist in one language only; hreflang is emitted only for existing translations.
 */
type ArticleLang = 'fr' | 'en'

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface ArticleBody {
  slug: string
  title: string
  description: string
  /** Direct answer to the title's question (AEO) */
  answer: string
  sections: ArticleSection[]
  faq: { q: string; a: string }[]
}

export interface Article {
  id: string
  datePublished: string
  dateModified: string
  /** Service ids (see services.ts) linked from the article */
  relatedServices: string[]
  translations: Partial<Record<ArticleLang, ArticleBody>>
}

export const articles: Article[] = [
  {
    id: 'ai-subcontracting-madagascar',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    relatedServices: ['ai-agents-rag-mcp', 'automation-ai-agents'],
    translations: {
      fr: {
        slug: 'sous-traiter-developpement-ia-freelance-madagascar',
        title: 'Sous-traiter le développement IA à un freelance à Madagascar',
        description:
          'Sous-traiter un agent IA, un assistant RAG ou une intégration MCP à un freelance basé à Madagascar : fuseau horaire, langue, déroulé, NDA, marque blanche et coûts indicatifs.',
        answer:
          'Sous-traiter le développement IA à un freelance à Madagascar fonctionne comme avec un prestataire en Europe : un cadrage écrit, un NDA si besoin, un travail directement dans vos outils (Git, Jira ou Linear, Slack) et des livraisons régulières. Le fuseau UTC+3 laisse 1 à 2 heures d’écart avec Paris. Mes tarifs vont de 250 à 400 € par jour en renfort, ou au forfait selon le projet.',
        sections: [
          {
            heading: 'Pourquoi les agences sous-traitent les projets IA',
            paragraphs: [
              'Beaucoup d’agences web et de studios reçoivent des demandes d’agents IA, de chatbots sur documents ou d’intégrations avec des modèles comme GPT ou Claude, sans avoir encore cette compétence en interne. Recruter prend des mois ; refuser le projet laisse le client partir chez un concurrent.',
              'La sous-traitance permet de dire oui tout de suite : l’agence garde la relation client et le pilotage, un développeur spécialisé construit la partie IA. C’est ce que je propose avec la [sous-traitance IA pour agences](service:ai-agents-rag-mcp#agences).'
            ]
          },
          {
            heading: 'Fuseau horaire et langue',
            paragraphs: [
              'Je suis basé à Antananarivo, en UTC+3, sans changement d’heure. Avec la France, l’écart est de 2 heures en hiver et de 1 heure en été : les réunions se calent sur vos horaires de bureau, sans contrainte particulière.',
              'Je travaille en français et en anglais, à l’écrit comme à l’oral. Les échanges avec vos équipes, la documentation et les messages de commit peuvent être dans l’une ou l’autre langue.'
            ]
          },
          {
            heading: 'Comment se déroule une mission en sous-traitance',
            paragraphs: ['Le déroulé est simple et se cale sur vos habitudes :'],
            list: [
              'Un appel gratuit de 30 minutes pour comprendre le besoin de votre client et le rôle attendu.',
              'Un cadrage écrit : périmètre, livrables, délai, prix (au forfait ou à la journée).',
              'Un accès à vos outils : dépôt Git, tickets Jira ou Linear, canal Slack. Je travaille dans votre organisation, pas à côté.',
              'Des livraisons régulières avec une démo, puis la mise en production et une documentation remise à votre nom.'
            ]
          },
          {
            heading: 'NDA, marque blanche et propriété du code',
            paragraphs: [
              'Je signe un accord de confidentialité avant de recevoir les informations de votre client. En marque blanche, les livrables (code, documentation, présentations) sont à votre nom : votre client n’a pas besoin de savoir qu’un sous-traitant est intervenu.',
              'Le code est livré dans votre dépôt et vous appartient. Les abonnements (hébergement, API des modèles IA) restent au nom de votre client ou de votre agence.'
            ]
          },
          {
            heading: 'Combien ça coûte ?',
            paragraphs: [
              'Ce sont les fourchettes publiées sur mon site, hors taxes. En renfort d’équipe : 250 à 400 € par jour. Au forfait : 1 000 à 2 500 € pour un prototype d’agent IA, 2 000 à 5 000 € pour un [assistant RAG sur documents](article:rag-assistant-cost), 4 000 à 10 000 € pour un agent avec outils MCP en production. Le prix final est fixé par écrit après le premier échange.',
              'Pour un exemple concret de ce qui peut être livré, l’[assistant SAV IA pour e-commerce](project:assistant-sav-ia-ecommerce) a été réalisé en 24 heures lors d’un test technique : RAG sur les politiques, deux serveurs MCP et une évaluation automatique (13 réponses correctes sur 14).'
            ]
          }
        ],
        faq: [
          {
            q: 'Peut-on travailler en marque blanche ?',
            a: 'Oui. Les livrables sont à votre nom, je ne contacte pas votre client sans votre accord et je signe un NDA si besoin.'
          },
          {
            q: 'Faut-il un contrat particulier pour sous-traiter à Madagascar ?',
            a: 'Un devis signé ou un contrat de prestation classique suffit, avec un NDA si le projet est confidentiel. Mes prix sont exprimés en euros, hors taxes.'
          },
          {
            q: 'Quels projets IA peut-on sous-traiter ?',
            a: 'Agents IA, assistants RAG sur documents, intégrations MCP, automatisations n8n avec étapes IA, et le back-end ou le front-end qui les entoure (FastAPI, Laravel, Vue.js).'
          }
        ]
      },
      en: {
        slug: 'outsourcing-ai-development-freelancer-madagascar',
        title: 'Outsourcing AI development to a freelancer in Madagascar',
        description:
          'Outsourcing an AI agent, a RAG assistant or an MCP integration to a freelancer based in Madagascar: time zone, language, process, NDA, white label and indicative costs.',
        answer:
          'Outsourcing AI development to a freelancer in Madagascar works like hiring a contractor in Europe: written scoping, an NDA if needed, work done directly in your tools (Git, Jira or Linear, Slack) and regular deliveries. The UTC+3 time zone is 1 to 2 hours ahead of Paris and 2 to 3 hours ahead of London. My rates range from €250 to €400 per day as extra capacity, or a fixed price per project.',
        sections: [
          {
            heading: 'Why agencies outsource AI projects',
            paragraphs: [
              'Many web agencies and studios get requests for AI agents, document chatbots or integrations with models such as GPT or Claude before they have that skill in-house. Hiring takes months; turning the project down sends the client to a competitor.',
              'Subcontracting lets them say yes right away: the agency keeps the client relationship and project management, a specialised developer builds the AI part. That is what I offer with [AI subcontracting for agencies](service:ai-agents-rag-mcp#agences).'
            ]
          },
          {
            heading: 'Time zone and language',
            paragraphs: [
              'I am based in Antananarivo, UTC+3, with no daylight saving time. That is 2 hours ahead of Paris in winter and 1 hour in summer: meetings fit within European office hours without any particular constraint.',
              'I work in English and French, written and spoken. Communication with your team, documentation and commit messages can be in either language.'
            ]
          },
          {
            heading: 'How a subcontracting engagement runs',
            paragraphs: ['The process is simple and adapts to the way you work:'],
            list: [
              'A free 30-minute call to understand your client’s need and the role you expect from me.',
              'Written scoping: scope, deliverables, timeline, price (fixed or daily rate).',
              'Access to your tools: Git repository, Jira or Linear tickets, Slack channel. I work inside your organisation, not alongside it.',
              'Regular deliveries with a demo, then production release and documentation handed over under your name.'
            ]
          },
          {
            heading: 'NDA, white label and code ownership',
            paragraphs: [
              'I sign a non-disclosure agreement before receiving any information about your client. When working white label, deliverables (code, documentation, presentations) carry your name: your client does not need to know a subcontractor was involved.',
              'The code is delivered to your repository and belongs to you. Subscriptions (hosting, AI model APIs) stay in your client’s or your agency’s name.'
            ]
          },
          {
            heading: 'How much does it cost?',
            paragraphs: [
              'These are the ranges published on my site, excluding tax. As extra team capacity: €250 to €400 per day. Fixed price: €1,000 to €2,500 for an AI agent prototype, €2,000 to €5,000 for a [RAG assistant on documents](article:rag-assistant-cost), €4,000 to €10,000 for an agent with MCP tools in production. The final price is agreed in writing after the first call.',
              'For a concrete example of what can be delivered, the [AI customer support assistant for e-commerce](project:assistant-sav-ia-ecommerce) was built in 24 hours for a technical test: RAG over company policies, two MCP servers and automated evaluation (13 correct answers out of 14).'
            ]
          }
        ],
        faq: [
          {
            q: 'Can you work white label?',
            a: 'Yes. Deliverables carry your name, I do not contact your client without your agreement and I sign an NDA if needed.'
          },
          {
            q: 'Do I need a specific contract to outsource to Madagascar?',
            a: 'A signed quote or a standard services agreement is enough, with an NDA if the project is confidential. My prices are in euros, excluding tax.'
          },
          {
            q: 'Which AI projects can be outsourced?',
            a: 'AI agents, RAG assistants over documents, MCP integrations, n8n automations with AI steps, and the back end or front end around them (FastAPI, Laravel, Vue.js).'
          }
        ]
      }
    }
  },
  {
    id: 'rag-assistant-cost',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    relatedServices: ['ai-agents-rag-mcp'],
    translations: {
      fr: {
        slug: 'cout-assistant-ia-rag-entreprise',
        title: 'Combien coûte un assistant IA RAG pour une entreprise ?',
        description:
          'Prix d’un assistant IA RAG (chatbot sur vos documents) : fourchettes par type de projet, facteurs de coût, coûts récurrents et exemple d’un assistant SAV e-commerce évalué.',
        answer:
          'Un assistant IA RAG, qui répond à partir des documents de votre entreprise, coûte en général entre 2 000 et 5 000 € hors taxes, pour 2 à 4 semaines de travail. Un prototype pour valider l’idée se situe entre 1 000 et 2 500 €, et un agent qui agit aussi dans vos systèmes via MCP entre 4 000 et 10 000 €. S’y ajoutent l’hébergement et les appels au modèle IA, facturés à l’usage.',
        sections: [
          {
            heading: 'Ce qu’est un assistant RAG',
            paragraphs: [
              'RAG signifie Retrieval-Augmented Generation : avant de répondre, l’assistant recherche les passages pertinents dans vos documents (politiques, procédures, fiches produits, contrats), puis demande au modèle IA de rédiger une réponse à partir de ces passages uniquement. Il peut citer ses sources, et il sait dire qu’il ne sait pas quand l’information n’existe pas.',
              'C’est la brique de base de la plupart des assistants internes et des chatbots de support qui doivent rester fiables.'
            ]
          },
          {
            heading: 'Les fourchettes de prix',
            paragraphs: ['Ce sont les fourchettes que je pratique pour le [développement d’agents IA et d’assistants RAG](service:ai-agents-rag-mcp), hors taxes :'],
            list: [
              'Prototype ou preuve de concept (un cas d’usage, quelques documents, démo fonctionnelle) : 1 000 à 2 500 €, en 1 à 2 semaines.',
              'Assistant RAG sur vos documents (ingestion, recherche, réponses sourcées, interface, évaluation) : 2 000 à 5 000 €, en 2 à 4 semaines.',
              'Agent avec outils MCP en production (lecture de commandes, création de tickets, calculs, contrôles d’accès) : 4 000 à 10 000 €, en 4 à 8 semaines.'
            ]
          },
          {
            heading: 'Ce qui fait varier le prix',
            paragraphs: ['Deux assistants qui se ressemblent en démo peuvent demander des efforts très différents :'],
            list: [
              'Le volume et l’état des documents : des PDF propres s’indexent vite ; des scans, des tableaux ou des sources dispersées demandent un travail de préparation.',
              'Le besoin de données personnelles : répondre « où en est ma commande ? » suppose une connexion à vos systèmes, avec contrôle de qui voit quoi.',
              'Le niveau d’exigence sur la fiabilité : jeu de questions de test, évaluation automatique, garde-fous contre l’injection de prompt.',
              'L’intégration : widget sur votre site, outil interne, Slack, ou API pour votre propre application.',
              'L’hébergement : modèle via API (OpenAI, Anthropic) ou contraintes particulières sur la localisation des données.'
            ]
          },
          {
            heading: 'Les coûts récurrents',
            paragraphs: [
              'Une fois l’assistant livré, il reste l’hébergement (un petit serveur suffit souvent pour une base documentaire locale) et les appels au modèle IA, facturés à l’usage par le fournisseur. Je vous donne une estimation de ce coût mensuel avant de démarrer, à partir du volume de questions attendu. Les abonnements sont à votre nom.'
            ]
          },
          {
            heading: 'Exemple : un assistant SAV pour e-commerce',
            paragraphs: [
              'L’[assistant SAV IA pour e-commerce](project:assistant-sav-ia-ecommerce) que j’ai réalisé en 24 heures lors d’un test technique combine un RAG local sur les politiques de l’entreprise (Chroma, embeddings multilingues) et deux serveurs MCP pour lire les commandes et calculer les remboursements.',
              'Sur 14 cas d’évaluation, dont des tentatives d’injection et un document piégé, il donne 13 réponses correctes, route 14 questions sur 14 vers les bonnes sources, avec une latence moyenne de 5,2 secondes. C’est ce type d’évaluation chiffrée que j’inclus dans un projet RAG : vous savez ce que l’assistant fait bien, et où sont ses limites.'
            ]
          }
        ],
        faq: [
          {
            q: 'Un assistant RAG peut-il inventer des réponses ?',
            a: 'Le risque existe, c’est pourquoi l’assistant ne répond qu’à partir des passages retrouvés, cite ses sources, refuse quand la similarité est trop faible, et laisse les calculs au code plutôt qu’au modèle.'
          },
          {
            q: 'Peut-on commencer par un prototype ?',
            a: 'Oui : un prototype à 1 000 – 2 500 € permet de tester l’idée sur vos vrais documents avant d’investir dans une version complète.'
          },
          {
            q: 'Les agences peuvent-elles sous-traiter un assistant RAG ?',
            a: 'Oui, en renfort ou en marque blanche, sous NDA. Voir [comment sous-traiter le développement IA à Madagascar](article:ai-subcontracting-madagascar).'
          }
        ]
      },
      en: {
        slug: 'rag-ai-assistant-cost-for-business',
        title: 'How much does a RAG AI assistant cost for a business?',
        description:
          'Cost of a RAG AI assistant (a chatbot over your documents): price ranges by project type, cost drivers, recurring costs and an example of an evaluated e-commerce support assistant.',
        answer:
          'A RAG AI assistant, which answers from your company’s documents, usually costs between €2,000 and €5,000 excluding tax, for 2 to 4 weeks of work. A prototype to validate the idea costs €1,000 to €2,500, and an agent that also acts in your systems through MCP €4,000 to €10,000. Hosting and AI model calls come on top, billed by usage.',
        sections: [
          {
            heading: 'What a RAG assistant is',
            paragraphs: [
              'RAG stands for Retrieval-Augmented Generation: before answering, the assistant searches your documents (policies, procedures, product sheets, contracts) for relevant passages, then asks the AI model to write an answer from those passages only. It can cite its sources and say it does not know when the information is not there.',
              'It is the building block of most internal assistants and support chatbots that need to stay reliable.'
            ]
          },
          {
            heading: 'Price ranges',
            paragraphs: ['These are my ranges for [AI agent and RAG assistant development](service:ai-agents-rag-mcp), excluding tax:'],
            list: [
              'Prototype or proof of concept (one use case, a few documents, working demo): €1,000 to €2,500, in 1 to 2 weeks.',
              'RAG assistant on your documents (ingestion, retrieval, sourced answers, interface, evaluation): €2,000 to €5,000, in 2 to 4 weeks.',
              'Agent with MCP tools in production (reading orders, creating tickets, calculations, access control): €4,000 to €10,000, in 4 to 8 weeks.'
            ]
          },
          {
            heading: 'What drives the price',
            paragraphs: ['Two assistants that look alike in a demo can require very different effort:'],
            list: [
              'The volume and state of the documents: clean PDFs index quickly; scans, tables or scattered sources need preparation.',
              'Personal data: answering “where is my order?” requires a connection to your systems, with control over who sees what.',
              'Reliability requirements: a test question set, automated evaluation, guardrails against prompt injection.',
              'Integration: a widget on your site, an internal tool, Slack, or an API for your own application.',
              'Hosting: a model through an API (OpenAI, Anthropic) or specific constraints on where data is stored.'
            ]
          },
          {
            heading: 'Recurring costs',
            paragraphs: [
              'Once the assistant is delivered, what remains is hosting (a small server is often enough for a local document index) and AI model calls, billed by usage by the provider. I give you an estimate of this monthly cost before we start, based on the expected volume of questions. Subscriptions are in your name.'
            ]
          },
          {
            heading: 'Example: an e-commerce support assistant',
            paragraphs: [
              'The [AI customer support assistant for e-commerce](project:assistant-sav-ia-ecommerce) I built in 24 hours for a technical test combines local RAG over company policies (Chroma, multilingual embeddings) with two MCP servers to read orders and compute refunds.',
              'On 14 evaluation cases, including injection attempts and a booby-trapped document, it gives 13 correct answers, routes 14 questions out of 14 to the right sources, with an average latency of 5.2 seconds. This kind of measured evaluation is part of every RAG project I deliver: you know what the assistant does well and where its limits are.'
            ]
          }
        ],
        faq: [
          {
            q: 'Can a RAG assistant make up answers?',
            a: 'The risk exists, which is why the assistant only answers from retrieved passages, cites its sources, declines when similarity is too low, and leaves calculations to code rather than to the model.'
          },
          {
            q: 'Can we start with a prototype?',
            a: 'Yes: a €1,000 – €2,500 prototype lets you test the idea on your real documents before investing in a full version.'
          },
          {
            q: 'Can agencies subcontract a RAG assistant?',
            a: 'Yes, as extra capacity or white label, under NDA. See [how to outsource AI development to Madagascar](article:ai-subcontracting-madagascar).'
          }
        ]
      }
    }
  },
  {
    id: 'mcp-explained',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    relatedServices: ['ai-agents-rag-mcp'],
    translations: {
      fr: {
        slug: 'mcp-model-context-protocol-explique',
        title: 'MCP (Model Context Protocol) expliqué simplement',
        description:
          'Le MCP (Model Context Protocol) expliqué simplement : à quoi il sert, comment fonctionnent clients et serveurs, pourquoi séparer les serveurs par niveau de privilège, avec un exemple réel.',
        answer:
          'Le MCP (Model Context Protocol) est un protocole ouvert, publié par Anthropic fin 2024, qui standardise la façon dont une application d’IA se connecte à des outils et à des données. Un serveur MCP expose des outils (lire une commande, calculer un remboursement) ; l’application IA, côté client, les découvre et les appelle. On écrit l’intégration une fois, et elle sert à tous les clients compatibles.',
        sections: [
          {
            heading: 'Le problème que MCP résout',
            paragraphs: [
              'Un modèle de langage seul ne connaît ni vos commandes, ni vos clients, ni votre stock. Pour qu’un agent IA soit utile, il doit appeler des outils : une base de données, une API interne, un service de calcul. Sans standard, chaque application réinvente ses connecteurs, avec son propre format.',
              'MCP fixe un format commun : un serveur décrit ses outils (nom, description, paramètres attendus), et n’importe quel client compatible peut les utiliser. C’est un peu l’équivalent d’une prise standard pour brancher des outils sur une IA.'
            ]
          },
          {
            heading: 'Comment ça marche',
            paragraphs: ['Trois éléments suffisent à comprendre l’essentiel :'],
            list: [
              'Le serveur MCP : un petit programme qui expose des outils (actions), des ressources (données à lire) et éventuellement des modèles de prompts.',
              'Le client MCP : l’application IA (un agent, un assistant de code, un chatbot) qui se connecte au serveur, liste ses outils et les appelle quand le modèle en a besoin.',
              'Le transport : en local, le client lance le serveur et dialogue avec lui par l’entrée et la sortie standard (stdio) ; à distance, ils communiquent en HTTP (Streamable HTTP).'
            ]
          },
          {
            heading: 'Pourquoi séparer les serveurs par niveau de privilège',
            paragraphs: [
              'Un agent IA peut être manipulé : une instruction cachée dans un document ou dans un message client (injection de prompt) peut tenter de lui faire appeler un outil qu’il ne devrait pas utiliser. La meilleure défense n’est pas de faire confiance au modèle, mais de limiter ce que chaque outil permet.',
              'Concrètement, on regroupe les outils par niveau de risque dans des serveurs distincts : un serveur qui lit des données clients ne devrait pas aussi pouvoir déclencher des paiements, et un serveur de calcul n’a pas besoin d’accéder aux données personnelles. Si l’un est détourné, les dégâts restent contenus. Les écritures sensibles passent en plus par une confirmation humaine.'
            ]
          },
          {
            heading: 'Exemple : l’assistant SAV Varotra',
            paragraphs: [
              'Dans l’[assistant SAV IA pour e-commerce](project:assistant-sav-ia-ecommerce), j’ai séparé deux serveurs MCP. Le serveur « store » tourne en local (stdio) et lit la base de commandes en lecture seule, avec une seule écriture possible : la création d’une réclamation, après confirmation du client. Le serveur « services » tourne en HTTP et calcule les remboursements et les conversions de devises, sans aucun accès aux données clients.',
              'Entre l’agent et les serveurs, un dispatcher valide les arguments de chaque appel, impose l’identifiant du client connecté côté code (le modèle ne peut pas demander les commandes d’un autre client) et journalise tout. Les montants sont calculés par le code, jamais par le modèle.'
            ]
          },
          {
            heading: 'Quand utiliser MCP dans votre projet',
            paragraphs: [
              'MCP est utile dès qu’un agent doit agir dans vos systèmes, ou quand vous voulez réutiliser les mêmes outils dans plusieurs applications IA. Pour un assistant qui répond seulement à partir de documents, un [assistant RAG](article:rag-assistant-cost) peut suffire.',
              'Si vous avez un projet d’agent connecté à vos outils, c’est le cœur de mon service de [développement d’agents IA, RAG et MCP](service:ai-agents-rag-mcp), aussi disponible en sous-traitance pour les agences.'
            ]
          }
        ],
        faq: [
          {
            q: 'MCP est-il réservé à Claude ?',
            a: 'Non. Le protocole a été publié par Anthropic, mais il est ouvert : un agent construit avec l’API OpenAI peut appeler des serveurs MCP, comme dans l’assistant SAV Varotra.'
          },
          {
            q: 'MCP remplace-t-il une API ?',
            a: 'Non, il s’appuie souvent dessus. Le serveur MCP est une couche fine qui présente vos API ou votre base de données sous forme d’outils compréhensibles par un modèle IA.'
          },
          {
            q: 'Un serveur MCP est-il sécurisé par défaut ?',
            a: 'Non. La sécurité vient de la conception : outils au périmètre réduit, serveurs séparés par niveau de privilège, contrôles dans le code, confirmation humaine avant les écritures.'
          }
        ]
      },
      en: {
        slug: 'mcp-model-context-protocol-explained',
        title: 'MCP (Model Context Protocol) explained simply',
        description:
          'MCP (Model Context Protocol) explained simply: what it is for, how clients and servers work, why servers should be split by privilege level, with a real example.',
        answer:
          'MCP (Model Context Protocol) is an open protocol, published by Anthropic in late 2024, that standardises how an AI application connects to tools and data. An MCP server exposes tools (read an order, compute a refund); the AI application, on the client side, discovers and calls them. You write the integration once and it works with every compatible client.',
        sections: [
          {
            heading: 'The problem MCP solves',
            paragraphs: [
              'A language model on its own knows nothing about your orders, customers or stock. To be useful, an AI agent has to call tools: a database, an internal API, a calculation service. Without a standard, every application reinvents its connectors in its own format.',
              'MCP defines a common format: a server describes its tools (name, description, expected parameters), and any compatible client can use them. Think of it as a standard plug for connecting tools to an AI.'
            ]
          },
          {
            heading: 'How it works',
            paragraphs: ['Three elements cover the essentials:'],
            list: [
              'The MCP server: a small program exposing tools (actions), resources (data to read) and optionally prompt templates.',
              'The MCP client: the AI application (an agent, a coding assistant, a chatbot) that connects to the server, lists its tools and calls them when the model needs them.',
              'The transport: locally, the client starts the server and talks to it over standard input and output (stdio); remotely, they communicate over HTTP (Streamable HTTP).'
            ]
          },
          {
            heading: 'Why split servers by privilege level',
            paragraphs: [
              'An AI agent can be manipulated: an instruction hidden in a document or a customer message (prompt injection) may try to make it call a tool it should not use. The best defence is not to trust the model, but to limit what each tool allows.',
              'In practice, tools are grouped by risk level into separate servers: a server that reads customer data should not also be able to trigger payments, and a calculation server does not need access to personal data. If one is hijacked, the damage stays contained. Sensitive writes also require human confirmation.'
            ]
          },
          {
            heading: 'Example: the Varotra support assistant',
            paragraphs: [
              'In the [AI customer support assistant for e-commerce](project:assistant-sav-ia-ecommerce), I split two MCP servers. The “store” server runs locally (stdio) and reads the order database read-only, with a single possible write: creating a claim, after the customer confirms. The “services” server runs over HTTP and computes refunds and currency conversions, with no access to customer data.',
              'Between the agent and the servers, a dispatcher validates the arguments of every call, enforces the logged-in customer ID in code (the model cannot request another customer’s orders) and logs everything. Amounts are computed by code, never by the model.'
            ]
          },
          {
            heading: 'When to use MCP in your project',
            paragraphs: [
              'MCP is useful as soon as an agent has to act in your systems, or when you want to reuse the same tools across several AI applications. For an assistant that only answers from documents, a [RAG assistant](article:rag-assistant-cost) may be enough.',
              'If you have a project for an agent connected to your tools, it is the core of my [AI agent, RAG and MCP development](service:ai-agents-rag-mcp) service, also available as subcontracting for agencies.'
            ]
          }
        ],
        faq: [
          {
            q: 'Is MCP only for Claude?',
            a: 'No. The protocol was published by Anthropic, but it is open: an agent built with the OpenAI API can call MCP servers, as in the Varotra support assistant.'
          },
          {
            q: 'Does MCP replace an API?',
            a: 'No, it often sits on top of one. The MCP server is a thin layer presenting your APIs or database as tools an AI model can understand.'
          },
          {
            q: 'Is an MCP server secure by default?',
            a: 'No. Security comes from design: narrowly scoped tools, servers split by privilege level, checks in code, human confirmation before writes.'
          }
        ]
      }
    }
  },
  {
    id: 'n8n-automation-cost',
    datePublished: '2026-11-19',
    dateModified: '2026-12-12',
    relatedServices: ['automation-ai-agents'],
    translations: {
      fr: {
        slug: 'cout-automatisation-n8n-pme',
        title: 'Combien coûte une automatisation n8n pour une PME ?',
        description:
          'Prix d’une automatisation n8n en 2026 : fourchettes par type de projet, coûts mensuels à prévoir (hébergement, IA), calcul du retour sur investissement et déroulé d’un projet.',
        answer:
          'Une automatisation n8n pour une PME coûte en général entre 800 et 2 500 € à la mise en place, selon le nombre d’outils connectés et la complexité du processus. Un système avec agents IA se situe plutôt entre 1 500 et 4 000 €. Il faut ensuite prévoir quelques euros à quelques dizaines d’euros par mois pour l’hébergement et les appels aux modèles IA.',
        sections: [
          {
            heading: 'Les fourchettes de prix par type de projet',
            paragraphs: [
              'Ce sont les fourchettes que je pratique pour l’[automatisation n8n et les workflows IA](service:automation-ai-agents), hors taxes. Elles servent de repère : le prix final dépend du périmètre fixé lors du premier échange. Pour un agent sur mesure qui s’appuie sur vos documents, voir plutôt [le coût d’un assistant IA RAG](article:rag-assistant-cost).'
            ],
            list: [
              'Automatisation d’un processus simple (2 ou 3 outils, par exemple formulaire → CRM → email de confirmation) : autour de 800 €, livrée en 1 semaine environ.',
              'Processus métier complet (devis, facturation, relances, reporting, gestion des erreurs) : 1 500 à 2 500 €, en 2 à 3 semaines.',
              'Système avec agents IA (qualification de prospects, prise de rendez-vous, réponses clients, validation humaine) : 1 500 à 4 000 €, en 2 à 5 semaines.',
              'Maintenance et évolutions : 150 à 400 € par mois, optionnelle.'
            ]
          },
          {
            heading: 'Ce qui fait varier le prix',
            paragraphs: ['Deux automatisations qui se ressemblent sur le papier peuvent avoir des coûts très différents. Les facteurs principaux :'],
            list: [
              'Le nombre d’outils à connecter, et la qualité de leurs API : certaines sont simples, d’autres demandent des contournements.',
              'Le niveau de fiabilité attendu : reprise sur erreur, alertes, journalisation, traitement de gros volumes.',
              'La présence d’IA dans la boucle : rédaction des prompts, tests sur de vrais cas, garde-fous et validation humaine.',
              'Les données sensibles : données personnelles (RGPD), droits d’accès, hébergement des données.',
              'La documentation et la formation de votre équipe pour qu’elle reste autonome.'
            ]
          },
          {
            heading: 'Les coûts mensuels à prévoir',
            paragraphs: [
              'Une fois l’automatisation livrée, les coûts récurrents restent généralement modestes pour une PME :'
            ],
            list: [
              'Hébergement de n8n : la version auto-hébergée tourne sur un petit serveur (VPS) qui coûte en général 5 à 20 € par mois ; n8n Cloud est un abonnement mensuel qui dépend du volume d’exécutions.',
              'Modèles IA (si l’automatisation en utilise) : facturés à l’usage, souvent quelques centimes par traitement, soit quelques euros à quelques dizaines d’euros par mois.',
              'Vos outils existants (CRM, emailing, agenda) : inchangés, l’automatisation les relie sans les remplacer.'
            ]
          },
          {
            heading: 'Calculer le retour sur investissement',
            paragraphs: [
              'La bonne question n’est pas « combien ça coûte ? », mais « en combien de temps c’est rentabilisé ? ». Exemple : une tâche manuelle qui prend 5 heures par semaine, valorisée à 20 € de l’heure, représente environ 430 € par mois. Une automatisation à 1 500 € est alors rentabilisée en 4 mois environ, sans compter les prospects qui ne sont plus oubliés.',
              'Avant de démarrer, je chiffre ce calcul avec vous lors de l’appel découverte. Si le gain ne justifie pas l’investissement, je vous le dis.'
            ]
          },
          {
            heading: 'Comment se déroule un projet',
            paragraphs: [
              'Un appel gratuit de 30 minutes pour comprendre le processus, un devis écrit avec périmètre et délai, puis une démo chaque semaine jusqu’à la mise en production. À la fin, les accès et la documentation sont remis à votre nom.'
            ]
          }
        ],
        faq: [
          {
            q: 'n8n est-il gratuit ?',
            a: 'La version auto-hébergée de n8n (Community) est gratuite pour un usage interne : vous ne payez que le serveur. n8n Cloud, hébergé par l’éditeur, est payant au mois.'
          },
          {
            q: 'Peut-on commencer par une petite automatisation ?',
            a: 'Oui, c’est même recommandé : on automatise d’abord le processus qui fait perdre le plus de temps ou de clients, on mesure le gain, puis on étend.'
          },
          {
            q: 'Combien de temps faut-il pour mettre en place une automatisation n8n ?',
            a: 'Entre 1 et 3 semaines pour la plupart des processus, et 2 à 5 semaines lorsqu’elle inclut des agents IA.'
          }
        ]
      },
      en: {
        slug: 'n8n-automation-cost-for-smes',
        title: 'How much does an n8n automation cost for an SME?',
        description:
          'n8n automation pricing in 2026: ranges by project type, monthly costs to plan for (hosting, AI), return on investment and how a project runs.',
        answer:
          'An n8n automation for an SME usually costs between €800 and €2,500 to set up, depending on how many tools are connected and how complex the process is. A system with AI agents is more in the €1,500 to €4,000 range. After that, expect a few euros to a few dozen euros per month for hosting and AI model calls.',
        sections: [
          {
            heading: 'Price ranges by project type',
            paragraphs: [
              'These are the ranges I charge for [n8n automation and AI workflows](service:automation-ai-agents), excluding taxes. They are a benchmark: the final price depends on the scope agreed during the first call. For a custom agent grounded in your documents, see [the cost of a RAG AI assistant](article:rag-assistant-cost) instead.'
            ],
            list: [
              'Simple process automation (2 or 3 tools, e.g. form → CRM → confirmation email): around €800, delivered in about 1 week.',
              'Complete business process (quotes, invoicing, follow-ups, reporting, error handling): €1,500 to €2,500, in 2 to 3 weeks.',
              'System with AI agents (lead qualification, meeting booking, customer replies, human approval): €1,500 to €4,000, in 2 to 5 weeks.',
              'Maintenance and improvements: €150 to €400 per month, optional.'
            ]
          },
          {
            heading: 'What drives the price',
            paragraphs: ['Two automations that look alike on paper can cost very different amounts. The main factors:'],
            list: [
              'How many tools need connecting, and how good their APIs are: some are simple, others need workarounds.',
              'The reliability you need: error recovery, alerts, logging, high volumes.',
              'Whether AI is in the loop: prompt writing, testing on real cases, guardrails and human approval.',
              'Sensitive data: personal data (GDPR), access rights, where data is hosted.',
              'Documentation and training so your team stays autonomous.'
            ]
          },
          {
            heading: 'Monthly costs to plan for',
            paragraphs: ['Once the automation is delivered, recurring costs are usually modest for an SME:'],
            list: [
              'n8n hosting: the self-hosted version runs on a small server (VPS) that typically costs €5 to €20 per month; n8n Cloud is a monthly subscription based on execution volume.',
              'AI models (if used): billed per use, often a few cents per task, so a few euros to a few dozen euros per month.',
              'Your existing tools (CRM, email, calendar): unchanged, the automation connects them without replacing them.'
            ]
          },
          {
            heading: 'Working out the return on investment',
            paragraphs: [
              'The right question is not "how much does it cost?" but "how fast does it pay for itself?". Example: a manual task taking 5 hours a week, valued at €20 an hour, is worth about €430 a month. A €1,500 automation then pays for itself in about 4 months, not counting the leads that no longer slip through.',
              'Before we start, I run this calculation with you during the discovery call. If the gain does not justify the investment, I will tell you.'
            ]
          },
          {
            heading: 'How a project runs',
            paragraphs: [
              'A free 30-minute call to understand the process, a written quote with scope and timeline, then a demo every week until go-live. At the end, access and documentation are handed over in your name.'
            ]
          }
        ],
        faq: [
          {
            q: 'Is n8n free?',
            a: 'The self-hosted version of n8n (Community) is free for internal use: you only pay for the server. n8n Cloud, hosted by the vendor, is a paid monthly plan.'
          },
          {
            q: 'Can we start with a small automation?',
            a: 'Yes, and it is recommended: automate first the process that costs you the most time or customers, measure the gain, then expand.'
          },
          {
            q: 'How long does it take to set up an n8n automation?',
            a: 'Between 1 and 3 weeks for most processes, and 2 to 5 weeks when AI agents are involved.'
          }
        ]
      }
    }
  }
]

export function getArticleBySlug(slug: string, lang: ArticleLang): Article | undefined {
  return articles.find(a => a.translations[lang]?.slug === slug)
}
