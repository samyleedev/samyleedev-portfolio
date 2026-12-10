import Head from "next/head";
import About from "../components/About";
import Contact from "../components/Contact";
import Conviction from "../components/Conviction";
import CursorDot from "../components/CursorDot";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import KeywordBand from "../components/KeywordBand";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Scene from "../components/Scene";
import Skills from "../components/Skills";
import { useReveal } from "../hooks/useReveal";
import { OG_IMAGE, SITE_URL, personJsonLd, seoDescription, seoTitle, serializeJsonLd } from "../lib/seo";

export default function Home() {
  useReveal();

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" key="viewport" />
        <link rel="canonical" href={SITE_URL} />
        {/* aperçu lors du partage du lien (LinkedIn, messageries, X) */}
        <meta property="og:type" content="profile" key="og:type" />
        <meta property="og:locale" content="fr_FR" key="og:locale" />
        <meta property="og:url" content={SITE_URL} key="og:url" />
        <meta property="og:title" content={seoTitle} key="og:title" />
        <meta property="og:description" content={seoDescription} key="og:description" />
        <meta property="og:image" content={OG_IMAGE} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta
          property="og:image:alt"
          content="Samy-Lee, développeur fullstack au Pays basque, disponible en CDI et freelance"
          key="og:image:alt"
        />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </Head>

      {/* bloc de données (non exécuté) : la CSP ne le bloque pas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd()) }} />
      <Scene />
      <main>
        <Nav />
        <Hero />
        <About />
        <Conviction />
        <Skills />
        <KeywordBand />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CursorDot />
    </>
  );
}
