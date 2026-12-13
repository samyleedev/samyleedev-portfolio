import type { Messages } from ".";

export const en = {
  nav: {
    links: { whoami: "About me", conviction: "Conviction", skills: "Skills", projects: "Projects" },
    contact: "Contact",
    contactCta: "Contact me",
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    location: "Ciboure · Basque Country",
    language: "Language",
  },
  hero: {
    noteLeft: "Architecture & tests ↘",
    noteRight: "↙ reliable, maintainable code",
    greeting: "Hi, I'm Samy-Lee",
    srTitle: "Samy-Lee, fullstack developer in the Basque Country",
    prefix: "Developer",
    roles: ["fullstack.", "front-end.", "back-end.", "AI-assisted."],
    spec: "my specialty ↖",
    intro:
      "I build solid applications, from requirements to deployment. AI speeds up my work, software engineering makes it reliable.",
    badge: "Basque Country · Open to full-time & freelance",
    cta: "Contact me",
    scroll: "↓ scroll",
  },
  scene: { pinTitle: "I'm based here", pinPlace: "Ciboure · Basque Country" },
} satisfies Messages;
