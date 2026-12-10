import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import {
  SiClaude, SiFastapi, SiGit, SiGithub, SiJavascript, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiPhp, SiPostgresql, SiPython, SiReact, SiRedis, SiRedux, SiSass, SiSymfony, SiTailwindcss, SiTypescript,
  SiVercel, SiVuedotjs, SiWordpress,
} from "react-icons/si";

import countriesQuiz from "../public/screenshots/countriesQuizChallenge.png";
import eisenhowerTodo from "../public/screenshots/eisenhowerTodoApp.png";
import studioRary from "../public/screenshots/studioRary.png";

// wide : carte sur toute la largeur de la grille
export const projects: {
  title: string;
  description: string;
  tags: string[];
  image: StaticImageData;
  alt: string; // ce que montre la capture, pour les lecteurs d'écran et les moteurs
  url: string;
  github?: string;
  wide?: boolean;
}[] = [
  {
    title: "Studio Rary",
    description: "Site vitrine multilingue pour un studio d'architecture à Madagascar, livré clé en main.",
    tags: ["WordPress", "Multilingue", "SEO"],
    image: studioRary,
    alt: "Page d'accueil du site Studio Rary : logo, menu et coucher de soleil sur une baie, sous le titre « Studio d'architecture & design d'intérieur »",
    url: "https://studiorary.com/",
    wide: true,
  },
  {
    title: "Eisenhower Todo App",
    description: "Une todo-list enrichie d'une matrice d'Eisenhower.",
    tags: ["React", "Redux Toolkit", "Tailwind"],
    image: eisenhowerTodo,
    alt: "Application Eisenhower Todo : ajout d'une tâche avec curseurs d'importance et d'urgence, et liste de tâches notées sur 10",
    url: "https://todo-app-samyleedev.vercel.app/",
    github: "https://github.com/samyleedev/todo-app",
  },
  {
    title: "Countries Quiz",
    description: "Un petit quiz de géographie, sans droit à l'erreur.",
    tags: ["React", "Sass", "API"],
    image: countriesQuiz,
    alt: "Country Quiz : question « Ottawa is the capital of » avec quatre réponses, la bonne en vert et la mauvaise en rouge",
    url: "https://country-quiz-master-devchallenges.vercel.app/",
    github: "https://github.com/samyleedev/country-quiz-master-devchallenges",
  },
];

export const navLinks = [
  { id: "whoami", label: "Qui suis-je" },
  { id: "conviction", label: "Conviction" },
  { id: "skills", label: "Compétences" },
  { id: "projects", label: "Projets" },
];

export const socials = {
  github: "https://github.com/samyleedev",
  linkedin: "https://www.linkedin.com/in/samyleedev/",
};

export const location = "Ciboure · Pays basque";

// postes affichés par la machine à écrire de l'accueil ; holdMs : temps d'affichage
export const roles = [
  { title: "fullstack.", holdMs: 4800, main: true },
  { title: "front-end.", holdMs: 1600, main: false },
  { title: "back-end.", holdMs: 1600, main: false },
  { title: "assisté IA.", holdMs: 1600, main: false },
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
