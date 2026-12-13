import type { ContactErrorKey } from "../lib/contactSchema";
import { seoDescription, seoTitle } from "../lib/seo";

// Textes du site en français : la référence. en.ts et es.ts doivent avoir exactement la même forme.
export const fr = {
  nav: {
    links: { whoami: "Qui suis-je", conviction: "Conviction", skills: "Compétences", projects: "Projets" },
    contact: "Contact",
    contactCta: "Me contacter",
    backToTop: "Retour en haut",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    location: "Ciboure · Pays basque",
    language: "Langue",
  },
  hero: {
    noteLeft: "Architecture & tests ↘",
    noteRight: "↙ code fiable & maintenable",
    greeting: "Enchanté, moi c'est Samy-Lee",
    srTitle: "Samy-Lee, développeur fullstack au Pays basque",
    prefix: "Développeur",
    // un par poste de utils/data.ts (roles), dans le même ordre
    roles: ["fullstack.", "front-end.", "back-end.", "assisté IA."],
    spec: "ma spécialité ↖",
    intro:
      "Je conçois des applications solides, du besoin au déploiement. L'IA accélère mon travail, le génie logiciel le rend fiable.",
    badge: "Pays basque · Disponible en CDI & freelance",
    cta: "Contactez-moi",
    scroll: "↓ défile",
  },
  scene: { pinTitle: "Je suis basé ici", pinPlace: "Ciboure · Pays basque" },
  about: {
    photoAlt: "Samy-Lee Levy, développeur fullstack au Pays basque",
    photoNote: "c'est moi ↙",
    title: "Qui suis-je ?",
    paragraphs: [
      [
        "Développeur ",
        { b: "fullstack" },
        ", j'interviens sur toute la vie d'un logiciel : comprendre le besoin, concevoir l'architecture, construire, livrer, puis faire évoluer, en gardant toujours en tête l'utilisateur final. Titulaire de deux titres professionnels, en ",
        { b: "développement" },
        " et en ",
        { b: "conception d'applications" },
        ".",
      ],
      [
        "Ce qui me définit, c'est la ",
        { b: "polyvalence" },
        ". Changer de langage, de framework ou de domaine ne me freine pas : les outils passent, les fondamentaux restent. C'est la solution qui s'adapte au besoin, pas l'inverse.",
      ],
      [
        "Basé à Ciboure, je travaille partout au ",
        { b: "Pays basque" },
        ", d'Hendaye à Bayonne en passant par Saint-Jean-de-Luz, Biarritz et Anglet, ou en télétravail. Disponible dès maintenant pour un ",
        { b: "CDI" },
        ", et ouvert aux ",
        { b: "missions freelance" },
        " en parallèle.",
      ],
    ],
    facets: [
      { title: "Toute la chaîne", text: "du recueil du besoin à la mise en production" },
      { title: "Tous les étages", text: "interface, API, données, infrastructure" },
      { title: "Tous les terrains", text: "produits, outils internes, automatisation, intégration d'IA" },
    ],
  },
  conviction: {
    kicker: "Ma conviction",
    titleLine1: "L'IA écrit vite.",
    titleLine2: "Le génie logiciel écrit juste.",
    lead: [
      "Les assistants IA font partie de mon quotidien. Mais pour en tirer le meilleur, il faut savoir ",
      { b: "quoi leur demander" },
      ", puis ",
      { b: "lire, juger et corriger" },
      " ce qu'ils produisent. Plus le code s'écrit vite, plus les fondamentaux comptent.",
    ],
    pillars: [
      {
        title: "Concevoir",
        text: "Architecture, modélisation des données, découpage en modules. Penser le système avant d'écrire la première ligne.",
      },
      {
        title: "Vérifier",
        text: "Tests, typage strict, revue de code. Chaque ligne générée est relue comme si je l'avais écrite moi-même.",
      },
      {
        title: "Maîtriser les fondamentaux",
        text: "Algorithmique, bases de données, réseaux, systèmes. Les bases qui permettent de juger une solution, pas seulement de l'obtenir.",
      },
      {
        title: "Partir du besoin",
        text: "Comprendre ce que l'utilisateur attend avant de choisir une solution. La technique est un moyen, pas une fin.",
      },
    ],
  },
  skills: {
    kicker: "Boîte à outils",
    titleLine1: "Des outils variés,",
    titleLine2: "choisis pour le besoin.",
    // une par catégorie de utils/data.ts (techCategories), dans le même ordre
    categories: { front: "Front-end", back: "Back-end", data: "Données", tools: "Outils & IA" },
  },
  keywords: {
    label: "Mes priorités",
    rows: [
      ["Architecture", "Besoin", "Tests", "Expérience", "Clean code", "Fiabilité", "Sécurité", "Typage"],
      ["Algorithmique", "Simplicité", "Design patterns", "Revue de code", "Itération", "CI/CD", "Performance"],
    ] as [string[], string[]],
  },
  projects: {
    title: "Mes projets",
    soonTitle: "Bientôt ici",
    soonText: "Je prépare une sélection de projets. Revenez bientôt !",
  },
  contact: {
    title: "On en parle ?",
    lead: "Mon profil vous intéresse ? Écrivez-moi, je réponds vite.",
  },
  form: {
    name: "Nom",
    email: "Email",
    message: "Votre message",
    messagePlaceholder: "Votre message…",
    send: "Envoyer",
    sending: "Envoi…",
    sent: "Merci, votre message est parti.",
    sendFailed: "Le message n'a pas pu partir, réessayez.",
    captchaDown: "La vérification anti-robot est indisponible : rechargez la page ou désactivez le bloqueur.",
    // message affiché selon la réponse de /api/contact
    failures: { 403: "Vérification expirée, réessayez.", 429: "Trop d'envois, réessayez plus tard." },
    errors: {
      required: "Ce champ est requis.",
      nameTooLong: "100 caractères maximum.",
      emailInvalid: "L'adresse email est invalide.",
      emailTooLong: "Adresse trop longue.",
      messageTooShort: "Votre message est un peu court (10 caractères minimum).",
      messageTooLong: "4000 caractères maximum.",
    } satisfies Record<ContactErrorKey, string>,
  },
  // /, la seule version référencée : titre et description restent ceux de lib/seo.ts
  seo: {
    title: seoTitle,
    description: seoDescription,
    ogImageAlt: "Samy-Lee, développeur fullstack au Pays basque, disponible en CDI et freelance",
    ogLocale: "fr_FR",
  },
};
