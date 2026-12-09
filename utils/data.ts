export const technologies = [
  {
    title: "React",
    logo: "../logo_technologies/react.png",
  },
  {
    title: "Node.js",
    logo: "../logo_technologies/nodejs.png",
  },
  {
    title: "Nest.js",
    logo: "../logo_technologies/nest.png",
  },
  {
    title: "Next.js",
    logo: "../logo_technologies/nextjs.png",
  },
  {
    title: "HTML",
    logo: "../logo_technologies/html.png",
  },
  {
    title: "CSS",
    logo: "../logo_technologies/css.png",
  },
  {
    title: "Tailwind CSS",
    logo: "../logo_technologies/tailwind.png",
  },
  {
    title: "SASS",
    logo: "../logo_technologies/sass.png",
  },
  {
    title: "Redux",
    logo: "../logo_technologies/redux.png",
  },
  {
    title: "SQL",
    logo: "../logo_technologies/sql.png",
  },
  {
    title: "MySQL",
    logo: "../logo_technologies/mysql.png",
  },
  {
    title: "PostgreSQL",
    logo: "../logo_technologies/postgresql.png",
  },
  {
    title: "MongoDB",
    logo: "../logo_technologies/mongodb.png",
  },
  {
    title: "Javascript",
    logo: "../logo_technologies/javascript.png",
  },
  {
    title: "Typescript",
    logo: "../logo_technologies/typescript.png",
  },
];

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
