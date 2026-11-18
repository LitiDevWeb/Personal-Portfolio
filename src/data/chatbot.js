// Base de connaissances du chatbot : réponses prédéfinies, construites à
// partir des données du portfolio pour rester synchronisées avec le CV.
import {
  profile,
  experiences,
  skillGroups,
  projects,
  education,
  languages,
} from "./portfolio";
import { pick } from "../utils/helpers";
import { allCertifications, certificationGroups } from "./certifications";

const bullets = (lines) => lines.map((line) => `• ${line}`).join("\n");

const groupCount = (id) => {
  const group = certificationGroups.find((item) => item.id === id);
  return group ? group.images.length : 0;
};

const experienceAnswer = (lang) =>
  [
    lang === "fr"
      ? `Parcours de ${profile.name} :`
      : `${profile.name}’s background:`,
    "",
    bullets(
      experiences.map(
        (item) =>
          `${item.company} — ${pick(item.role, lang)} (${pick(item.period, lang)})`
      )
    ),
    "",
    pick(experiences[0].summary, lang),
  ].join("\n");

const skillsAnswer = (lang) =>
  [
    lang === "fr" ? "Ses compétences, par domaine :" : "Her skills, by area:",
    "",
    bullets(
      skillGroups.map(
        (group) =>
          `${pick(group.title, lang)} : ${group.items
            .slice(0, 6)
            .map((item) => item.name)
            .join(", ")}`
      )
    ),
  ].join("\n");

const projectsAnswer = (lang) =>
  [
    lang === "fr" ? "Ses projets principaux :" : "Her main projects:",
    "",
    bullets(
      projects.map(
        (project) =>
          `${project.name} (${project.year}) — ${pick(
            project.tagline || project.description,
            lang
          )}`
      )
    ),
    "",
    `${lang === "fr" ? "Code source" : "Source code"} : ${profile.github}`,
  ].join("\n");

const certificationsAnswer = (lang) => {
  const fr = lang === "fr";
  const count = (total, singular, plural) =>
    `${total} ${total > 1 ? plural : singular}`;

  return [
    fr
      ? `${allCertifications.length} certifications et diplômes, répartis en trois familles :`
      : `${allCertifications.length} certifications and degrees, across three families:`,
    "",
    bullets([
      `Meta — ${count(groupCount("meta"), "certification", "certifications")}`,
      `Google — ${count(groupCount("google"), "certification", "certifications")}`,
      fr
        ? `Diplômes et relevés — ${count(
            groupCount("education"),
            "document",
            "documents"
          )}`
        : `Degrees and transcripts — ${count(
            groupCount("education"),
            "document",
            "documents"
          )}`,
    ]),
    "",
    `${fr ? "Formation" : "Education"} : ${education
      .map((item) => `${pick(item.degree, lang)} (${item.level})`)
      .join(" · ")}.`,
    "",
    fr
      ? "Tout est consultable dans la section Certifications du site."
      : "Everything is browsable in the Certifications section of the site.",
  ].join("\n");
};

const languagesAnswer = (lang) =>
  [
    lang === "fr" ? "Langues :" : "Languages:",
    "",
    bullets(
      languages.map(
        (item) => `${pick(item.name, lang)} — ${pick(item.label, lang)}`
      )
    ),
    "",
    lang === "fr"
      ? "Elle travaille au quotidien en français et en anglais, à l’écrit comme à l’oral."
      : "She works daily in French and English, both written and spoken.",
  ].join("\n");

export const chatIntents = [
  {
    id: "profile",
    keywords: [
      "qui es",
      "qui est",
      "profil",
      "presente",
      "presentation",
      "bio",
      "pitch",
      "tu fais",
      "who are you",
      "about you",
      "summary",
      "tell me about",
      "what do you do",
    ],
    answer: {
      fr: `${profile.name} — ${profile.role.fr}, + ${profile.years} ans d’expérience.\n\n${profile.summary.fr}\n\nBasée en ${profile.location.fr}, ${profile.availability.fr.toLowerCase()} pour de nouveaux défis.`,
      en: `${profile.name} — ${profile.role.en}, + ${profile.years} years of experience.\n\n${profile.summary.en}\n\nBased in ${profile.location.en}, ${profile.availability.en.toLowerCase()} for new challenges.`,
    },
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "parcours",
      "carriere",
      "travail",
      "emploi",
      "entreprise",
      "societe",
      "check consulting",
      "invest plus",
      "weddinova",
      "mission",
      "work",
      "career",
      "job",
      "company",
      "employer",
    ],
    answer: {
      fr: experienceAnswer("fr"),
      en: experienceAnswer("en"),
    },
  },
  {
    id: "skills",
    keywords: [
      "competence",
      "stack",
      "technologie",
      "techno",
      "skill",
      "tech",
      "maitrise",
      "langage",
      "framework",
      "java",
      "spring",
      "angular",
      "typescript",
    ],
    answer: {
      fr: skillsAnswer("fr"),
      en: skillsAnswer("en"),
    },
  },
  {
    id: "projects",
    keywords: [
      "projet",
      "realisation",
      "portfolio",
      "application",
      "site",
      "project",
      "code source",
    ],
    answer: {
      fr: projectsAnswer("fr"),
      en: projectsAnswer("en"),
    },
  },
  {
    id: "certifications",
    keywords: [
      "certification",
      "certif",
      "diplome",
      "formation",
      "etude",
      "education",
      "degree",
      "certificate",
      "master",
      "licence",
      "bac",
    ],
    answer: {
      fr: certificationsAnswer("fr"),
      en: certificationsAnswer("en"),
    },
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "contacter",
      "email",
      "mail",
      "telephone",
      "phone",
      "numero",
      "linkedin",
      "github",
      "joindre",
      "ecrire",
      "reach",
      "call",
    ],
    answer: {
      fr: `Pour la joindre :\n\n• E-mail : ${profile.email}\n• Téléphone : ${profile.phone}\n• LinkedIn : ${profile.linkedin}\n• GitHub : ${profile.github}\n\nElle répond généralement sous 24 à 48 h.`,
      en: `How to reach her:\n\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• LinkedIn: ${profile.linkedin}\n• GitHub: ${profile.github}\n\nShe usually replies within 24 to 48 hours.`,
    },
    action: "contact",
  },
  {
    id: "cv",
    keywords: ["cv", "resume", "telecharger", "download", "pdf", "curriculum"],
    answer: {
      fr: "Le CV complet est disponible en PDF, dans la langue du site. Cliquez sur le bouton ci-dessous pour le télécharger.",
      en: "The full CV is available as a PDF, in the language of the site. Use the button below to download it.",
    },
    action: "cv",
  },
  {
    id: "availability",
    keywords: [
      "disponible",
      "disponibilite",
      "availability",
      "available",
      "remote",
      "teletravail",
      "freelance",
      "poste",
      "embauche",
      "recrutement",
      "cdi",
      "cdd",
      "opportunite",
      "open to",
    ],
    answer: {
      fr: `Oui, elle est ${profile.availability.fr.toLowerCase()} pour de nouveaux défis : poste en CDI, mission freelance ou collaboration produit, en ${profile.location.fr} ou en télétravail.`,
      en: `Yes, she is ${profile.availability.en.toLowerCase()} for new challenges: a full-time role, a freelance mission or a product collaboration, in ${profile.location.en} or remote.`,
    },
  },
  {
    id: "location",
    keywords: [
      "ou habite",
      "localisation",
      "ville",
      "pays",
      "france",
      "ile de france",
      "paris",
      "idf",
      "region parisienne",
      "adresse",
      "relocation",
      "demenager",
      "based",
      "where",
    ],
    answer: {
      fr: `Elle est basée en ${profile.location.fr} et travaille aussi bien sur place qu’à distance.`,
      en: `She is based in ${profile.location.en} and works both on site and remotely.`,
    },
  },
  {
    id: "languages",
    keywords: [
      "langue",
      "francais",
      "anglais",
      "language",
      "english",
      "french",
      "niveau",
    ],
    answer: {
      fr: languagesAnswer("fr"),
      en: languagesAnswer("en"),
    },
  },
  {
    id: "soft",
    keywords: [
      "qualite",
      "soft skill",
      "savoir etre",
      "equipe",
      "team",
      "communication",
      "rigueur",
      "autonomie",
      "motivation",
    ],
    answer: {
      fr: "Ses points forts au quotidien : communication sans jargon, rigueur (livrables testés et documentés), autonomie de bout en bout, esprit d’équipe avec les profils produit, QA et DevOps, résolution de problèmes et adaptabilité — Java 17 comme Java 25, monolithe comme microservices.",
      en: "Her day-to-day strengths: jargon-free communication, rigour (tested and documented deliverables), end-to-end ownership, teamwork with product, QA and DevOps people, problem solving and adaptability — Java 17 or Java 25, monolith or microservices.",
    },
  },
  {
    id: "security",
    keywords: [
      "securite",
      "security",
      "keycloak",
      "oauth",
      "oidc",
      "jwt",
      "authentification",
      "auth",
      "rgpd",
    ],
    answer: {
      fr: "La sécurité fait partie de son quotidien : Spring Security, Keycloak, OpenID Connect / OAuth2, JWT, gestion fine des rôles et tests d’intégration pour verrouiller les parcours sensibles.",
      en: "Security is part of her daily work: Spring Security, Keycloak, OpenID Connect / OAuth2, JWT, fine-grained role management and integration tests to lock down sensitive journeys.",
    },
  },
  {
    id: "devops",
    keywords: [
      "devops",
      "docker",
      "kubernetes",
      "jenkins",
      "ci cd",
      "cicd",
      "aws",
      "deploiement",
      "deployment",
      "elk",
      "sonarqube",
      "git",
    ],
    answer: {
      fr: "Côté delivery : Docker, Kubernetes, Jenkins (CI/CD), Git, SonarQube pour la qualité, la stack ELK pour les logs, AWS et DigitalOcean pour l’hébergement.",
      en: "On the delivery side: Docker, Kubernetes, Jenkins (CI/CD), Git, SonarQube for quality, the ELK stack for logs, AWS and DigitalOcean for hosting.",
    },
  },
  {
    id: "data",
    keywords: [
      "base de donnee",
      "database",
      "postgres",
      "mongodb",
      "sql",
      "mongo",
      "donnee",
      "data",
    ],
    answer: {
      fr: "Données : PostgreSQL et MongoDB, SQL avancé, modélisation et optimisation des requêtes, plus Maven et Swagger pour l’outillage des API.",
      en: "Data: PostgreSQL and MongoDB, advanced SQL, data modelling and query tuning, plus Maven and Swagger for API tooling.",
    },
  },
  {
    id: "why",
    keywords: [
      "pourquoi",
      "why",
      "atout",
      "force",
      "valeur",
      "difference",
      "recruter",
      "embaucher",
      "hire",
      "hire her",
    ],
    answer: {
      fr: "Trois raisons concrètes : elle couvre toute la chaîne (API Java / Spring Boot, interfaces Angular, CI/CD, sécurité), elle a fondé et porté un produit de A à Z avec Weddinova, et elle travaille avec une exigence de qualité mesurable (JUnit / Mockito, SonarQube, revues de code).",
      en: "Three concrete reasons: she covers the whole chain (Java / Spring Boot APIs, Angular interfaces, CI/CD, security), she founded and carried a product end to end with Weddinova, and she works with measurable quality standards (JUnit / Mockito, SonarQube, code reviews).",
    },
  },
  {
    id: "greeting",
    keywords: ["bonjour", "salut", "bonsoir", "coucou", "hello", "hi", "hey"],
    answer: {
      fr: "Bonjour 👋 Que voulez-vous savoir ? Parcours, compétences, projets, certifications ou contact — je réponds à partir du CV de Litissia.",
      en: "Hello 👋 What would you like to know? Background, skills, projects, certifications or contact — I answer from Litissia’s CV.",
    },
  },
  {
    id: "thanks",
    keywords: ["merci", "thanks", "thank you", "parfait", "super", "cool"],
    answer: {
      fr: "Avec plaisir ! Pour aller plus loin, le bouton « Télécharger le CV » donne le détail complet, et la section Contact permet de lui écrire directement.",
      en: "You’re welcome! For more detail, the “Download CV” button has the full picture, and the Contact section lets you write to her directly.",
    },
  },
];

export const chatSuggestions = [
  { id: "experience", label: { fr: "Son parcours", en: "Her background" } },
  { id: "skills", label: { fr: "Ses compétences", en: "Her skills" } },
  { id: "projects", label: { fr: "Ses projets", en: "Her projects" } },
  {
    id: "certifications",
    label: { fr: "Ses certifications", en: "Her certifications" },
  },
  { id: "contact", label: { fr: "La contacter", en: "Contact her" } },
  { id: "cv", label: { fr: "Télécharger le CV", en: "Download the CV" } },
];

export const chatCopy = {
  fr: {
    greeting:
      "Bonjour 👋 Je suis l’assistant de Litissia. Posez-moi une question sur son parcours, ses compétences, ses projets ou ses certifications — je réponds à partir de son CV.",
    fallback: `Je n’ai pas de réponse toute prête pour cette question. Essayez « son parcours », « ses compétences », « ses projets », « ses certifications » ou « comment la contacter ». Vous pouvez aussi lui écrire directement : ${profile.email}.`,
  },
  en: {
    greeting:
      "Hello 👋 I’m Litissia’s assistant. Ask me anything about her background, skills, projects or certifications — I answer from her CV.",
    fallback: `I don’t have a ready-made answer for that one. Try “her background”, “her skills”, “her projects”, “her certifications” or “how to contact her”. You can also email her directly: ${profile.email}.`,
  },
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const normalize = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Un mot-clé court doit correspondre à un mot entier, un mot-clé plus long
// peut n'être que le début d'un mot (« competence » → « competences »).
const matches = (query, keyword) => {
  const escaped = escapeRegExp(keyword);
  const pattern =
    keyword.length <= 3 ? `(^|\\s)${escaped}(\\s|$)` : `(^|\\s)${escaped}`;
  return new RegExp(pattern).test(query);
};

export function findIntent(input) {
  const query = normalize(input);
  if (!query) return null;

  let best = null;
  let bestScore = 0;

  chatIntents.forEach((intent) => {
    const score = intent.keywords.reduce(
      (total, keyword) =>
        matches(query, normalize(keyword)) ? total + keyword.length : total,
      0
    );
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  });

  return best;
}

export function getIntent(id) {
  return chatIntents.find((intent) => intent.id === id) || null;
}
