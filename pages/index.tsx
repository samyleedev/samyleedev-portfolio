import Head from "next/head";
import { useRouter } from "next/router";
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
import { useT } from "../hooks/useT";
import { OG_IMAGE, SITE_URL, personJsonLd, serializeJsonLd } from "../lib/seo";

export default function Home() {
  useReveal();
  const t = useT();
  const { locale = "fr" } = useRouter();
  // seule la version française est référencée ; /en et /es servent aux liens envoyés à la main
  const indexed = locale === "fr";
  const url = indexed ? SITE_URL : `${SITE_URL}${locale}`;

  return (
    <>
      <Head>
        <title>{t.seo.title}</title>
        <meta name="description" content={t.seo.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" key="viewport" />
        {indexed ? <link rel="canonical" href={SITE_URL} /> : <meta name="robots" content="noindex" />}
        {/* aperçu lors du partage du lien (LinkedIn, messageries, X) */}
        <meta property="og:type" content="profile" key="og:type" />
        <meta property="og:locale" content={t.seo.ogLocale} key="og:locale" />
        <meta property="og:url" content={url} key="og:url" />
        <meta property="og:title" content={t.seo.title} key="og:title" />
        <meta property="og:description" content={t.seo.description} key="og:description" />
        <meta property="og:image" content={OG_IMAGE} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content={t.seo.ogImageAlt} key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </Head>

      {/* bloc de données (non exécuté) : la CSP ne le bloque pas */}
      {indexed && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd()) }} />
      )}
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
