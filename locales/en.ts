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
    prefix: "I'm a",
    roles: ["fullstack dev.", "front-end dev.", "back-end dev.", "AI-savvy dev."],
    spec: "my specialty ↖",
    intro:
      "I build solid applications, from requirements to deployment. AI speeds up my work, software engineering makes it reliable.",
    badge: "Basque Country · Open to full-time & freelance",
    cta: "Contact me",
    scroll: "↓ scroll",
  },
  scene: { pinTitle: "I'm based here", pinPlace: "Ciboure · Basque Country" },
  about: {
    photoAlt: "Samy-Lee Levy, fullstack developer in the Basque Country",
    photoNote: "that's me ↙",
    title: "Who am I?",
    paragraphs: [
      [
        "As a ",
        { b: "fullstack" },
        " developer, I work across the whole life of a piece of software: understanding the need, designing the architecture, building, shipping, then evolving it, always with the end user in mind. I hold two French professional qualifications, in ",
        { b: "software development" },
        " and ",
        { b: "application design" },
        ".",
      ],
      [
        "What defines me is ",
        { b: "versatility" },
        ". Switching languages, frameworks or domains doesn't slow me down: tools come and go, fundamentals stay. The solution adapts to the need, not the other way around.",
      ],
      [
        "Based in Ciboure, I work across the ",
        { b: "Basque Country" },
        ", from Hendaye to Bayonne via Saint-Jean-de-Luz, Biarritz and Anglet, or remotely. Available now for a ",
        { b: "permanent position" },
        ", and open to ",
        { b: "freelance projects" },
        " alongside.",
      ],
    ],
    facets: [
      { title: "The whole chain", text: "from gathering requirements to production" },
      { title: "Every layer", text: "interface, API, data, infrastructure" },
      { title: "Every field", text: "products, internal tools, automation, AI integration" },
    ],
  },
  conviction: {
    kicker: "My conviction",
    titleLine1: "AI writes fast.",
    titleLine2: "Software engineering gets it right.",
    lead: [
      "AI assistants are part of my daily work. But getting the best out of them means knowing ",
      { b: "what to ask" },
      ", then ",
      { b: "reading, judging and fixing" },
      " what they produce. The faster code gets written, the more the fundamentals matter.",
    ],
    pillars: [
      {
        title: "Design",
        text: "Architecture, data modeling, splitting into modules. Thinking the system through before writing the first line.",
      },
      {
        title: "Verify",
        text: "Tests, strict typing, code review. Every generated line is reviewed as if I had written it myself.",
      },
      {
        title: "Master the fundamentals",
        text: "Algorithms, databases, networks, systems. The basics that let you judge a solution, not just get one.",
      },
      {
        title: "Start from the need",
        text: "Understand what the user expects before choosing a solution. Technology is a means, not an end.",
      },
    ],
  },
  skills: {
    kicker: "Toolbox",
    titleLine1: "A wide range of tools,",
    titleLine2: "chosen for the need.",
    categories: { front: "Front-end", back: "Back-end", data: "Data", tools: "Tools & AI" },
  },
  keywords: {
    label: "My priorities",
    rows: [
      ["Architecture", "Needs", "Tests", "Experience", "Clean code", "Reliability", "Security", "Type safety"],
      ["Algorithms", "Simplicity", "Design patterns", "Code review", "Iteration", "CI/CD", "Performance"],
    ],
  },
  projects: {
    title: "My projects",
    soonTitle: "Coming soon",
    soonText: "I'm putting together a selection of projects. Check back soon!",
  },
  contact: {
    title: "Shall we talk?",
    lead: "Interested in my profile? Write to me, I reply quickly.",
  },
  form: {
    name: "Name",
    email: "Email",
    message: "Your message",
    messagePlaceholder: "Your message…",
    send: "Send",
    sending: "Sending…",
    sent: "Thank you, your message has been sent.",
    sendFailed: "Your message couldn't be sent, please try again.",
    captchaDown: "The anti-bot check is unavailable: reload the page or disable your blocker.",
    failures: { 403: "Verification expired, please try again.", 429: "Too many messages, please try again later." },
    errors: {
      required: "This field is required.",
      nameTooLong: "100 characters maximum.",
      emailInvalid: "This email address is invalid.",
      emailTooLong: "Address too long.",
      messageTooShort: "Your message is a bit short (10 characters minimum).",
      messageTooLong: "4000 characters maximum.",
    },
  },
  seo: {
    title: "Samy-Lee Levy · Fullstack developer, Basque Country",
    description:
      "Fullstack developer in the French Basque Country (Ciboure), available for a permanent position on site or remote, and for freelance projects. NestJS, Node.js, Python, FastAPI, PHP, SQL, PostgreSQL, TypeScript, React, Next.js.",
    ogImageAlt: "Samy-Lee, fullstack developer in the Basque Country, open to full-time and freelance work",
    ogLocale: "en_US",
  },
} satisfies Messages;
