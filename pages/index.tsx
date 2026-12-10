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
import { SITE_URL, personJsonLd, seoDescription, seoTitle, serializeJsonLd } from "../lib/seo";

export default function Home() {
  useReveal();

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" key="viewport" />
        <link rel="canonical" href={SITE_URL} />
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
