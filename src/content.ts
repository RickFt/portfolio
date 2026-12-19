import { cubesCourse, fluxCourse, oddSquaresCourse, squaresCourse } from "./courses"
import type { Lang } from "./i18n"

export type Bi = { fr: string; en: string }

export type MotifName = "sea" | "index" | "voice"

export type Project = {
  slug: string
  index: string
  name: Bi
  motif: MotifName
  url?: string
  kicker: Bi
  summary: Bi
  signal: Bi
  role: Bi
  period: Bi
  urlLabel: Bi
  privacy: Bi
  lede: Bi
  blocks?: WorkBlock[]
  did: { fr: string[]; en: string[] }
  context: Bi
}

export type Mission = {
  id: string
  org: string
  title: Bi
  meta: Bi
  lede: Bi
  points: { fr: string[]; en: string[] }
  aside?: { title: Bi; text: Bi }
  note?: Bi
}

export type WorkBlock = { heading: Bi; body: Bi }

export type CourseBit =
  | { t: "p"; fr: string; en: string }
  | { t: "math"; fr: string; en: string }
  | { t: "fig"; id: "pair" | "pants" | "star" | "bridges" | "letter" }

export type CourseSection = { heading: Bi; bits: CourseBit[] }

export type WorkLink = { href: string; label: Bi }

export type Work = {
  slug: string
  index: string
  formula: string
  kicker: Bi
  title: Bi
  status: Bi
  summary: Bi
  lede: Bi
  blocks?: WorkBlock[]
  stats?: { value: string; label: Bi }[]
  proof?: { label: Bi; math: string }[]
  links?: WorkLink[]
  note?: Bi
  close?: Bi
  course?: CourseSection[]
}

export const profile = {
  name: "Ricky Fingoue Tanko",
  email: "fingoue.rickywil@hotmail.com",
  linkedin: "https://www.linkedin.com/in/ricky-fingoue-tanko-b437a61b6/",
  location: "Rouen",
  cv: "/cv/CV_Ricky_Fingoue_Tanko.pdf",
  role: {
    fr: "Ingénieur produit, IA & logiciel",
    en: "Product, AI & software engineer",
  } satisfies Bi,
}

export const ui: Record<
  Lang,
  {
    skip: string
    menu: string
    close: string
    navLabel: string
    langLabel: string
    newTab: string
    title: string
    description: string
    nav: { href: string; label: string }[]
    heroKicker: string
    heroTitle: string
    heroDeck: string
    stack: string
    facts: string[]
    plateKicker: string
    plateCaption: string
    plateLink: string
    productsKicker: string
    productsTitle: string
    worksKicker: string
    worksTitle: string
    worksIntro: string
    missionsKicker: string
    missionsTitle: string
    pathKicker: string
    pathTitle: string
    pathIntro: string
    personalKicker: string
    personalTitle: string
    personalBody: string
    earlierTitle: string
    earlier: string[]
    contactKicker: string
    contactTitle: string
    contactBody: string
    cvLabel: string
    footer: string
    backProjects: string
    backWorks: string
    didTitle: string
    notFoundTitle: string
    notFound: string
    backHome: string
    legalLink: string
    legalTitle: string
  }
> = {
  fr: {
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    navLabel: "Sections",
    langLabel: "Langue",
    newTab: "nouvel onglet",
    title: "Ricky Fingoue Tanko · Ingénieur produit, IA & logiciel",
    description:
      "Ricky Fingoue Tanko, ingénieur produit, IA et logiciel à Rouen. CTO de Glauco AI, fondateur d’Altozia, collaborateur MIT Critical Data, Projet X, trois ans en finance de marché chez BNP Paribas CIB.",
    nav: [
      { href: "/#projets", label: "Produits" },
      { href: "/#travaux", label: "Travaux" },
      { href: "/#missions", label: "Missions" },
      { href: "/#parcours", label: "Parcours" },
      { href: "/#contact", label: "Contact" },
    ],
    heroKicker: "Ingénieur produit, IA & logiciel · Rouen · remote",
    heroTitle: "Je construis des produits, et j'aime explorer comment les choses fonctionnent.",
    heroDeck:
      "Diplômé de l’ESIGELEC. Co-fondateur et CTO de Glauco AI. Fondateur d’Altozia. Collaborateur MIT Critical Data. Trois ans en finance de marché chez BNP Paribas CIB. Projet X est un moteur open source. Sur mon temps libre, je travaille le topological deep learning : le temps comme flux, l’espace comme coupe.",
    stack: "Produit · IA appliquée · MLOps · DevOps · Python · SQL · Java / Spring · React",
    facts: [
      "ESIGELEC, diplôme d’ingénieur",
      "Médecine, Université de Rouen, 2e année",
      "MIT Critical Data, collaborateur",
    ],
    plateKicker: "En cours",
    plateCaption: "n orifices, P ponts internes. La circulation avant la métrique.",
    plateLink: "Lire la loi",
    productsKicker: "01 · Produits",
    productsTitle: "Deux produits en ligne, et un moteur publié.",
    worksKicker: "02 · Travaux",
    worksTitle: "Cours d’intro à la topologie, Macro-Type, et les calculs.",
    worksIntro:
      "Un cours d’introduction à la topologie, écrit en entier. Les sommes sont nommées, puis calculées ligne à ligne. Macro-Type : methods preprint public (Zenodo + HAL) et spine reproductible sur GitHub — droits agrégés certifiés via un routeur à commutation.",
    missionsKicker: "03 · Missions",
    missionsTitle: "MIT Critical Data, prêt-emprunt, avant-vente, banc de tests.",
    pathKicker: "04 · Parcours",
    pathTitle: "Prototyper vite, puis construire plus lourd.",
    pathIntro:
      "Avant Glauco, Altozia et Projet X, j’ai sorti des prototypes entiers avec Lovable. Une idée, une interface, un parcours, assez vite pour voir si le produit tenait.",
    personalKicker: "Outil personnel",
    personalTitle: "Maths Goat",
    personalBody:
      "Outil pour ma préparation aux oraux de maths. Le programme se suit semaine par semaine, les sessions se notent, et un cahier d’erreurs revient deux semaines plus tard. L’interface est faite pour le stylet.",
    earlierTitle: "Plus tôt",
    earlier: [
      "À l’ESIGELEC, sur le projet spatial Perseus avec le CNES, j’ai travaillé sur une puce embarquée qui régule les valves d’une fusée. Le projet a été présenté devant Ariane Group.",
      "Entre 2020 et 2022, j’ai géré seul une activité de revente de matériel électronique reconditionné : stocks, prix, relation client.",
    ],
    contactKicker: "Contact",
    contactTitle: "Écrire, ou ouvrir ce qui est déjà en ligne.",
    contactBody: "Ouvert pour discuter et échanger sur produit, IA appliquée et engineering.",
    cvLabel: "CV (PDF)",
    footer:
      "Altozia et Glauco AI sont des actifs : leur code reste privé. Projet X est open source. Macro-Type est public (Zenodo + GitHub ; HAL en cours). Les carnets de topologie restent de mon côté. MIT Critical Data est une affiliation de recherche. PING27 appartient à Legrand. Le prêt-emprunt reste dans le cadre de BNP Paribas.",
    backProjects: "Retour aux produits",
    backWorks: "Retour aux travaux",
    didTitle: "Ce que j’ai fait",
    notFoundTitle: "Page introuvable",
    notFound: "Cette page n’existe pas.",
    backHome: "Retour au portfolio",
    legalLink: "Mentions légales",
    legalTitle: "Mentions légales",
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    navLabel: "Sections",
    langLabel: "Language",
    newTab: "new tab",
    title: "Ricky Fingoue Tanko · Product, AI & software engineer",
    description:
      "Ricky Fingoue Tanko, product, AI and software engineer in Rouen. CTO of Glauco AI, founder of Altozia, MIT Critical Data collaborator, Project X, three years in markets at BNP Paribas CIB.",
    nav: [
      { href: "/#projets", label: "Products" },
      { href: "/#travaux", label: "Research" },
      { href: "/#missions", label: "Missions" },
      { href: "/#parcours", label: "Path" },
      { href: "/#contact", label: "Contact" },
    ],
    heroKicker: "Product, AI & software engineer · Rouen · remote",
    heroTitle: "I build products, and I like to explore how things work.",
    heroDeck:
      "ESIGELEC Master's in engineering. Co-founder and CTO of Glauco AI. Founder of Altozia. MIT Critical Data collaborator. Three years in markets at BNP Paribas CIB. Project X is an open-source engine. In my own time I work on topological deep learning: time as a flux, space as a cut.",
    stack: "Product · Applied AI · MLOps · DevOps · Python · SQL · Java / Spring · React",
    facts: [
      "ESIGELEC, Master's degree in engineering",
      "Medicine, University of Rouen, year two",
      "MIT Critical Data, collaborator",
    ],
    plateKicker: "In progress",
    plateCaption: "n orifices, P internal bridges. Circulation before any metric.",
    plateLink: "Read the law",
    productsKicker: "01 · Products",
    productsTitle: "Two live products, and one published engine.",
    worksKicker: "02 · Research",
    worksTitle: "Intro topology course, Macro-Type, and the calculations.",
    worksIntro:
      "An introductory topology course, written out in full. The sums are named, then calculated line by line. Macro-Type: public methods preprint (Zenodo + HAL) and reproducible spine on GitHub — certified aggregate rights via a commutation router.",
    missionsKicker: "03 · Missions",
    missionsTitle: "MIT Critical Data, securities lending, presales, a test bench.",
    pathKicker: "04 · Path",
    pathTitle: "Prototype fast, then build something heavier.",
    pathIntro:
      "Before Glauco, Altozia and Project X, I shipped whole prototypes with Lovable. An idea, an interface, a path, fast enough to see whether the product held.",
    personalKicker: "Personal tool",
    personalTitle: "Maths Goat",
    personalBody:
      "A tool for my own maths oral exams. The plan runs week by week, sessions are scored, and an error notebook comes back two weeks later. The interface is meant for a stylus.",
    earlierTitle: "Earlier",
    earlier: [
      "At ESIGELEC, on the Perseus space project with CNES, I worked on an onboard chip that regulates a rocket’s valves. The project was presented to Ariane Group.",
      "From 2020 to 2022 I ran a one-person business reselling refurbished electronics: stock, pricing, customers.",
    ],
    contactKicker: "Contact",
    contactTitle: "Write, or open what is already live.",
    contactBody: "Open to discuss and exchange on product, applied AI, and engineering.",
    cvLabel: "Resume (PDF)",
    footer:
      "Altozia and Glauco AI are company assets: their code stays private. Project X is open source. Macro-Type is public (Zenodo + GitHub; HAL pending). The topology notebooks stay with me. MIT Critical Data is a research affiliation. PING27 belongs to Legrand. Securities lending stays inside BNP Paribas.",
    backProjects: "Back to products",
    backWorks: "Back to research",
    didTitle: "What I did",
    notFoundTitle: "Page not found",
    notFound: "This page does not exist.",
    backHome: "Back to the portfolio",
    legalLink: "Legal notice",
    legalTitle: "Legal notice",
  },
}

export const legal: Record<
  Lang,
  {
    kicker: string
    intro: string
    sections: { heading: string; body: string }[]
  }
> = {
  fr: {
    kicker: "Informations légales",
    intro:
      "Portfolio personnel de présentation. Site informatif, sans boutique ni espace compte.",
    sections: [
      {
        heading: "Éditeur du site",
        body:
          "Ricky Fingoue Tanko\nIngénieur produit, IA & logiciel\nRouen, France\nEmail : fingoue.rickywil@hotmail.com",
      },
      {
        heading: "Directeur de la publication",
        body: "Ricky Fingoue Tanko",
      },
      {
        heading: "Hébergement",
        body:
          "Vercel Inc.\n440 Terry Avenue North\nSeattle, WA 98109\nÉtats-Unis\nhttps://vercel.com",
      },
      {
        heading: "Objet du site",
        body:
          "Ce site présente le parcours, les produits et les travaux de Ricky Fingoue Tanko. Il ne constitue pas une offre commerciale en ligne et ne permet pas de créer un compte utilisateur.",
      },
      {
        heading: "Propriété intellectuelle",
        body:
          "Sauf mention contraire, les textes et éléments de ce portfolio sont la propriété de Ricky Fingoue Tanko. Les marques, logos et projets cités (notamment Altozia, Glauco AI, Projet X, Macro-Type, ainsi que les organisations mentionnées) restent la propriété de leurs titulaires respectifs.",
      },
      {
        heading: "Données personnelles",
        body:
          "Ce site ne crée pas de compte et n’a pas pour objet de constituer un fichier client. Si vous écrivez via l’adresse email indiquée, les données échangées sont traitées uniquement pour répondre à votre message. Aucun cookie publicitaire n’est déposé à des fins de ciblage commercial. L’hébergeur peut collecter des journaux techniques nécessaires au fonctionnement et à la sécurité du service.",
      },
      {
        heading: "Responsabilité",
        body:
          "Les informations sont fournies à titre indicatif. Les liens externes (GitHub, Zenodo, HAL, sites produits, etc.) relèvent de la responsabilité de leurs éditeurs. Ricky Fingoue Tanko ne saurait être tenu responsable d’un usage détourné du contenu présenté ici.",
      },
      {
        heading: "Contact",
        body: "Pour toute question relative à ce site : fingoue.rickywil@hotmail.com",
      },
    ],
  },
  en: {
    kicker: "Legal information",
    intro:
      "Personal portfolio site. Informational only — no shop and no user accounts.",
    sections: [
      {
        heading: "Site publisher",
        body:
          "Ricky Fingoue Tanko\nProduct, AI & software engineer\nRouen, France\nEmail: fingoue.rickywil@hotmail.com",
      },
      {
        heading: "Publication director",
        body: "Ricky Fingoue Tanko",
      },
      {
        heading: "Hosting",
        body:
          "Vercel Inc.\n440 Terry Avenue North\nSeattle, WA 98109\nUnited States\nhttps://vercel.com",
      },
      {
        heading: "Purpose of the site",
        body:
          "This site presents Ricky Fingoue Tanko’s path, products and research. It is not an online store and does not offer user accounts.",
      },
      {
        heading: "Intellectual property",
        body:
          "Unless otherwise stated, the texts and materials on this portfolio belong to Ricky Fingoue Tanko. Cited brands, logos and projects (including Altozia, Glauco AI, Project X, Macro-Type, and named organizations) remain the property of their respective owners.",
      },
      {
        heading: "Personal data",
        body:
          "This site does not create accounts and is not intended to build a customer database. If you email the address shown, that correspondence is used only to reply. No advertising cookies are set for commercial targeting. The host may collect technical logs required to operate and secure the service.",
      },
      {
        heading: "Liability",
        body:
          "Information is provided for general presentation. External links (GitHub, Zenodo, HAL, product sites, etc.) are the responsibility of their publishers. Ricky Fingoue Tanko is not liable for misuse of the content shown here.",
      },
      {
        heading: "Contact",
        body: "For questions about this site: fingoue.rickywil@hotmail.com",
      },
    ],
  },
}

export const projects: Project[] = [
  {
    slug: "glauco-ai",
    index: "01",
    name: { fr: "Glauco AI", en: "Glauco AI" },
    motif: "sea",
    url: "https://www.glaucoai.com",
    kicker: { fr: "IA maritime · produit & engineering", en: "Maritime AI · product & engineering" },
    summary: {
      fr: "Passer de la science en notebook à une carte live qu’un capitaine peut ouvrir en démo.",
      en: "Take science from a research notebook to a live map a captain can open in a demo.",
    },
    signal: { fr: "Site en ligne", en: "Live site" },
    role: {
      fr: "Co-fondateur et CTO (produit & engineering)",
      en: "Co-founder and CTO (product & engineering)",
    },
    period: { fr: "Depuis janvier 2026", en: "Since January 2026" },
    urlLabel: { fr: "Voir glaucoai.com", en: "Open glaucoai.com" },
    privacy: { fr: "Le code, les modèles et les artefacts restent dans la société.", en: "The code, models and artifacts stay in the company." },
    lede: {
      fr: "Glauco AI aide les flottes à décider où pêcher, avec des zones ML sur une carte (Mauritanie), carburation, quotas et captures à éviter. Incubée à Neoma Venture Lab. Un collaborateur doctorant porte la recherche et les modèles en notebook. Mon scope : tout le reste, jusqu’à un produit live, fiable, ouvrable en démo sans intervention humaine.",
      en: "Glauco AI helps fleets decide where to fish, with ML zones on a map (Mauritania), fuel, quotas and catch to avoid. Incubated at Neoma Venture Lab. A doctoral collaborator owns the research and models in notebooks. My scope: everything else, through to a live, reliable product a demo can open with no human babysitting.",
    },
    blocks: [
      {
        heading: { fr: "Répartition", en: "How it splits" },
        body: {
          fr: "Côté recherche : notebooks de modélisation (features océan, cibles CPUE / occurrence, XGBoost, expériences), méthode, datasets et artefacts. Côté moi : application, APIs, infra, données live, auth, UX, déploiement, ops, go-to-market technique. Je ne fais pas l’invention scientifique du modèle. Je fais tout ce qui n’est pas le notebook.",
          en: "Research side: modelling notebooks (ocean features, CPUE / occurrence targets, XGBoost, experiments), method, datasets and artifacts. My side: application, APIs, infra, live data, auth, UX, deployment, ops, technical go-to-market. I do not invent the model scientifically. I own everything that is not the notebook.",
        },
      },
      {
        heading: { fr: "La partie dure", en: "The hard part" },
        body: {
          fr: "Ce n’est pas “mettre le notebook sur un serveur”. La recherche et le produit n’ont pas les mêmes contraintes : le notebook sert à itérer ; le produit doit tenir une API stable, des artefacts versionnés, un restart machine, plusieurs espèces / engins / jours, zéro intervention. Je réimplémente le pipeline en modules Python testables, je force la parité notebook ↔ prod (médianes, NaN, ordre des features, seuils, checks sur X_test), puis je passe du dataset figé à l’océan live (Copernicus, bathymétrie, trous de données, latence sur une grille entière).",
          en: "This is not “put the notebook on a server”. Research and product have different constraints: the notebook is for iterating; the product needs a stable API, versioned artifacts, machine restart, several species / gears / days, zero babysitting. I reimplement the pipeline as testable Python modules, enforce notebook ↔ prod parity (medians, NaNs, feature order, thresholds, X_test checks), then move from a frozen dataset to the live ocean (Copernicus, bathymetry, data holes, latency on a full grid).",
        },
      },
      {
        heading: { fr: "Du score au capitaine", en: "From score to captain" },
        body: {
          fr: "Le modèle sort une proba brute. Le capitaine voit un %, une bande, une confiance : ni sur-promesse, ni contradiction avec le sens scientifique. Je définis le contrat de score, le dashboard carte (zones, timeline, légendes, routing, logbook), les rôles (pilot, admin, garde-côtes), l’i18n, les garde-fous produit (ex. céphalo off), et l’évolution sans casser la prod quand un nouveau notebook arrive (flags, coexistence, rollback).",
          en: "The model outputs a raw probability. The captain sees a %, a band, a confidence: no over-promise, no clash with the scientific meaning. I define the score contract, the map dashboard (zones, timeline, legends, routing, logbook), roles (pilot, admin, coast guard), i18n, product guardrails (e.g. cephalopod off), and how to evolve without breaking prod when a new notebook lands (flags, coexistence, rollback).",
        },
      },
      {
        heading: { fr: "Stack livrée", en: "What ships" },
        body: {
          fr: "Front React / TypeScript (Vite), carte Leaflet. APIs Vercel (AIS, satellite, routes, leads, admin). Auth et data Supabase (RLS, carnet, flotte). Service ML Python sur Fly (inférence live, santé, staging / prod, contraintes RAM). Données live CMEMS / Copernicus et partenaires maritimes. Schéma app, migrations, docs, CI, domaines www.glaucoai.com.",
          en: "React / TypeScript front (Vite), Leaflet map. Vercel APIs (AIS, satellite, routes, leads, admin). Supabase auth and data (RLS, logbook, fleet). Python ML service on Fly (live inference, health, staging / prod, RAM limits). Live CMEMS / Copernicus and maritime partners. App schema, migrations, docs, CI, www.glaucoai.com domains.",
        },
      },
    ],
    did: {
      fr: [
        "J’ai productisé la chaîne d’inférence à partir des notebooks de recherche, jusqu’à une carte capitaine en démo.",
        "J’ai imposé la parité train / infer, les artefacts versionnés, et le passage dataset figé → océan live sous contraintes Fly.",
        "J’ai porté le produit de bout en bout : UX carte, APIs, Supabase, MLOps appliqué, ops.",
      ],
      en: [
        "I productized the inference chain from the research notebooks through to a captain map in demo.",
        "I enforced train / infer parity, versioned artifacts, and frozen dataset → live ocean under Fly constraints.",
        "I owned the product end to end: map UX, APIs, Supabase, applied MLOps, ops.",
      ],
    },
    context: {
      fr: "glaucoai.com est la face publique. Notebooks de recherche, artefacts et architecture restent dans la société.",
      en: "glaucoai.com is the public face. Research notebooks, artifacts and architecture stay inside the company.",
    },
  },
  {
    slug: "altozia",
    index: "02",
    name: { fr: "Altozia", en: "Altozia" },
    motif: "index",
    url: "https://altozia.com",
    kicker: { fr: "Orientation · full-stack", en: "Guidance · full-stack" },
    summary: {
      fr: "Plateforme d’orientation post-bac : catalogue SEO, simulateur de parcours, et coach IA sourcé (RAG hybride).",
      en: "Post-bac guidance platform: SEO catalogue, path simulator, and a sourced AI coach (hybrid RAG).",
    },
    signal: { fr: "Site en ligne", en: "Live site" },
    role: { fr: "Fondateur, produit et technique", en: "Founder, product and engineering" },
    period: { fr: "Depuis novembre 2026", en: "Since November 2026" },
    urlLabel: { fr: "Voir altozia.com", en: "Open altozia.com" },
    privacy: {
      fr: "Le code est un actif d’Altozia. Il reste privé.",
      en: "The code is an Altozia asset. It stays private.",
    },
    lede: {
      fr: "Lycéens, étudiants et parents jonglent entre Parcoursup, prépas, écoles d’ingénieurs / commerce, passerelles (AST, ATS, GEI-UNIV) et classements peu actionnables. Altozia centralise l’info, explique les voies, et aide à se projeter sans promettre d’admission. Produit live, orienté SEO et usage mobile. Construit seul : Next.js, Supabase, pipelines data, et un coach IA ancré sur un corpus propriétaire.",
      en: "High-school students, students and parents juggle Parcoursup, preparatory classes, engineering / business schools, bridges (AST, ATS, GEI-UNIV) and rankings that are hard to act on. Altozia centralises the info, explains the paths, and helps people project without promising admission. Live product, built for SEO and mobile. Built alone: Next.js, Supabase, data pipelines, and an AI coach grounded on a proprietary corpus.",
    },
    blocks: [
      {
        heading: { fr: "Ce qu’il y a dedans", en: "What is inside" },
        body: {
          fr: "Catalogue et pages SEO (écoles, lycées, concours, passerelles, doubles diplômes, métiers, classements, guides) : métadonnées, FAQ JSON-LD, sitemap, contenu crawlable. Outils d’aide à la décision : explorer, simulateur de poursuite d’études (AST / ATS / suites post-bac), comparateur de coût ingénieurs, shortlist. Coach IA sourcé. Compte, quotas coach, offre premium optionnelle (Stripe) ; l’essentiel reste gratuit.",
          en: "SEO catalogue and pages (schools, high schools, exams, bridges, dual degrees, careers, rankings, guides): metadata, FAQ JSON-LD, sitemap, crawlable content. Decision tools: explore, further-study simulator (AST / ATS / post-bac paths), engineering cost comparator, shortlist. Sourced AI coach. Account, coach quotas, optional premium (Stripe); the core stays free.",
        },
      },
      {
        heading: { fr: "Data & corpus", en: "Data & corpus" },
        body: {
          fr: "Ingestion et normalisation (écoles, programmes, lycées, liens officiels, bridges) : 476 écoles et 5 633 lycées côté catalogue public. Corpus LLM versionné (chunks typés : school, program, métier, guide, ranking…), embeddings, stockage pgvector sur Supabase, sync des guides runtime avant re-embed. Health checks et batteries de tests (RAG, simulateur, chat).",
          en: "Ingestion and normalisation (schools, programmes, high schools, official links, bridges): 476 schools and 5,633 high schools on the public catalogue. Versioned LLM corpus (typed chunks: school, program, career, guide, ranking…), embeddings, pgvector on Supabase, runtime guide sync before re-embed. Health checks and test batteries (RAG, simulator, chat).",
        },
      },
      {
        heading: { fr: "Coach IA : retrieve hybride", en: "AI coach: hybrid retrieve" },
        body: {
          fr: "Lexical, puis vectoriel (pgvector), fusion type RRF, reranking, boosts éditoriaux selon l’intention (Parcoursup, AST/ATS, finance, actus…), puis génération avec contexte sourcé et liens vers les pages Altozia. Objectif : réponses orientées produit, avec disclaimer (pas de garantie d’admission ; les notices officielles font foi).",
          en: "Lexical, then vector (pgvector), RRF-style fusion, reranking, editorial boosts by intent (Parcoursup, AST/ATS, finance, school news…), then generation with sourced context and links to Altozia pages. Goal: product-oriented answers, with a disclaimer (no admission guarantee; official notices prevail).",
        },
      },
      {
        heading: { fr: "Stack", en: "Stack" },
        body: {
          fr: "Next.js (App Router), React 19, TypeScript, Tailwind, Framer Motion. APIs en Route Handlers. Supabase (Auth, Postgres, pgvector). Stripe, Resend, Vercel Analytics. Pipelines Python + scripts Node/TS. Embeddings type Gemini pour le retrieve. Déploiement continu Git → Vercel.",
          en: "Next.js (App Router), React 19, TypeScript, Tailwind, Framer Motion. APIs as Route Handlers. Supabase (Auth, Postgres, pgvector). Stripe, Resend, Vercel Analytics. Python pipelines + Node/TS scripts. Gemini-style embeddings for retrieve. Continuous deploy Git → Vercel.",
        },
      },
    ],
    did: {
      fr: [
        "J’ai conçu et mis en ligne le produit seul : catalogue SEO, outils (simulateur, shortlist, coûts), compte et monétisation légère.",
        "J’ai bâti les pipelines data et un corpus LLM versionné (ingestion, chunks typés, embeddings, pgvector).",
        "J’ai branché un RAG hybride (lexical + vecteurs + RRF + rerank + boosts) pour un coach sourcé.",
        "Je gère le produit et la technique au quotidien (qualité, tests ciblés, déploiement Vercel).",
      ],
      en: [
        "I designed and shipped the product alone: SEO catalogue, tools (simulator, shortlist, costs), account and light monetisation.",
        "I built the data pipelines and a versioned LLM corpus (ingestion, typed chunks, embeddings, pgvector).",
        "I wired a hybrid RAG (lexical + vectors + RRF + rerank + boosts) for a sourced coach.",
        "I run product and engineering day to day (quality, targeted tests, Vercel deploy).",
      ],
    },
    context: {
      fr: "altozia.com est la face publique. Le dépôt et le corpus restent des actifs de la société.",
      en: "altozia.com is the public face. The repository and the corpus stay company assets.",
    },
  },
  {
    slug: "projet-x",
    index: "03",
    name: { fr: "Pitch Coach (Projet X)", en: "Pitch Coach (Project X)" },
    motif: "voice",
    url: "https://github.com/RickFt/pitch-coach",
    kicker: { fr: "Moteur open source · oral", en: "Open-source engine · spoken pitch" },
    summary: {
      fr: "Coach d’oral open source : note le fond et la forme en live (pitch, entretien, oral), moteur réutilisable hors du site.",
      en: "Open-source pitch coach: scores substance and delivery live (pitch, interview, oral), reusable engine outside the site.",
    },
    signal: { fr: "Open source · GitHub", en: "Open source · GitHub" },
    role: { fr: "Conception et développement", en: "Design and development" },
    period: { fr: "2026", en: "2026" },
    urlLabel: { fr: "Voir pitch-coach sur GitHub", en: "Open pitch-coach on GitHub" },
    privacy: {
      fr: "Le code est public (MIT). Données d’entraînement, checkpoints et clés restent hors du dépôt.",
      en: "The code is public (MIT). Training data, checkpoints and keys stay out of the repository.",
    },
    lede: {
      fr: "Un oral se juge sur ce qui est dit et sur la façon de le dire. Projet X, publié sous le nom pitch-coach, n’est pas une note floue : c’est un moteur de jugement (grilles de jury, signaux de parole, rebond coach) branché sur une session live, puis séparé pour qu’un autre produit puisse l’importer sans le dashboard. Premier vertical : pitch investisseur. Même noyau prévu pour entretien, oral étudiant, recrutement, sales.",
      en: "A spoken pitch is judged on what is said and how it is said. Project X, published as pitch-coach, is not a vague grade: it is a judgment engine (jury rubrics, speech signals, coach rebound) wired to a live session, then split so another product can import it without the dashboard. First vertical: investor pitch. Same core meant for interview, student oral, recruitment, sales.",
    },
    blocks: [
      {
        heading: { fr: "Le problème technique", en: "The technical problem" },
        body: {
          fr: "Scorer un oral, ce n’est pas coller un LLM sur une transcription. Il faut un contrat de notes bornées (0–100), des poids qui somment à 1, des seuils minimum par dimension, des personas de jury différentes, et des signaux de forme (débit, fillers, hésitations) qui ne contredisent pas le fond. Sans ça, le feedback est inutilisable d’un tour à l’autre.",
          en: "Scoring a spoken pitch is not pasting an LLM on a transcript. You need a bounded score contract (0–100), weights that sum to 1, per-dimension minimums, different jury personas, and delivery signals (pace, fillers, hesitations) that do not fight the substance. Without that, feedback is useless from one turn to the next.",
        },
      },
      {
        heading: { fr: "Le domaine", en: "The domain" },
        body: {
          fr: "Python pur, sans Flask ni base ni modèle. Huit dimensions (problème, solution, marché, traction, modèle, équipe, ask, insight). Grilles par jury (investisseur seed, grandes écoles…). Contexte de session : audience, objectif, stage, secteur, langue, durée. Le scoring tire les signaux live du transcript et construit le rebond : accusé, question suivante, points manquants. Verticals prévus : investor_pitch, job_interview, student_oral, recrutement, sales_training, presentation.",
          en: "Pure Python, no Flask, database or model. Eight dimensions (problem, solution, market, traction, business model, team, ask, insight). Per-jury rubrics (seed investor, grandes écoles…). Session context: audience, goal, stage, sector, language, duration. Scoring pulls live signals from the transcript and builds the rebound: acknowledgement, next question, missing points. Planned verticals: investor_pitch, job_interview, student_oral, recruitment, sales_training, presentation.",
        },
      },
      {
        heading: { fr: "La session live", en: "The live session" },
        body: {
          fr: "Dashboard Flask + Socket.IO. API de session : ouvrir, envoyer un tour, lire le résumé, finaliser, suivre la progression. Chemin live : signalisation WebRTC, cadres posture, état de jury. Blueprints auth, admin, institution, instructor. SQLite local par défaut (comptes, historique) ; Supabase optionnel. Transcription / feedback LLM si clé OpenAI ; sinon le score local tourne déjà sur du texte collé.",
          en: "Flask dashboard + Socket.IO. Session API: open, send a turn, read the summary, finalize, track progress. Live path: WebRTC signaling, posture frames, jury state. Auth, admin, institution, instructor blueprints. Local SQLite by default (accounts, history); Supabase optional. LLM transcription / feedback if an OpenAI key is set; otherwise local scoring already runs on pasted text.",
        },
      },
      {
        heading: { fr: "Pourquoi c’est un moteur", en: "Why it is an engine" },
        body: {
          fr: "Trois couches séparées : domaine, évaluation par vertical (clarté, structure, rythme, confiance, timing), modèle audio-vidéo PyTorch à part. Le paquet `pitch_coach` s’importe sans Flask, sans DB, sans modèle. CI publique sans clé ni GPU. Hors repo : poids, checkpoints, corpora, outils vidéo type Wav2Lip / SadTalker. Le site montre un usage ; le moteur est fait pour en servir d’autres.",
          en: "Three separate layers: domain, per-vertical evaluation (clarity, structure, pace, confidence, timing), and a separate PyTorch audio-video model. The `pitch_coach` package imports without Flask, DB or model. Public CI with no key and no GPU. Out of repo: weights, checkpoints, corpora, video tools like Wav2Lip / SadTalker. The site shows one use; the engine is built to serve others.",
        },
      },
    ],
    did: {
      fr: [
        "J’ai conçu le contrat de jugement : grilles, poids, seuils, personas, signaux de parole, rebond coach.",
        "J’ai bâti la session live (API, Socket.IO, WebRTC, jury) et le dashboard multi-rôles.",
        "J’ai séparé le moteur du site (`pitch_coach`) et posé l’évaluation multi-vertical + chemin modèle AV.",
        "J’ai publié sous MIT avec une suite CI sans clé ni GPU, pour qu’un autre produit puisse brancher le noyau.",
      ],
      en: [
        "I designed the judgment contract: rubrics, weights, minimums, personas, speech signals, coach rebound.",
        "I built the live session (API, Socket.IO, WebRTC, jury) and the multi-role dashboard.",
        "I split the engine from the site (`pitch_coach`) and laid out multi-vertical evaluation + the AV model path.",
        "I published under MIT with a CI suite that needs no key and no GPU, so another product can plug in the core.",
      ],
    },
    context: {
      fr: "Le code public est sur github.com/RickFt/pitch-coach.",
      en: "The public code is at github.com/RickFt/pitch-coach.",
    },
  },
]

export const missions: Mission[] = [
  {
    id: "critical-data",
    org: "MIT Critical Data",
    title: {
      fr: "Collaborateur recherche, IA et santé",
      en: "Research collaborator, AI and health",
    },
    meta: {
      fr: "Cambridge, MA · depuis 2026 · affiliation Université de Rouen",
      en: "Cambridge, MA · since 2026 · University of Rouen affiliation",
    },
    lede: {
      fr: "Je contribue au collectif MIT Critical Data sur l’IA appliquée à la santé : angle produit et technique, avec un pied en médecine. Double casquette pour relier usage clinique et instrumentation.",
      en: "I contribute to the MIT Critical Data collective on AI applied to health: product and engineering angle, with a foot in medicine. A hybrid seat to connect clinical use and instrumentation.",
    },
    points: {
      fr: [
        "Travail sur l’IA opportuniste en médecine (protocoles, revue narrative, site public ENSAIO) et les ateliers multi-agents AGORA.",
        "Apport craft / produit et lecture clinique–tech : use cases, rétention d’information, décisions, pas seulement le pipeline.",
        "Participation aux échanges du collectif (papers, design, commentaires de méthodes) depuis l’Université de Rouen.",
      ],
      en: [
        "Work on opportunistic AI in medicine (protocols, narrative review, public ENSAIO site) and the AGORA multi-agent workshops.",
        "Craft / product contribution and a clinical–tech read: use cases, information retention, decisions, not only the pipeline.",
        "Participation in the collective’s exchanges (papers, design, methods comments) from the University of Rouen.",
      ],
    },
  },
  {
    id: "bnp",
    org: "BNP Paribas CIB",
    title: { fr: "Développeur Java, finance de marché", en: "Java developer, markets" },
    meta: {
      fr: "Montreuil · septembre 2023 – septembre 2026",
      en: "Montreuil · September 2023 – September 2026",
    },
    lede: {
      fr: "J’ai passé trois ans sur une application de prêt-emprunt de titres financiers. C’est un système de marché critique, utilisé par toute la chaîne (front, middle et back office), dans un cadre réglementé.",
      en: "I spent three years on a securities lending and borrowing application. It is a critical market system used across the full chain (front, middle and back office), inside a regulated setting.",
    },
    points: {
      fr: [
        "Développement de fonctionnalités pour des systèmes de trading critiques, et accélération d’algorithmes de traitement de flux financiers.",
        "Travail quotidien avec toute la chaîne du marché (front, middle et back office), dans un cadre réglementé : revues de code, tests unitaires, CI.",
        "Outil centralisé de tests automatisés pour l’application : j’ai dû porter seul tout le scope (benchmarking, choix des techs, exécution, suivi).",
      ],
      en: [
        "Feature work on critical trading systems, and faster algorithms for financial flow processing.",
        "Day-to-day work with the full market chain (front, middle and back office), in a regulated setting: code review, unit tests, CI.",
        "A centralised automated testing tool for the application: I had to own the full scope alone (benchmarking, tech choices, execution, follow-up).",
      ],
    },
    aside: {
      title: { fr: "Interface de test", en: "Test interface" },
      text: {
        fr: "Outil de tests automatisés pour toute l’application de prêt-emprunt. Scope complet porté seul : benchmarking, choix des technologies, build, exécution des scénarios, suivi. Il reste dans le cadre de la banque.",
        en: "An automated testing tool for the whole securities-lending application. Full scope owned alone: benchmarking, technology choices, build, running scenarios, follow-up. It stays inside the bank.",
      },
    },
  },
  {
    id: "vinci",
    org: "Vinci Energies · Axians",
    title: { fr: "Ingénieur avant-vente en IA industrielle", en: "Presales engineer, industrial AI" },
    meta: { fr: "Marrakech · avril – juin 2026", en: "Marrakech · April – June 2026" },
    lede: {
      fr: "J’ai conçu de A à Z un projet d’IA industrielle, puis présenté le dossier à des décideurs.",
      en: "I designed an industrial AI project end to end, then presented the file to decision makers.",
    },
    points: {
      fr: [
        "Projet d’IA pour une imprimerie de 18 machines (vision par ordinateur, IA embarquée, capteurs) : diagnostic, architecture, déploiement et pilote de 90 jours.",
        "Chiffrage à partir de pertes évitables estimées sur 25 sources, matériel, comparaison de cartes GPU, et trois offres (PME, standard, grand compte).",
        "Documents client (rapport technique, plan d’action en 7 phases, présentation), coordination à distance de prestataires IA.",
      ],
      en: [
        "AI project for a print plant of 18 machines (computer vision, embedded AI, sensors): diagnosis, architecture, deployment and a 90-day pilot.",
        "Pricing from avoidable losses estimated across 25 sources, hardware, GPU board comparison, and three offers (SME, standard, large account).",
        "Client documents (technical report, 7-phase action plan, presentation), remote coordination of AI vendors.",
      ],
    },
  },
  {
    id: "legrand",
    org: "Legrand",
    title: { fr: "PING27, banc de tests", en: "PING27, test bench" },
    meta: { fr: "Borne de recharge", en: "EV charger" },
    lede: {
      fr: "PING27 est le banc de tests automatisés d’une borne de recharge Legrand. L’application sert à écrire des scénarios, à les lancer sur le matériel et à lire les résultats.",
      en: "PING27 is the automated test bench of a Legrand EV charger. The application is there to write scenarios, run them on the hardware and read the results.",
    },
    points: {
      fr: [
        "Des scénarios en plusieurs étapes, écrits pour les équipes qualité.",
        "L’exécution sur le matériel, puis la lecture des rapports.",
        "L’historique des tests déjà passés, pour comparer les campagnes.",
      ],
      en: [
        "Multi-step scenarios, written for the quality teams.",
        "Execution on the hardware, then reading the reports.",
        "History of tests already run, so campaigns can be compared.",
      ],
    },
    note: { fr: "Le code appartient à Legrand.", en: "The code belongs to Legrand." },
  },
]

export const prototypes: { name: string; line: Bi; url?: string; urlLabel?: Bi }[] = [
  {
    name: "KODYKODY",
    line: {
      fr: "Plugin IDE et SaaS d’analyse de code : prompts, architecture, dette technique. Le site est en ligne.",
      en: "An IDE plugin and a code-analysis SaaS: prompts, architecture, technical debt. The site is live.",
    },
    url: "https://kodykody.com",
    urlLabel: { fr: "kodykody.com", en: "kodykody.com" },
  },
  {
    name: "RickDrive",
    line: {
      fr: "Une tour de contrôle pour voir les conteneurs entre Rouen et Le Havre.",
      en: "A control tower for containers moving between Rouen and Le Havre.",
    },
  },
  {
    name: "ClipFlow",
    line: {
      fr: "Un prototype de montage pour les formats courts, YouTube et les podcasts.",
      en: "A rough cut tool for short video, YouTube and podcasts.",
    },
  },
]

export const works: Work[] = [
  {
    slug: "flux",
    index: "01",
    formula: "\\operatorname{Card}(T)=n-1+P",
    kicker: { fr: "Cours d’introduction", en: "Introductory course" },
    title: { fr: "Cours d’introduction à la topologie", en: "Introductory topology course" },
    status: { fr: "En cours", en: "In progress" },
    summary: {
      fr: "Cours d’intro : orifices, trons, ponts. Familles 1, 2 et 3, récurrence, capacité du pont, extension en dimension D.",
      en: "Intro course: orifices, trons, bridges. Families 1, 2 and 3, induction, bridge capacity, extension to dimension D.",
    },
    course: fluxCourse,
    lede: {
      fr: "Loi 1. Le temps est un flux moteur irréversible que le système subit. Optimiser la circulation de l’information commence par la structure de l’espace (orifices, ponts, connexité) avant tout réglage métrique ou paramétrique.",
      en: "Law 1. Time is an irreversible driving flux the system undergoes. Optimising how information circulates starts with the structure of space (orifices, bridges, connectedness) before any metric or parameter is tuned.",
    },
    blocks: [
      {
        heading: { fr: "L’espace est une coupe", en: "Space is a cut" },
        body: {
          fr: "Si le temps est le flux orienté qui pousse le réel, le couper à un instant t donne tout ce qui existe à cet instant. Cet ensemble est l’espace. Il n’a pas besoin de coordonnées : c’est la classe d’équivalence de la simultanéité, tout ce qui partage le même t.",
          en: "If time is the oriented flux that pushes what is real, cutting it at an instant t yields everything that exists at that instant. That set is space. It does not need coordinates: it is the equivalence class of simultaneity, everything that shares the same t.",
        },
      },
      {
        heading: { fr: "Appartenance", en: "Membership" },
        body: {
          fr: "Le flux n’agit pas hors de l’espace. Dès qu’un élément s’actualise, il appartient à l’espace. Un point, un orifice de dimension D−1 ou un objet de dimension D : la dimension est une propriété locale. L’appartenance vient uniquement du fait d’être porté par le même instant.",
          en: "The flux does not act outside space. As soon as an element is actual, it belongs to space. A point, an orifice of dimension D−1, or an object of dimension D: dimension is a local property. Membership comes only from being carried by the same instant.",
        },
      },
      {
        heading: { fr: "Trois familles", en: "Three families" },
        body: {
          fr: "Un tron est une liaison entre deux orifices qui n’en croise pas une autre. Plusieurs trons peuvent partager un orifice. Famille 1 : tous les trons passent par un même orifice, c’est une étoile, et Card(T) = m − 1. Famille 2 : un pont unique relie deux objets de la famille 1. En additionnant les deux côtés et ce pont, Card(T) = (m₁ − 1) + (m₂ − 1) + 1 = m − 1. Famille 3 : on ajoute P ponts internes, chacun ferme une boucle et ajoute un tron. Card(T) = m − 1 + P.",
          en: "A tron is a link between two orifices that does not cross another link. Several trons may share an orifice. Family 1: every tron passes through one common orifice, a star, and Card(T) = m − 1. Family 2: a single bridge joins two family-1 objects. Adding both sides and that bridge, Card(T) = (m₁ − 1) + (m₂ − 1) + 1 = m − 1. Family 3: add P internal bridges. Each one closes a loop and adds one tron. Card(T) = m − 1 + P.",
        },
      },
      {
        heading: { fr: "Récurrence et capacité du pont", en: "Induction and bridge capacity" },
        body: {
          fr: "Sans pont, un membre de la famille 1 vérifie Card(T) = m − 1. Si un assemblage de k membres a N orifices et N − 1 trons, et qu’on lui raccorde un nouveau membre de m orifices par un seul pont, le tout a N + m orifices et (N − 1) + (m − 1) + 1 = N + m − 1 trons. Un sens de circulation unique impose qu’un orifice ne soit qu’une entrée ou qu’une sortie. Un pont ne se traverse donc qu’une fois : un seul tron-pont, quel que soit le sens, et quel que soit le nombre de trons déjà présents de chaque côté.",
          en: "With no bridge, a family-1 member satisfies Card(T) = m − 1. If an assembly of k members has N orifices and N − 1 trons, and a new member of m orifices is attached by a single bridge, the whole has N + m orifices and (N − 1) + (m − 1) + 1 = N + m − 1 trons. A single sense of circulation forces each orifice to be either an entry or an exit. A bridge is therefore crossed only once: one bridge-tron, whatever the direction, and whatever the number of trons already on each side.",
        },
      },
      {
        heading: { fr: "La dimension ne change pas le compte", en: "Dimension does not change the count" },
        body: {
          fr: "En dimension D, un orifice est une ouverture de dimension D−1 : le passage du flux. Un tron reste une liaison entre deux orifices. Un pont reste un conduit de capacité un. Pour un objet connexe de dimension D, avec n orifices et P ponts internes, le cardinal reste Card(T) = n − 1 + P.",
          en: "In dimension D, an orifice is an opening of dimension D−1: where the flux passes. A tron is still a link between two orifices. A bridge is still a conduit of capacity one. For a connected object of dimension D, with n orifices and P internal bridges, the count stays Card(T) = n − 1 + P.",
        },
      },
    ],
    close: {
      fr: "C’est le socle sur lequel j’avance le topological deep learning. Le temps fait passer de t à t+1. L’espace est ce qui existe en même temps. La formule dit comment ce qui existe est relié, et comment le flux peut circuler. Les carnets continuent. Rien de ceci n’est un article publié.",
      en: "This is the base I am using to move topological deep learning forward. Time takes the system from t to t+1. Space is what exists at the same time. The formula says how that existence is linked, and how the flux can circulate. The notebooks continue. None of this is a published paper.",
    },
  },
  {
    slug: "macro-type",
    index: "02",
    formula: "DB_{t} \\equiv (DB_{0}, \\text{journal}, \\sigma)",
    kicker: { fr: "Methods preprint", en: "Methods preprint" },
    title: { fr: "Macro-Type", en: "Macro-Type" },
    status: { fr: "Zenodo + HAL", en: "Zenodo + HAL" },
    summary: {
      fr: "Droits agrégés certifiés : n’autoriser une vue macro bon marché que si la commutation passe ; sinon enrichir, refuser ou matérialiser.",
      en: "Certified aggregate rights: authorize a cheap macro view only if commutation passes; otherwise enrich, refuse, or materialize.",
    },
    links: [
      {
        href: "https://doi.org/10.5281/zenodo.24996358",
        label: { fr: "Preprint Zenodo (DOI)", en: "Zenodo preprint (DOI)" },
      },
      {
        href: "https://hal.science/hal-05902801",
        label: { fr: "Dépôt HAL", en: "HAL deposit" },
      },
      {
        href: "https://github.com/RickFt/macrotype",
        label: { fr: "Code + artefacts (GitHub)", en: "Code + artefacts (GitHub)" },
      },
    ],
    lede: {
      fr: "Macro-Type formalise un droit typé : une population est une valeur intensionnelle DBₜ = (source, journal, graine). On n’avance une vue macro à coût indépendant de N que si un test de commutation réussit ; sinon enrichissement, abstention, ou replay exact — jamais un agrégat soft non certifié. Chaque réponse porte un certificat de chemin. Ce n’est pas inventer la lumpabilité : c’est l’opérationnaliser dans un routeur. Preprint CC BY 4.0 sur Zenodo ; dépôt HAL en modération ; spine public sur GitHub.",
      en: "Macro-Type formalises a typed right: a population is an intensional value DBₜ = (source, journal, seed). A macro view may advance at cost independent of N only if a commutation test passes; otherwise enrichment, abstention, or exact replay — never an uncertified soft aggregate. Every answer carries a path certificate. This does not invent lumpability: it operationalises it in a router. CC BY 4.0 preprint on Zenodo; HAL deposit in moderation; public spine on GitHub.",
    },
    blocks: [
      {
        heading: { fr: "Le problème", en: "The problem" },
        body: {
          fr: "Les agrégats temporels sur de grandes populations sont partout. Les raccourcis mean-field ou appris sont bon marché parce qu’ils ignorent N ; ils sont dangereux quand la vue ne commute pas avec la dynamique micro : le biais est silencieux et le volume ne le lave pas. À l’opposé, toujours matérialiser (LPM / simulateurs GPU) reste fidèle à Θ(N) par pas.",
          en: "Temporal aggregates on large populations are ubiquitous. Mean-field or learned shortcuts are cheap because they ignore N; they are dangerous when the view fails to commute with the micro dynamics: the bias is silent and volume does not wash it out. Opposite extreme: always materialise (LPMs / GPU simulators) stays faithful at Θ(N) per step.",
        },
      },
      {
        heading: { fr: "Sémantique et routeur", en: "Semantics and router" },
        body: {
          fr: "DBₜ ≡ (DB₀, journal d’opérateurs, graine σ) : source intacte, lignage, replay bit-à-bit. Les vues macro sont des observables. Le gate teste la commutation sur des sondes ; s’il refuse, on enrichit l’observable (ex. résumé local), on refuse, ou on matérialise. Conservatisme du routeur = propriété structurelle (pas une borne statistique magique sur le false-accept). Refresh IVM-lite : invalider les autorisations quand la source change.",
          en: "DBₜ ≡ (DB₀, operator journal, seed σ): intact source, lineage, bit-for-bit replay. Macro views are observables. The gate tests commutation on probes; if it refuses, enrich the observable (e.g. local summary), refuse, or materialize. Router conservatism is a structural property (not a magic finite-sample FA bound). IVM-lite refresh: invalidate authorizations when the source changes.",
        },
      },
      {
        heading: { fr: "Ce que le paper montre", en: "What the paper shows" },
        body: {
          fr: "Spine empirique : ablation hard-cell (l’enrichissement cause le chemin cheap+fidèle), CI sur le false-accept du gate, refus RelBench rel-f₁ justifié, coût iso-question plat en N, carte des pertes explicite. Les bake-offs de prévision restent des artefacts d’annexe, pas la claim. Suite pytest verrouillée (111 tests) avec le manuscript.",
          en: "Empirical spine: hard-cell ablation (enrichment causes the cheap+faithful path), FA CIs for the gate, justified RelBench rel-f₁ refusal, iso-question cost flat in N, explicit loss map. Forecast bake-offs stay appendix artefacts, not the claim. Locked pytest suite (111 tests) with the manuscript.",
        },
      },
      {
        heading: { fr: "Produit lab (hors dépôt paper)", en: "Lab product (outside the paper release)" },
        body: {
          fr: "Un front React/TS + API FastAPI (atlas, futurs, hindcast, frontier interactive) existe comme lab. Il n’est pas dans le dépôt public paper : le release methods = paper + lib + poc + tests.",
          en: "A React/TS front + FastAPI (atlas, futures, hindcast, interactive frontier) exists as a lab. It is not in the public paper release: the methods release = paper + lib + poc + tests.",
        },
      },
      {
        heading: { fr: "Lien avec la topologie", en: "Link to topology" },
        body: {
          fr: "Le droit d’avancer au niveau vue dépend de comment les entités sont reliées, pas d’un seuil unique. Même réflexe que le cours de topologie : la structure décide de ce que la circulation a le droit de faire, avant de régler un paramètre.",
          en: "The right to advance at view level depends on how entities are linked, not on a single threshold. Same reflex as the topology course: structure decides what circulation is allowed to do, before any parameter is tuned.",
        },
      },
    ],
    stats: [
      {
        value: "τ = 3",
        label: { fr: "Seuil gate opérant", en: "Operating gate threshold" },
      },
      {
        value: "111",
        label: { fr: "Tests pytest verrouillés", en: "Locked pytest tests" },
      },
      {
        value: "CC BY",
        label: { fr: "Licence preprint", en: "Preprint license" },
      },
    ],
    close: {
      fr: "Zenodo live · HAL en modération · repo GitHub public. Suite : arXiv dès endorsement, puis densifier théorie et surfaces RelBench. Un raccourci qui ne se justifie pas ne sort pas.",
      en: "Zenodo live · HAL in moderation · public GitHub repo. Next: arXiv once endorsed, then denser theory and more RelBench surfaces. A shortcut that cannot justify itself does not ship.",
    },
  },
  {
    slug: "carres",
    index: "03",
    formula: "1^{2}+\\ldots+n^{2}",
    kicker: { fr: "Calculs", en: "Calculations" },
    title: { fr: "Somme des carrés", en: "Sum of squares" },
    status: { fr: "Calcul", en: "Calculation" },
    summary: {
      fr: "De 1² à n².",
      en: "From 1² to n².",
    },
    course: squaresCourse,
    lede: {
      fr: "S(n) est la somme des carrés de 1 à n. La forme fermée est connue. Le chemin ici ne part pas d’elle. Il part d’une décomposition en blocs, se spécialise au double, et obtient la formule en égalant les deux écritures.",
      en: "S(n) is the sum of squares from 1 to n. The closed form is known. The path here does not start from it. It starts from a block decomposition, specialises to the double, and gets the formula by equating the two writings.",
    },
    blocks: [
      {
        heading: { fr: "Le geste", en: "The move" },
        body: {
          fr: "Découper 1² + … + (mn)² en n blocs de longueur m. Dans le bloc q, le terme (qm + r)² se sépare en q²m², en terme croisé 2qmr, et en r². Sommer donne une relation exacte entre S(mn), S(m) et S(n−1). Poser n = 2 donne une écriture de S(2m). Repartir de la base S(2) = 5 en donne une autre. Les deux décrivent le même nombre.",
          en: "Split 1² + … + (mn)² into n blocks of length m. In block q, the term (qm + r)² splits into q²m², the cross term 2qmr, and r². Summing gives an exact relation between S(mn), S(m) and S(n−1). Setting n = 2 writes S(2m) one way. Starting again from the base S(2) = 5 writes it another way. Both describe the same number.",
        },
      },
    ],
    proof: [
      {
        label: { fr: "Définition", en: "Definition" },
        math: "S(n)=1^{2}+2^{2}+\\ldots+n^{2},\\quad S(n)=S(n-1)+n^{2}",
      },
      {
        label: { fr: "Blocs", en: "Blocks" },
        math: "S(mn)=n\\,S(m)+m^{2}(m+1)\\dfrac{n(n-1)}{2}+m^{3}\\,S(n-1)",
      },
      {
        label: { fr: "Première écriture : n = 2 dans S(mn)", en: "First writing: n = 2 in S(mn)" },
        math: "S(2m)=2S(m)+2m^{3}+m^{2}",
      },
      {
        label: { fr: "Seconde écriture : m = 2, puis n renommé en m", en: "Second writing: m = 2, then n renamed to m" },
        math: "S(2m)=8S(m)-2m^{2}-m",
      },
      {
        label: { fr: "Égalité", en: "Equality" },
        math: "6S(m)=2m^{3}+3m^{2}+m",
      },
      {
        label: { fr: "Forme", en: "Form" },
        math: "S(m)=\\dfrac{m(m+1)(2m+1)}{6}",
      },
    ],
    note: {
      fr: "Contrôle : S(10) = 385, et 385 − 10² = 285 = S(9). Dans le décompte par dizaines, 1 + … + 10 vaut 55. Le coefficient 110 du terme croisé est 2 × 55, pas la somme elle-même.",
      en: "Check: S(10) = 385, and 385 − 10² = 285 = S(9). In the count by tens, 1 + … + 10 is 55. The cross-term coefficient 110 is 2 × 55, not the sum itself.",
    },
    close: {
      fr: "La formule est classique. Ce qui est à moi, c’est le chemin : deux décompositions, aucune forme fermée posée au départ, et l’égalité qui la force.",
      en: "The formula is classical. What is mine is the path: two decompositions, no closed form assumed at the start, and the equality that forces it.",
    },
  },
  {
    slug: "cubes",
    index: "04",
    formula: "1^{3}+\\ldots+n^{3}",
    kicker: { fr: "Calculs", en: "Calculations" },
    title: { fr: "Somme des cubes", en: "Sum of cubes" },
    status: { fr: "Calcul", en: "Calculation" },
    summary: { fr: "De 1³ à n³.", en: "From 1³ to n³." },
    course: cubesCourse,
    lede: { fr: "", en: "" },
  },
  {
    slug: "impairs",
    index: "05",
    formula: "1^{2}+3^{2}+5^{2}+\\ldots",
    kicker: { fr: "Calculs", en: "Calculations" },
    title: { fr: "Somme des carrés impairs", en: "Sum of odd squares" },
    status: { fr: "Calcul", en: "Calculation" },
    summary: {
      fr: "1 + 3 + 5 + 7 + 9, puis le développement.",
      en: "1 + 3 + 5 + 7 + 9, then the development.",
    },
    course: oddSquaresCourse,
    lede: { fr: "", en: "" },
  },
]

export function projectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}

export function workBySlug(slug: string | undefined) {
  return works.find((work) => work.slug === slug)
}
