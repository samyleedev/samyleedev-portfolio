import type { Messages } from ".";

export const es = {
  nav: {
    links: { whoami: "Quién soy", conviction: "Enfoque", skills: "Habilidades", projects: "Proyectos" },
    contact: "Contacto",
    contactCta: "Contácteme",
    backToTop: "Volver arriba",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    location: "Ciboure · País Vasco francés",
    language: "Idioma",
  },
  hero: {
    noteLeft: "Arquitectura y tests ↘",
    noteRight: "↙ código fiable y mantenible",
    greeting: "Encantado, soy Samy-Lee",
    srTitle: "Samy-Lee, desarrollador fullstack en el País Vasco francés",
    prefix: "Desarrollador",
    roles: ["fullstack.", "front-end.", "back-end.", "con IA."],
    spec: "mi especialidad ↖",
    intro:
      "Diseño aplicaciones sólidas, desde los requisitos hasta el despliegue. La IA acelera mi trabajo; la ingeniería de software lo hace fiable.",
    badge: "País Vasco francés · Disponible para contrato indefinido y freelance",
    cta: "Contácteme",
    scroll: "↓ descubrir",
  },
  scene: { pinTitle: "Vivo aquí", pinPlace: "Ciboure · País Vasco francés" },
  about: {
    photoAlt: "Samy-Lee Levy, desarrollador fullstack en el País Vasco francés",
    photoNote: "soy yo ↙",
    title: "¿Quién soy?",
    paragraphs: [
      [
        "Desarrollador ",
        { b: "fullstack" },
        ", participo en todo el ciclo de vida del software: entender las necesidades, diseñar la arquitectura, desarrollar, entregar y hacerlo evolucionar, sin perder nunca de vista al usuario final. Cuento con dos títulos profesionales oficiales franceses, en ",
        { b: "desarrollo" },
        " y en ",
        { b: "diseño de aplicaciones" },
        ".",
      ],
      [
        "Lo que me define es la ",
        { b: "polivalencia" },
        ". Cambiar de lenguaje, de framework o de sector no me frena: las herramientas cambian, los fundamentos permanecen. La solución debe adaptarse a la necesidad, y no al revés.",
      ],
      [
        "Con base en Ciboure, trabajo en todo el ",
        { b: "País Vasco francés" },
        ", de Hendaya a Bayona pasando por San Juan de Luz, Biarritz y Anglet, o en remoto. Disponible de inmediato para un ",
        { b: "contrato indefinido" },
        ", y abierto a ",
        { b: "proyectos freelance" },
        " en paralelo.",
      ],
    ],
    facets: [
      { title: "De principio a fin", text: "desde el análisis de necesidades hasta la puesta en producción" },
      { title: "Todas las capas", text: "interfaz, API, datos, infraestructura" },
      { title: "Todos los ámbitos", text: "productos, herramientas internas, automatización, integración de IA" },
    ],
  },
  conviction: {
    kicker: "Mi visión",
    titleLine1: "La IA escribe rápido.",
    titleLine2: "La ingeniería de software, con rigor.",
    lead: [
      "Los asistentes de IA forman parte de mi día a día. Pero para sacarles el máximo partido hay que saber ",
      { b: "qué pedirles" },
      ", y luego ",
      { b: "leer, juzgar y corregir" },
      " lo que producen. Cuanto más rápido se escribe el código, más importan los fundamentos.",
    ],
    pillars: [
      {
        title: "Diseñar",
        text: "Arquitectura, modelado de datos, división en módulos. Pensar el sistema antes de escribir la primera línea.",
      },
      {
        title: "Verificar",
        text: "Tests, tipado estricto, revisión de código. Reviso cada línea generada como si la hubiera escrito yo.",
      },
      {
        title: "Dominar los fundamentos",
        text: "Algoritmia, bases de datos, redes, sistemas. Las bases que permiten juzgar una solución, no solo obtenerla.",
      },
      {
        title: "Partir de las necesidades",
        text: "Entender lo que espera el usuario antes de elegir una solución. La tecnología es un medio, no un fin.",
      },
    ],
  },
  skills: {
    kicker: "Caja de herramientas",
    titleLine1: "Herramientas variadas,",
    titleLine2: "elegidas para cada necesidad.",
    categories: { front: "Front-end", back: "Back-end", data: "Datos", tools: "Herramientas e IA" },
  },
  keywords: {
    label: "Mis prioridades",
    rows: [
      ["Arquitectura", "Necesidades", "Tests", "Experiencia", "Clean code", "Fiabilidad", "Seguridad", "Tipado"],
      ["Algoritmia", "Simplicidad", "Patrones de diseño", "Revisión de código", "Iteración", "CI/CD", "Rendimiento"],
    ],
  },
  projects: {
    title: "Mis proyectos",
    soonTitle: "Próximamente",
    soonText: "Estoy preparando una selección de proyectos. ¡Vuelva pronto!",
  },
  contact: {
    title: "¿Hablamos?",
    lead: "¿Le interesa mi perfil? Escríbame, respondo rápido.",
  },
  form: {
    name: "Nombre",
    email: "Email",
    message: "Su mensaje",
    messagePlaceholder: "Su mensaje…",
    send: "Enviar",
    sending: "Enviando…",
    sent: "Gracias, su mensaje se ha enviado.",
    sendFailed: "No se ha podido enviar el mensaje, inténtelo de nuevo.",
    captchaDown: "La verificación antibot no está disponible: recargue la página o desactive el bloqueador.",
    failures: { 403: "La verificación ha caducado, inténtelo de nuevo.", 429: "Demasiados envíos, inténtelo más tarde." },
    errors: {
      required: "Este campo es obligatorio.",
      nameTooLong: "100 caracteres como máximo.",
      emailInvalid: "La dirección de email no es válida.",
      emailTooLong: "Dirección demasiado larga.",
      messageTooShort: "Su mensaje es un poco corto (10 caracteres como mínimo).",
      messageTooLong: "4000 caracteres como máximo.",
    },
  },
  seo: {
    title: "Samy-Lee Levy · Desarrollador fullstack, País Vasco",
    description:
      "Desarrollador fullstack en el País Vasco francés (Ciboure), disponible para un contrato indefinido presencial o en remoto, y para proyectos freelance. NestJS, Node.js, Python, FastAPI, PHP, SQL, PostgreSQL, TypeScript, React, Next.js.",
    ogImageAlt: "Samy-Lee, desarrollador fullstack en el País Vasco francés, disponible para contrato indefinido y freelance",
    ogLocale: "es_ES",
  },
} satisfies Messages;
