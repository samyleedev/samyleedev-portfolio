// Valeurs SEO du site : URL canonique, titres, données structurées.
import { socials, techCategories } from "../utils/data";

// adresse canonique unique (www + slash final), reprise partout : canonical, og:url, sitemap, JSON-LD
export const SITE_URL = "https://www.samyleedev.fr/";

export const seoTitle = "Samy-Lee Levy · Développeur fullstack Pays basque";

// image de partage (LinkedIn, messageries), 1200×630
export const OG_IMAGE = `${SITE_URL}og.png`;

export const seoDescription =
  "Développeur fullstack au Pays basque (Ciboure), disponible en CDI sur place ou en télétravail, et pour des missions freelance. NestJS, Node.js, Python, FastAPI, PHP, SQL, PostgreSQL, TypeScript, React, Next.js.";

// zone de travail, du plus large au plus précis
const workArea = ["Pays basque", "Ciboure", "Saint-Jean-de-Luz", "Biarritz", "Bayonne", "Anglet", "Hendaye"];

// Données structurées schema.org : qui est derrière le site, pour Google et les assistants IA.
export function personJsonLd() {
  const person = { "@id": `${SITE_URL}#person` };
  const website = { "@id": `${SITE_URL}#website` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", ...website, url: SITE_URL, name: "SamyLeeDev", inLanguage: "fr-FR", publisher: person },
      {
        "@type": "ProfilePage",
        "@id": SITE_URL,
        url: SITE_URL,
        name: seoTitle,
        inLanguage: "fr-FR",
        isPartOf: website,
        mainEntity: person,
      },
      {
        "@type": "Person",
        ...person,
        name: "Samy-Lee Levy",
        alternateName: "SamyLeeDev",
        jobTitle: "Développeur fullstack",
        description: seoDescription,
        url: SITE_URL,
        image: `${SITE_URL}images/samy.png`, // fichier de public/ : adresse stable d'un build à l'autre
        homeLocation: {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressLocality: "Ciboure", addressRegion: "Pays basque", addressCountry: "FR" },
        },
        workLocation: workArea.map((name) => ({ "@type": "Place", name })),
        sameAs: [socials.github, socials.linkedin],
        knowsAbout: techCategories.flatMap(({ items }) => items.map(({ label }) => label)),
      },
    ],
  };
}

// JSON prêt à injecter dans une balise <script> : « < » échappé pour qu'aucune valeur ne puisse la refermer
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
