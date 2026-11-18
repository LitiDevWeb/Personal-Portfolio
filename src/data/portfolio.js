export const profile = {
  name: "Litissia Hadjout",
  firstName: "Litissia",
  lastName: "Hadjout",
  initials: "LH",
  role: {
    fr: "Développeuse Full Stack Java / Angular",
    en: "Full Stack Java / Angular Developer",
  },
  shortRole: {
    fr: "Développeuse Full Stack",
    en: "Full Stack Developer",
  },
  tagline: {
    fr: "Des plateformes robustes, sécurisées et pensées pour durer.",
    en: "Robust, secure platforms built to last.",
  },
  location: {
    fr: "France",
    en: "France",
  },
  email: "litissia.hadjout@gmail.com",
  phone: "+33 6 18 36 86 68",
  phoneHref: "tel:+33618368668",
  linkedin: "https://www.linkedin.com/in/litissia-hadjout/",
  github: "https://github.com/LitiDevWeb",
  years: 4,
  availability: { fr: "Disponible", en: "Available" },
  heroRoles: {
    fr: [
      "Développeuse Full Stack",
      "Java · Spring Boot · Angular",
      "Fondatrice de Devnova & Weddinova",
      "Architecture microservices",
    ],
    en: [
      "Full Stack Developer",
      "Java · Spring Boot · Angular",
      "Founder of Devnova & Weddinova",
      "Microservices architecture",
    ],
  },
  summary: {
    fr: "Développeuse full stack avec + 4 ans d’expérience, spécialisée Java (17 à 25), Spring Boot et Angular. J’ai fondé Weddinova, une marketplace événementielle multilingue, avant de rejoindre Check Consulting pour développer Invest Plus, une plateforme de suivi d’investissements SCPI. J’aime les architectures propres, la sécurité, la qualité logicielle et les interfaces qui vont droit au but.",
    en: "Full stack developer with + 4 years of experience, specialised in Java (17 to 25), Spring Boot and Angular. I founded Weddinova, a multilingual event marketplace, then joined Check Consulting to build Invest Plus, a SCPI investment tracking platform. I care about clean architecture, security, software quality and interfaces that get straight to the point.",
  },
  stack: [
    "Java",
    "Spring Boot",
    "Angular",
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "Jenkins",
    "JUnit",
    "Git",
  ],
};

export const stats = [
  {
    value: "+4",
    label: { fr: "années d’expérience", en: "years of experience" },
  },
  {
    value: "+6",
    label: { fr: "plateformes métier", en: "business platforms" },
  },
  {
    value: "+15",
    label: { fr: "technologies maîtrisées", en: "technologies used" },
  },
  {
    value: "29",
    label: { fr: "certifications & diplômes", en: "certifications & degrees" },
  },
];
export const experiences = [
  {
    id: "check-consulting",
    company: "Check Consulting",
    role: {
      fr: "Développeuse Full Stack Java / Angular",
      en: "Full Stack Java / Angular Developer",
    },
    period: { fr: "Oct. 2023 — Nov. 2026", en: "Oct 2023 — Nov 2026" },
    project: "Invest Plus",
    projectLabel: {
      fr: "Plateforme de suivi d’investissements SCPI",
      en: "SCPI investment tracking platform",
    },
    summary: {
      fr: "Développement et sécurisation d’une plateforme de suivi d’investissements SCPI, de l’API aux interfaces Angular, dans un contexte où la fiabilité des données est critique.",
      en: "Building and securing a SCPI investment tracking platform, from the API to the Angular interfaces, in a context where data reliability is critical.",
    },
    achievements: {
      fr: [
        "Conception et développement de microservices Java 17 à 25 avec Spring Boot, exposés via des API REST documentées.",
        "Mise en place de l’authentification et de l’autorisation avec Spring Security, OpenID Connect et Keycloak.",
        "Développement d’interfaces Angular réactives pour le suivi des portefeuilles et des souscriptions SCPI.",
        "Écriture de tests unitaires et d’intégration avec JUnit et Mockito, et suivi de la qualité via SonarQube.",
        "Automatisation des builds et des déploiements avec Jenkins, conteneurisation des services avec Docker.",
        "Optimisation des requêtes SQL et des performances sur PostgreSQL et MongoDB.",
        "Centralisation et exploitation des logs avec la stack ELK (Elasticsearch, Logstash, Kibana).",
        "Collaboration en méthode Agile Scrum avec les équipes produit, QA et DevOps.",
      ],
      en: [
        "Designed and built Java 17 to 25 microservices with Spring Boot, exposed through documented REST APIs.",
        "Implemented authentication and authorisation with Spring Security, OpenID Connect and Keycloak.",
        "Built reactive Angular interfaces for tracking SCPI portfolios and subscriptions.",
        "Wrote unit and integration tests with JUnit and Mockito, and monitored quality with SonarQube.",
        "Automated builds and deployments with Jenkins, and containerised services with Docker.",
        "Tuned SQL queries and performance on PostgreSQL and MongoDB.",
        "Centralised and analysed logs with the ELK stack (Elasticsearch, Logstash, Kibana).",
        "Worked in Agile Scrum with product, QA and DevOps teams.",
      ],
    },
    stack: [
      "Java 17 → 25",
      "Spring Boot",
      "Spring Security",
      "Keycloak",
      "Angular",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Jenkins",
      "SonarQube",
      "ELK",
      "JUnit",
      "Mockito",
    ],
    tag: { fr: "Mission client", en: "Client mission" },
  },
  {
    id: "weddinova",
    company: "Weddinova",
    role: {
      fr: "Fondatrice & Développeuse Full Stack",
      en: "Founder & Full Stack Developer",
    },
    period: { fr: "Sept. 2022 — Oct. 2023", en: "Sep 2022 — Oct 2023" },
    project: "Weddinova",
    projectLabel: {
      fr: "Marketplace de prestataires événementiels",
      en: "Event provider marketplace",
    },
    summary: {
      fr: "Création de A à Z d’une marketplace mettant en relation futurs mariés et prestataires événementiels, avec une expérience multilingue et responsive.",
      en: "Built a marketplace from scratch connecting future couples with event providers, with a multilingual and responsive experience.",
    },
    achievements: {
      fr: [
        "Conception du produit, du modèle de données et de l’architecture de la plateforme.",
        "Développement des API REST avec Java et Spring Boot : prestataires, réservations, avis.",
        "Création des interfaces Angular responsives et multilingues.",
        "Sécurisation des parcours utilisateurs avec JWT : authentification et gestion des rôles.",
        "Intégration de la géolocalisation Mapbox pour la recherche de prestataires à proximité.",
        "Modélisation et optimisation de la base PostgreSQL, conteneurisation avec Docker.",
        "Pilotage du projet de la conception au déploiement, en autonomie.",
      ],
      en: [
        "Defined the product, data model and platform architecture.",
        "Built REST APIs with Java and Spring Boot: providers, bookings and reviews.",
        "Created responsive, multilingual Angular interfaces.",
        "Secured user journeys with JWT authentication and role management.",
        "Integrated Mapbox geolocation to find nearby providers.",
        "Modelled and optimised the PostgreSQL database, containerised with Docker.",
        "Led the project end to end, from design to deployment, independently.",
      ],
    },
    stack: [
      "Java",
      "Spring Boot",
      "Angular",
      "TypeScript",
      "JWT",
      "Mapbox",
      "PostgreSQL",
      "Docker",
      "REST API",
    ],
    tag: { fr: "Produit fondé", en: "Founded product" },
  },
];
export const skillGroups = [
  {
    id: "backend",
    icon: "server",
    title: { fr: "Backend", en: "Backend" },
    description: {
      fr: "Des API solides, testées et documentées.",
      en: "Solid, tested and documented APIs.",
    },
    items: [
      { name: "Java 17 → 25", level: 95 },
      { name: "Spring Boot", level: 93 },
      { name: "Spring Security", level: 88 },
      { name: "Hibernate / JPA", level: 90 },
      { name: "API REST", level: 92 },
      { name: "Microservices", level: 88 },
      { name: "JUnit / Mockito", level: 85 },
    ],
  },
  {
    id: "frontend",
    icon: "layout",
    title: { fr: "Frontend", en: "Frontend" },
    description: {
      fr: "Des interfaces Angular claires et accessibles.",
      en: "Clear, accessible Angular interfaces.",
    },
    items: [
      { name: "Angular", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Responsive design", level: 90 },
    ],
  },
  {
    id: "devops",
    icon: "cloud",
    title: { fr: "DevOps & Cloud", en: "DevOps & Cloud" },
    description: {
      fr: "Du commit au déploiement, sans friction.",
      en: "From commit to deployment, without friction.",
    },
    items: [
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 78 },
      { name: "Jenkins", level: 85 },
      { name: "Git", level: 92 },
      { name: "AWS", level: 75 },
      { name: "DigitalOcean", level: 78 },
      { name: "ELK", level: 82 },
      { name: "SonarQube", level: 85 },
    ],
  },
  {
    id: "data",
    icon: "shield",
    title: { fr: "Données & Sécurité", en: "Data & Security" },
    description: {
      fr: "Des données fiables, des accès maîtrisés.",
      en: "Reliable data, controlled access.",
    },
    items: [
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 80 },
      { name: "SQL", level: 90 },
      { name: "Keycloak", level: 88 },
      { name: "OAuth2 / OIDC", level: 88 },
      { name: "Maven", level: 90 },
      { name: "Swagger", level: 85 },
    ],
  },
];

export const softSkills = [
  {
    icon: "message",
    title: { fr: "Communication", en: "Communication" },
    text: {
      fr: "Expliquer des choix techniques sans jargon.",
      en: "Explaining technical decisions without jargon.",
    },
  },
  {
    icon: "target",
    title: { fr: "Rigueur", en: "Rigour" },
    text: {
      fr: "Des livrables testés, documentés et relus.",
      en: "Tested, documented and reviewed deliverables.",
    },
  },
  {
    icon: "compass",
    title: { fr: "Autonomie", en: "Autonomy" },
    text: {
      fr: "Porter un sujet de bout en bout.",
      en: "Owning a topic from start to finish.",
    },
  },
  {
    icon: "users",
    title: { fr: "Esprit d’équipe", en: "Teamwork" },
    text: {
      fr: "À l’aise avec les équipes produit, QA et DevOps.",
      en: "Comfortable with product, QA and DevOps teams.",
    },
  },
  {
    icon: "lightbulb",
    title: { fr: "Résolution de problèmes", en: "Problem solving" },
    text: {
      fr: "Comprendre la cause avant de corriger.",
      en: "Understanding the cause before fixing it.",
    },
  },
  {
    icon: "refresh",
    title: { fr: "Adaptabilité", en: "Adaptability" },
    text: {
      fr: "Java 17 comme Java 25, monolithe comme microservices.",
      en: "Java 17 or Java 25, monolith or microservices.",
    },
  },
];

export const education = [
  {
    id: "master",
    degree: {
      fr: "Master en Informatique",
      en: "Master’s degree in Computer Science",
    },
    field: {
      fr: "Ingénierie des systèmes d’information",
      en: "Information systems engineering",
    },
    level: "Bac+5",
    description: {
      fr: "Architecture logicielle, bases de données avancées, systèmes d’information et gestion de projet.",
      en: "Software architecture, advanced databases, information systems and project management.",
    },
  },
  {
    id: "licence",
    degree: {
      fr: "Licence en Informatique",
      en: "Bachelor’s degree in Computer Science",
    },
    field: {
      fr: "Systèmes d’information",
      en: "Information systems",
    },
    level: "Bac+3",
    description: {
      fr: "Fondamentaux du génie logiciel, programmation orientée objet, réseaux et bases de données.",
      en: "Software engineering fundamentals, object-oriented programming, networks and databases.",
    },
  },
];

export const languages = [
  {
    name: { fr: "Français", en: "French" },
    level: 5,
    label: { fr: "Courant", en: "Fluent" },
  },
  {
    name: { fr: "Anglais", en: "English" },
    level: 4,
    label: { fr: "Avancé", en: "Advanced" },
  },
];
export const projects = [
  {
    id: "invest-plus",
    featured: true,
    category: "professional",
    name: "Invest Plus",
    year: "2023 — 2026",
    alt: {
      fr: "Aperçu du tableau de bord Invest Plus",
      en: "Preview of the Invest Plus dashboard",
    },
    role: {
      fr: "Développeuse full stack",
      en: "Full stack developer",
    },
    tagline: {
      fr: "Le suivi d’investissements SCPI, sécurisé de bout en bout.",
      en: "SCPI investment tracking, secured end to end.",
    },
    description: {
      fr: "Plateforme métier permettant de suivre portefeuilles et souscriptions SCPI. Microservices Spring Boot, authentification Keycloak, interfaces Angular et chaîne CI/CD complète.",
      en: "A business platform for tracking SCPI portfolios and subscriptions. Spring Boot microservices, Keycloak authentication, Angular interfaces and a full CI/CD pipeline.",
    },
    highlights: {
      fr: [
        "Microservices Java 17 → 25",
        "SSO et gestion des rôles avec Keycloak / OIDC",
        "CI/CD Jenkins, qualité SonarQube, logs ELK",
      ],
      en: [
        "Java 17 → 25 microservices",
        "SSO and role management with Keycloak / OIDC",
        "Jenkins CI/CD, SonarQube quality, ELK logs",
      ],
    },
    stack: [
      "Java 17 → 25",
      "Spring Boot",
      "Spring Security",
      "Keycloak",
      "Angular",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Jenkins",
      "ELK",
    ],
    visual: "investplus",
    link: null,
  },
  {
    id: "weddinova",
    featured: true,
    category: "professional",
    name: "Weddinova",
    year: "2022 — 2023",
    alt: {
      fr: "Aperçu de l’interface Weddinova",
      en: "Preview of the Weddinova interface",
    },
    role: {
      fr: "Fondatrice & développeuse full stack",
      en: "Founder & full stack developer",
    },
    tagline: {
      fr: "La marketplace qui connecte les futurs mariés aux meilleurs prestataires événementiels.",
      en: "The marketplace connecting couples with the best event providers.",
    },
    description: {
      fr: "Plateforme multilingue de mise en relation : recherche géolocalisée, profils prestataires, réservations et avis. J’ai porté le produit de la conception au déploiement, en passant par l’architecture et le développement.",
      en: "A multilingual marketplace: geolocated search, provider profiles, bookings and reviews. I carried the product from design to deployment, including architecture and development.",
    },
    highlights: {
      fr: [
        "Recherche géolocalisée avec Mapbox",
        "Parcours sécurisés avec JWT",
        "Interfaces Angular multilingues et responsive",
      ],
      en: [
        "Geolocated search with Mapbox",
        "JWT-secured user journeys",
        "Multilingual, responsive Angular interfaces",
      ],
    },
    stack: [
      "Java",
      "Spring Boot",
      "Angular",
      "TypeScript",
      "JWT",
      "Mapbox",
      "PostgreSQL",
      "Docker",
    ],
    visual: "weddinova",
    link: "https://weddinova.com/",
    linkLabel: { fr: "Site web", en: "Website" },
    linkIcon: "globe",
  },
  {
    id: "vula",
    featured: true,
    category: "professional",
    name: "Projet Vula",
    context: { fr: "Assa Associates", en: "Assa Associates" },
    alt: {
      fr: "Aperçu de l’interface Salesforce du projet Vula",
      en: "Preview of the Vula project Salesforce interface",
    },
    role: {
      fr: "Développeuse Salesforce",
      en: "Salesforce Developer",
    },
    tagline: {
      fr: "Plateforme de vérification d’éligibilité auprès des opérateurs.",
      en: "Eligibility verification platform across operators.",
    },
    description: {
      fr: "Participation à l’étude de faisabilité technique et au développement d’une solution Salesforce permettant de vérifier l’éligibilité des utilisateurs auprès de différents opérateurs. Le projet s’appuie sur des composants Salesforce personnalisés et l’intégration de services externes, notamment pour les fonctionnalités de géolocalisation.",
      en: "Took part in the technical feasibility study and in the development of a Salesforce solution that verifies user eligibility across several operators. The project relies on custom Salesforce components and on integrations with external services, notably for geolocation features.",
    },
    highlights: {
      fr: [
        "Réalisation de l’étude de faisabilité et contribution au choix de la stack technique.",
        "Développement de composants Lightning Web Components (LWC) pour concevoir des interfaces Salesforce interactives et personnalisées.",
        "Développement et maintenance de pages Visualforce.",
        "Développement avec Apex pour la gestion de la logique métier Salesforce.",
        "Intégration et consommation d’API REST pour assurer la communication avec des services externes.",
        "Exploitation de Google Maps API pour les fonctionnalités de cartographie et de géolocalisation.",
        "Gestion des échanges et de la synchronisation des données entre Salesforce et les systèmes externes.",
        "Contribution au développement des fonctionnalités métier liées à la vérification d’éligibilité auprès des opérateurs.",
      ],
      en: [
        "Ran the technical feasibility study and contributed to the technology stack selection.",
        "Lightning Web Components (LWC) built for interactive, custom Salesforce interfaces.",
        "Development and maintenance of Visualforce pages.",
        "Apex development to implement Salesforce business logic.",
        "REST API integration and consumption to communicate with external services.",
        "Google Maps API used for mapping and geolocation features.",
        "Data exchange and synchronisation between Salesforce and external systems.",
        "Business features built around operator eligibility verification.",
      ],
    },
    stack: [
      "Salesforce",
      "Apex",
      "Lightning Web Components (LWC)",
      "Visualforce",
      "JavaScript",
      "REST API",
      "Google Maps API",
    ],
    visual: "vula",
    link: null,
  },
  {
    id: "careline",
    featured: true,
    category: "academic",
    name: "Careline",
    alt: {
      fr: "Aperçu de l’interface de téléconsultation Careline",
      en: "Preview of the Careline teleconsultation interface",
    },
    role: {
      fr: "Développeuse Full Stack — projet de fin d’études",
      en: "Full Stack Developer — final-year project",
    },
    tagline: {
      fr: "Plateforme de téléconsultation médicale conçue et développée de A à Z.",
      en: "Medical teleconsultation platform designed and built from scratch.",
    },
    description: {
      fr: "Conception et développement de A à Z d’une plateforme de téléconsultation médicale visant à faciliter l’accès aux soins. Développée entièrement de zéro, la solution intègre un système de visioconférence en temps réel basé sur WebRTC et Socket.IO, sans recours à une API externe de visioconférence.",
      en: "End-to-end design and development of a medical teleconsultation platform built to make healthcare more accessible. Developed entirely from scratch, the solution includes a real-time video conferencing system based on WebRTC and Socket.IO, with no third-party video API.",
    },
    highlights: {
      fr: [
        "Conception de l’architecture technique et modélisation de la base de données.",
        "Développement des interfaces utilisateur dynamiques et responsives avec React et JavaScript.",
        "Implémentation d’un système de visioconférence en temps réel avec WebRTC et Socket.IO.",
        "Développement des fonctionnalités de communication entre les utilisateurs.",
        "Intégration de cartes interactives et de fonctionnalités de géolocalisation avec Leaflet.",
        "Conception des schémas de données et gestion de la base PostgreSQL avec Prisma ORM.",
        "Développement d’une solution intégrée en privilégiant la simplicité, l’accessibilité et l’expérience utilisateur.",
        "Application de la méthodologie Agile Scrum pour organiser le développement et adapter les fonctionnalités aux besoins du projet.",
      ],
      en: [
        "Technical architecture design and database modelling.",
        "Dynamic, responsive user interfaces built with React and JavaScript.",
        "Real-time video conferencing system implemented with WebRTC and Socket.IO.",
        "Communication features between users.",
        "Interactive maps and geolocation features integrated with Leaflet.",
        "Data schema design and PostgreSQL database management with Prisma ORM.",
        "An integrated solution focused on simplicity, accessibility and user experience.",
        "Agile Scrum methodology used to organise development and adapt features to the project’s needs.",
      ],
    },
    stack: [
      "JavaScript",
      "React",
      "WebRTC",
      "Socket.IO",
      "Leaflet",
      "Prisma ORM",
      "PostgreSQL",
      "Agile Scrum",
    ],
    visual: "careline",
    link: null,
    note: { fr: "Projet académique — code privé", en: "Academic project — private code" },
  },
  {
    id: "fennec",
    featured: true,
    category: "professional",
    name: "Fennec Restoration & Remodeling",
    context: { fr: "Projet web", en: "Web project" },
    alt: {
      fr: "Aperçu du site web Fennec Restoration & Remodeling",
      en: "Preview of the Fennec Restoration & Remodeling website",
    },
    role: {
      fr: "Développeuse Full Stack",
      en: "Full Stack Developer",
    },
    tagline: {
      fr: "Site web professionnel pour une entreprise de restauration et de rénovation immobilière.",
      en: "Professional website for a restoration and remodeling company.",
    },
    description: {
      fr: "Développement d’une solution web destinée à présenter les services de l’entreprise, valoriser ses prestations et faciliter les interactions avec ses clients. Le projet comprend également le développement d’API dédiées à la gestion des disponibilités et du calendrier de l’entreprise.",
      en: "Development of a web solution designed to present the company’s services, showcase its work and make it easier for clients to get in touch. The project also includes dedicated APIs to manage the company’s availability and calendar.",
    },
    highlights: {
      fr: [
        "Développement du site web professionnel et des interfaces de présentation des services.",
        "Mise en valeur des prestations de restauration, de rénovation et de remodelage.",
        "Conception et développement d’API pour gérer les disponibilités de l’entreprise.",
        "Développement des fonctionnalités de gestion et de consultation du calendrier.",
        "Gestion des échanges de données entre les interfaces web et les API.",
        "Contribution à la digitalisation des processus de gestion des disponibilités et de prise de contact.",
      ],
      en: [
        "Development of the professional website and of the service presentation interfaces.",
        "Showcasing the company’s restoration, renovation and remodeling work.",
        "Design and development of APIs to manage the company’s availability.",
        "Calendar management and consultation features.",
        "Data exchange between the web interfaces and the APIs.",
        "Contributed to digitising availability management and contact request processes.",
      ],
    },
    stack: ["Next.js", "React", "JavaScript", "REST API"],
    visual: "fennec",
    link: "https://fennecrestoration.com/",
    linkLabel: { fr: "Site web", en: "Website" },
    linkIcon: "globe",
  },
  {
    id: "auctions",
    featured: true,
    category: "academic",
    name: "Auctions Website",
    year: "2022",
    alt: {
      fr: "Aperçu de l’interface du site d’enchères Auctions",
      en: "Preview of the Auctions bidding website interface",
    },
    role: {
      fr: "Développeuse Full Stack — projet académique",
      en: "Full Stack Developer — academic project",
    },
    tagline: {
      fr: "Site d’enchères en ligne développé avec Python et Django.",
      en: "Online auction platform built with Python and Django.",
    },
    description: {
      fr: "Site d’enchères en Python / Django : comptes utilisateurs, annonces, offres et suivi des ventes. Les utilisateurs parcourent les annonces par catégorie, suivent leurs enchères favorites et gèrent leurs propres ventes depuis un espace dédié.",
      en: "Python / Django auction site: user accounts, listings, bids and sales tracking. Users browse listings by category, follow their favourite auctions and manage their own sales from a dedicated area.",
    },
    highlights: {
      fr: [
        "Gestion des comptes utilisateurs et de l’authentification.",
        "Création, catégorisation et mise en ligne des annonces.",
        "Système d’offres et suivi des ventes en cours.",
        "Liste de suivi (watchlist) pour retrouver les annonces favorites.",
      ],
      en: [
        "User accounts and authentication management.",
        "Listing creation, categorisation and publishing.",
        "Bidding system and tracking of active sales.",
        "Watchlist to keep track of favourite listings.",
      ],
    },
    stack: ["Python", "Django", "SQLite"],
    visual: "auctions",
    link: "https://github.com/LitiDevWeb/Commerce_Project2",
    linkLabel: { fr: "Code source", en: "Source code" },
    linkIcon: "github",
  },
];



