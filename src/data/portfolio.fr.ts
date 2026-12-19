import type {
  ExperienceItem,
  Profile,
  Project,
  ProjectCategory,
  SkillGroup,
} from "@/data/portfolio";

export interface UIStrings {
  skipToContent: string;
  nav: {
    menu: string;
    switchThemeLight: string;
    switchThemeDark: string;
    switchLanguage: string;
    toggleMenu: string;
    backToTop: string;
  };
  hero: {
    getInTouch: string;
    viewProjects: string;
    copyEmail: string;
    emailCopied: string;
    resume: string;
    baseAndTime: string;
    currentFocus: string;
    curriculum: string;
  };
  about: {
    eyebrow: string;
    title: string;
    stackHeading: string;
    stackBadge: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    caseStudy: string;
    code: string;
    live: string;
    categoryLabels: Record<ProjectCategory, string>;
  };
  drawer: {
    close: string;
    overview: string;
    architecture: string;
    highlights: string;
    stack: string;
    visitLive: string;
    viewSource: string;
  };
  education: {
    eyebrow: string;
    title: string;
    description: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    directEmail: string;
    copyEmail: string;
    copied: string;
    openMail: string;
    footerBuiltWith: string;
    quickNav: string;
    copyright: string;
  };
  commandPalette: {
    placeholder: string;
    noResults: string;
    jumpTo: string;
    emailCopied: string;
    copyEmail: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
    openSocial: string;
    footerHint: string;
  };
}

export const uiFr: UIStrings = {
  skipToContent: "Aller au contenu",
  nav: {
    menu: "Menu",
    switchThemeLight: "Passer au thème clair",
    switchThemeDark: "Passer au thème sombre",
    switchLanguage: "Switch to English",
    toggleMenu: "Ouvrir le menu de navigation",
    backToTop: "haut de page",
  },
  hero: {
    getInTouch: "Me contacter",
    viewProjects: "Voir les projets",
    copyEmail: "Copier l'e-mail",
    emailCopied: "E-mail copié",
    resume: "CV",
    baseAndTime: "Localisation & Heure",
    currentFocus: "Focus actuel",
    curriculum: "1337 UM6P",
  },
  about: {
    eyebrow: "À propos",
    title: "Concevoir avec rigueur",
    stackHeading: "Stack technique",
    stackBadge: "Outils principaux",
  },
  projects: {
    eyebrow: "Projets sélectionnés",
    title: "Projets conçus avec soin",
    description:
      "Une sélection d'applications web, d'outils et de projets systèmes. Cliquez sur un projet pour explorer son architecture.",
    caseStudy: "Étude de cas",
    code: "Code",
    live: "Démo",
    categoryLabels: {
      All: "Tous",
      "Full-Stack": "Full-Stack",
      Systems: "Systèmes",
      Tools: "Outils",
    },
  },
  drawer: {
    close: "Fermer les détails",
    overview: "Aperçu",
    architecture: "Architecture",
    highlights: "Points clés",
    stack: "Technologies",
    visitLive: "Voir le site",
    viewSource: "Voir le code source",
  },
  education: {
    eyebrow: "Éducation",
    title: "Mon parcours d'ingénierie",
    description:
      "Mon cursus en développement informatique à l'École 1337 (UM6P) et les réalisations techniques derrière mes projets.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose ensemble",
    description:
      "Que vous recrutiez un stagiaire PFE, lanciez un produit ou souhaitiez échanger, ma boîte mail est ouverte.",
    directEmail: "E-mail direct",
    copyEmail: "Copier l'e-mail",
    copied: "Copié dans le presse-papiers",
    openMail: "Ouvrir Mail",
    footerBuiltWith: "Conçu avec Next.js & TypeScript.",
    quickNav: "Navigation rapide :",
    copyright: "© 2026 Yassir Sbai Jouilil. Tous droits réservés.",
  },
  commandPalette: {
    placeholder: "Aller à une section, ouvrir un projet ou lancer une action...",
    noResults: "Aucune commande trouvée pour",
    jumpTo: "Aller à",
    emailCopied: "E-mail copié dans le presse-papiers",
    copyEmail: "Copier l'e-mail",
    switchToLight: "Passer au thème Papier Clair",
    switchToDark: "Passer au thème Obsidienne Sombre",
    switchLanguage: "Passer le site en Anglais (EN)",
    openSocial: "Ouvrir",
    footerHint: "↑↓ Naviguer · ↵ Sélectionner",
  },
};

export const profileFr: Profile = {
  name: "Yassir Sbai Jouilil",
  monogram: "YS",
  role: "Développeur Full-Stack & Backend",
  tagline:
    "Développeur Full Stack formé à l'école 1337 (UM6P), alliant technologies web modernes (Next.js, React, TypeScript, Express, Django, PostgreSQL) et programmation système.",
  location: "Kénitra, Maroc",
  timezone: "Africa/Casablanca",
  email: "ysbai-jo.pro@outlook.com",
  resumeUrl: "/resume-fr.pdf",
  availability: {
    label: "Ouvert aux opportunités",
    available: true,
  },
  currentFocus: "Next.js, TypeScript, Node.js/Express, Django & PostgreSQL",
  yearsOfCraft: "2023 — 2026",
  aboutParagraphs: [
    "Étudiant en développement informatique à l'école 1337 (UM6P) au Maroc, j'allie technologies web modernes et programmation système. À travers le tronc commun peer-to-peer et mes réalisations full-stack, je livre des solutions fiables et maintenables de la conception au déploiement.",
    "Récemment, j'ai développé PC Craft — une boutique de matériel PC avec configurateur interactif à 8 emplacements sous Next.js, Express, Prisma et PostgreSQL — ainsi qu'Atlas Walk, une boutique e-commerce trilingue (EN/FR/AR) sous Django validée par une suite de tests automatisés. Je parle arabe (langue maternelle), anglais (Upper-Intermediate) et français (Intermediate), et je suis disponible immédiatement pour un stage PFE de 4 à 6 mois.",
  ],
  principles: [
    {
      title: "Fiabilité dès la conception",
      detail:
        "Mises à jour atomiques du stock, calculs serveur en Decimal, validation Zod et tests automatisés.",
    },
    {
      title: "Maîtrise full-stack",
      detail:
        "Des index GIN JSONB sous PostgreSQL et rotation JWT aux interfaces réactives à amélioration progressive.",
    },
    {
      title: "Culture système",
      detail:
        "Bases solides en C/C++, protocoles HTTP, Linux et orchestration multi-conteneurs Docker Compose.",
    },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/VICTORxEVO",
      handle: "github.com/VICTORxEVO",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/ysbai-jo",
      handle: "in/ysbai-jo",
      icon: "linkedin",
    },
    {
      label: "E-mail",
      href: "mailto:ysbai-jo.pro@outlook.com",
      handle: "ysbai-jo.pro@outlook.com",
      icon: "mail",
    },
  ],
};

export const skillGroupsFr: SkillGroup[] = [
  {
    title: "Programmation",
    items: ["TypeScript", "JavaScript", "Python", "C", "C++", "Bash"],
  },
  {
    title: "Frontend & UI",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Vanilla JS",
    ],
  },
  {
    title: "Backend & Données",
    items: [
      "Node.js",
      "Express",
      "Django",
      "API REST",
      "Authentification JWT",
      "PostgreSQL",
      "Supabase",
      "MariaDB",
      "SQLite",
      "Prisma",
    ],
  },
  {
    title: "Systèmes & Outils",
    items: [
      "Docker",
      "Linux",
      "Git",
      "Scripting Bash",
      "Codage assisté par l'IA",
    ],
  },
];

export const projectsFr: Project[] = [
  {
    id: "pc-craft",
    title: "PC Craft",
    tagline:
      "Boutique de matériel PC full-stack & configurateur interactif à 8 emplacements avec vérification de compatibilité.",
    timelineTitle: "PC Craft",
    timelineSummary:
      "Boutique full-stack de matériel informatique et configurateur PC à 8 emplacements construite avec Next.js, React, Express et PostgreSQL.",
    timelineTech: ["TypeScript", "Next.js", "React", "Express", "PostgreSQL", "Prisma"],
    category: "Full-Stack",
    year: "2026",
    role: "Développeur Full-Stack",
    status: "Projet personnel",
    featured: true,
    summary:
      "Boutique e-commerce en TypeScript avec Next.js, React, Express, Prisma et PostgreSQL 16 (Docker), incluant un moteur de compatibilité partagé.",
    description:
      "PC Craft est une boutique complète de composants PC et un configurateur sur mesure. Les utilisateurs assemblent leur PC sur 8 emplacements avec contrôle de compatibilité en temps réel (sockets CPU, génération de RAM, formats, puissance d'alimentation) et filtrage sur colonnes JSONB.",
    architecture:
      "Frontend Next.js + React avec TanStack Query et Zustand, couplé à une API REST Express, Prisma ORM, PostgreSQL 16 (Docker) avec index GIN sur JSONB, Helmet, rate limiting et validation Zod.",
    highlights: [
      "Configurateur PC interactif à 8 emplacements avec vérification de compatibilité en temps réel.",
      "Authentification JWT en cookies HTTP-only avec refresh tokens multi-appareils et accès admin par rôle.",
      "Paiement à la livraison avec décrémentation atomique du stock, contrôle de prix et comparaison des revendeurs marocains.",
    ],
    metrics: [
      { label: "Configurateur", value: "8 Slots" },
      { label: "Indexation DB", value: "JSONB + GIN" },
      { label: "Sécurité", value: "JWT + Refresh" },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL 16",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Zod",
    ],
    repoUrl: "https://github.com/VICTORxEVO/PC-Craft",
  },
  {
    id: "atlas-walk",
    title: "Atlas Walk",
    tagline:
      "Plateforme e-commerce modulaire (6 apps Django) trilingue en anglais, français et arabe (RTL) avec Stripe Checkout.",
    timelineTitle: "Atlas Walk",
    timelineSummary:
      "Boutique e-commerce trilingue (EN/FR/AR) conçue avec Python et Django, intégrant le support RTL et le stock par variante.",
    timelineTech: ["Python", "Django", "JavaScript", "SQLite", "Stripe"],
    category: "Full-Stack",
    year: "2026",
    role: "Développeur Full-Stack & Backend",
    status: "Projet personnel",
    featured: true,
    summary:
      "Conçue avec Python, Django, Vanilla JS et propriétés logiques CSS — gestion de stock par variante, avis vérifiés et tests automatisés.",
    description:
      "Atlas Walk est une boutique Django modulaire en 6 applications (catalogue, panier, comptes, commandes, avis, favoris) gérant l'anglais, le français et l'arabe RTL. Elle associe une interface Fetch API à thèmes clair/sombre et un backend transactionnel rigoureux.",
    architecture:
      "Architecture Django modulaire avec requêtes optimisées sans N+1, prix calculés côté serveur en Decimal, paiement Stripe Checkout (mode test) avec vérification de signature webhook et idempotence, plus un tableau de bord Django Admin.",
    highlights: [
      "Support trilingue (EN / FR / AR) avec mise en page RTL complète via propriétés logiques CSS.",
      "Stock par variante, panier en session, favoris, avis d'acheteurs vérifiés et webhooks Stripe.",
      "Validé par une suite de tests automatisés avec Django TestCase et unittest.mock.",
    ],
    metrics: [
      { label: "Tests", value: "Automatisés" },
      { label: "Langues", value: "EN / FR / AR" },
      { label: "Apps Django", value: "6 Modules" },
    ],
    tech: [
      "Python",
      "Django",
      "Stripe API",
      "SQLite",
      "Vanilla JS",
      "CSS3 (RTL)",
      "unittest.mock",
    ],
    repoUrl: "https://github.com/VICTORxEVO/atlas-walk",
  },
  {
    id: "webserv",
    title: "Serveur Web HTTP Personnalisé",
    tagline:
      "Serveur HTTP/1.1 concurrent conçu de A à Z en langage C++98 standard.",
    timelineTitle: "webserv",
    timelineSummary:
      "Serveur HTTP/1.1 conçu de A à Z en C++ pour analyser et servir des requêtes.",
    timelineTech: ["C++", "HTTP/1.1", "Linux"],
    category: "Systems",
    year: "2025",
    role: "Programmeur Système · Équipe de 3",
    status: "1337 · Équipe de 3",
    summary:
      "Développé en équipe de trois : un cœur réseau capable de recevoir, analyser, router et traiter des requêtes HTTP simultanées.",
    description:
      "Projet 1337 réalisé sans framework web pour maîtriser la programmation socket TCP/IP, le multiplexage d'E/S non bloquantes et le protocole HTTP.",
    architecture:
      "Serveur socket C++98 événementiel gérant les connexions concurrentes, le parsing incrémental des requêtes HTTP, les réponses statiques/CGI et la gestion d'erreurs.",
    highlights: [
      "Développé de A à Z en C++98 standard sans aucune dépendance web externe.",
      "Analyse, routage et traitement fiable des requêtes HTTP simultanées.",
      "Compréhension approfondie des en-têtes HTTP/1.1, codes de statut et protocoles réseau.",
    ],
    metrics: [
      { label: "Standard", value: "C++98" },
      { label: "Protocole", value: "HTTP / 1.1" },
      { label: "Modèle E/S", value: "Concurrent" },
    ],
    tech: ["C++98", "Sockets TCP/IP", "HTTP/1.1", "Linux", "E/S non bloquantes"],
    repoUrl: "https://github.com/FsHub-Major/webserv",
  },
  {
    id: "inception",
    title: "Infrastructure Web Complète via Docker",
    tagline:
      "Stack multi-conteneurs orchestrant NGINX, WordPress, MariaDB, Redis et FTP via Docker Compose.",
    timelineTitle: "inception",
    timelineSummary:
      "Stack Docker multi-conteneurs : WordPress, NGINX, MariaDB, Redis et FTP.",
    timelineTech: ["Docker", "NGINX", "MariaDB", "Redis", "WordPress"],
    category: "Tools",
    year: "2025",
    role: "Ingénieur Infrastructure",
    status: "Projet 1337",
    summary:
      "Conception et déploiement d'une infrastructure web isolée et conteneurisée avec Dockerfiles sur mesure, TLS et cache Redis.",
    description:
      "Inception orchestre un environnement web multi-services où chaque composant tourne dans son propre conteneur isolé sur un réseau Docker privé.",
    architecture:
      "Configuration Docker Compose coordonnant un reverse proxy NGINX, un conteneur WordPress, une base MariaDB, un cache Redis et un serveur FTP.",
    highlights: [
      "Conteneurs isolés bâtis à partir de Dockerfiles personnalisés avec volumes persistants.",
      "Point d'entrée NGINX routant proprement les requêtes vers WordPress et PHP-FPM.",
      "Cache Redis intégré pour accélérer les performances de la base de données.",
    ],
    metrics: [
      { label: "Conteneurs", value: "5 Services" },
      { label: "Cache", value: "Redis" },
      { label: "Orchestration", value: "Compose" },
    ],
    tech: ["Docker", "Docker Compose", "NGINX", "WordPress", "MariaDB", "Redis", "FTP"],
    repoUrl: "https://github.com/VICTORxEVO/inception",
  },
  {
    id: "minishell",
    title: "Interpréteur de Commandes (Shell)",
    tagline:
      "Interpréteur de ligne de commande similaire à Bash développé de A à Z en C.",
    timelineTitle: "minishell",
    timelineSummary:
      "Shell UNIX de type Bash développé de A à Z en C.",
    timelineTech: ["C", "Linux", "POSIX"],
    category: "Systems",
    year: "2024",
    role: "Programmeur Système · Binôme",
    status: "1337 · Binôme",
    summary:
      "Réalisé en binôme : un shell Unix gérant l'analyse des commandes, l'exécution des processus, les pipes, redirections et variables d'environnement.",
    description:
      "Conçu en C pour comprendre en profondeur la tokenisation d'un shell POSIX, la gestion des descripteurs de fichiers, le fork de processus et les signaux.",
    architecture:
      "Lexer/parser modulaire alimentant un moteur d'exécution basé sur les appels système POSIX (fork, execve, pipe, dup2, waitpid) et des commandes internes.",
    highlights: [
      "Analyseur lexical et syntaxique gérant guillemets, expansion de variables et pipelines.",
      "Gestion du cycle de vie des processus et descripteurs de fichiers pour redirections et pipes.",
      "Implémentation des commandes built-in essentielles et gestion rigoureuse de la mémoire en C.",
    ],
    metrics: [
      { label: "Langage", value: "C" },
      { label: "Cible", value: "POSIX / Bash" },
      { label: "Cœur", value: "Pipes & Env" },
    ],
    tech: ["C", "Appels POSIX", "Linux", "Parsing Shell", "Gestion de processus"],
    repoUrl: "https://github.com/VICTORxEVO/minishell",
  },
];

export const experienceFr: ExperienceItem[] = [
  {
    id: "1337-education",
    period: "2023 — Présent",
    role: "Développement Informatique — Tronc Commun (Common Core)",
    company: "École 1337 (UM6P)",
    location: "Maroc",
    current: true,
    summary:
      "Cursus d'ingénierie logicielle par projets et apprentissage peer-to-peer (Réseau 42) couvrant la programmation système, les algorithmes, le réseau, la conteneurisation et l'architecture web full-stack.",
    highlights: [
      "Développement de projets systèmes en C et C++98 en équipe, dont un shell similaire à Bash (minishell, binôme) et un serveur HTTP/1.1 concurrent (webserv, équipe de 3).",
      "Conception et déploiement d'infrastructures multi-conteneurs Docker (NGINX, WordPress, MariaDB, Redis).",
      "Réalisation de plateformes web full-stack en TypeScript (Next.js, Express, Prisma, PostgreSQL) et Python (Django, Stripe, tests automatisés).",
      "À la recherche d'un stage PFE de 4 à 6 mois en développement Full-Stack ou Backend avec convention fournie par 1337.",
    ],
    tech: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Python",
      "Django",
      "PostgreSQL",
      "Docker",
      "C / C++",
    ],
  },
];

export const navItemsFr = [
  { id: "about", index: "01", label: "À propos" },
  { id: "projects", index: "02", label: "Projets" },
  { id: "experience", index: "03", label: "Éducation" },
  { id: "contact", index: "04", label: "Contact" },
] as const;
