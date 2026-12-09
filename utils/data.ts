import type { IconType } from "react-icons";
import {
  SiClaude, SiFastapi, SiGit, SiGithub, SiJavascript, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiPhp, SiPostgresql, SiPython, SiReact, SiRedis, SiRedux, SiSass, SiSymfony, SiTailwindcss, SiTypescript,
  SiVercel, SiVuedotjs, SiWordpress,
} from "react-icons/si";

export const projects = [
  {
    id: 1,
    title: "Eisenhower Todo App",
    image: "../screenshots/eisenhowerTodoApp.png",
    description:
      "Voyez en un clin d'oeil vos tâches à prioriser, à planifier, voire à purement et simplement abandonner avec cette TodoApp enrichie d'une matrice d'Eisenhower. Soyez plus organisé que jamais !",
    type: "frontend",
    tags: [
      "React",
      "Redux-Toolkit",
      "Persistance des données",
      "Tailwind CSS",
      "Responsive",
    ],
    url: "https://todo-app-samyleedev.vercel.app/",
    github: "https://github.com/samyleedev/todo-app",
  },
  {
    id: 2,
    title: "Countries Quiz Challenge",
    image: "../screenshots/countriesQuizChallenge.png",
    description:
      "Testez vos connaissances géographiques avec cet élégant petit quiz. Attention, vous n'aurez pas le droit à l'erreur ! Ceci est ma solution au challenge proposé par devchallenges.io.",
    type: "frontend",
    tags: [
      "React",
      "Redux-Toolkit",
      "Sass",
      "Responsive",
      "API",
      "Intégration",
      "Challenge",
    ],
    url: "https://country-quiz-master-devchallenges.vercel.app/",
    github: "https://github.com/samyleedev/country-quiz-master-devchallenges",
  },
  {
    id: 3,
    title: "Studio Rary",
    image: "../screenshots/studioRary.png",
    description:
      "Site vitrine/portfolio remis clé en main pour Studio Rary, un studio d'architecture et de design d'intérieur basé à Madagascar. Réalisé avec WordPress à partir des maquettes fournies par le client, le site est multilingue (malgache, français, anglais) et, bien sûr, entièrement responsive.",
    type: "wordpress",
    tags: [
      "Wordpress",
      "Elementor",
      "Multilingue",
      "SEO",
      "Responsive",
    ],
    url: "https://studiorary.com/",
  },
];

export const navLinks = [
  { id: "whoami", label: "Qui suis-je" },
  { id: "conviction", label: "Conviction" },
  { id: "skills", label: "Compétences" },
  { id: "projects", label: "Projets" },
];

// un lien à null n'est pas affiché (LinkedIn : URL à fournir)
export const socials: { github: string; linkedin: string | null } = {
  github: "https://github.com/samyleedev",
  linkedin: null,
};

export const location = "Ciboure · Pays basque";

// postes affichés par la machine à écrire de l'accueil ; holdMs : temps d'affichage
export const roles = [
  { title: "fullstack.", holdMs: 4800, main: true },
  { title: "front-end.", holdMs: 1600, main: false },
  { title: "back-end.", holdMs: 1600, main: false },
];

export const facets = [
  { title: "Toute la chaîne", text: "du recueil du besoin à la mise en production" },
  { title: "Tous les étages", text: "interface, API, données, infrastructure" },
  { title: "Tous les terrains", text: "produits, outils internes, automatisation, intégration d'IA" },
];

export const pillars = [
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
];

// color : couleur de la marque au survol (blanc pour les marques sombres, illisibles sur fond noir)
type Tech = { label: string; Icon: IconType; color: string };

export const techCategories: { name: string; items: Tech[] }[] = [
  {
    name: "Front-end",
    items: [
      { label: "React", Icon: SiReact, color: "#61dafb" },
      { label: "Next.js", Icon: SiNextdotjs, color: "#fff" },
      { label: "Vue.js", Icon: SiVuedotjs, color: "#4fc08d" },
      { label: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { label: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06b6d4" },
      { label: "Redux", Icon: SiRedux, color: "#764abc" },
      { label: "Sass", Icon: SiSass, color: "#cc6699" },
    ],
  },
  {
    name: "Back-end",
    items: [
      { label: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" },
      { label: "NestJS", Icon: SiNestjs, color: "#e0234e" },
      { label: "Python", Icon: SiPython, color: "#3776ab" },
      { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { label: "PHP", Icon: SiPhp, color: "#777bb4" },
      { label: "Symfony", Icon: SiSymfony, color: "#fff" },
    ],
  },
  {
    name: "Données",
    items: [
      { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
      { label: "MySQL", Icon: SiMysql, color: "#4479a1" },
      { label: "MongoDB", Icon: SiMongodb, color: "#47a248" },
      { label: "Redis", Icon: SiRedis, color: "#ff4438" },
    ],
  },
  {
    name: "Outils & IA",
    items: [
      { label: "Git", Icon: SiGit, color: "#f05032" },
      { label: "GitHub", Icon: SiGithub, color: "#fff" },
      { label: "Vercel", Icon: SiVercel, color: "#fff" },
      { label: "WordPress", Icon: SiWordpress, color: "#fff" },
      { label: "Claude Code", Icon: SiClaude, color: "#d97757" },
    ],
  },
];

export const keywordRows: [string[], string[]] = [
  ["Architecture", "Besoin", "Tests", "Expérience", "Clean code", "Fiabilité", "Sécurité", "Typage"],
  ["Algorithmique", "Simplicité", "Design patterns", "Revue de code", "Itération", "CI/CD", "Performance"],
];
