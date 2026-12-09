import Head from "next/head";
import About from "../components/About";
import ContactForm from "../components/ContactForm";
import Conviction from "../components/Conviction";
import Hero from "../components/Hero";
import KeywordBand from "../components/KeywordBand";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import { useReveal } from "../hooks/useReveal";

export default function Home() {
  useReveal();

  return (
    <div className="dark">
      <Head>
        <title>SamyLeeDev · Développeur fullstack</title>
        <meta
          name="description"
          content="Je conçois des applications solides, du besoin au déploiement. L'IA accélère mon travail, le génie logiciel le rend fiable."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <Nav />
        <Hero />
        <About />
        <Conviction />
        <Skills />
        <KeywordBand />
        <Projects />
        <section
          id="contact"
          className="px-5 lg:px-10 pt-10 pb-10  flex flex-col mt-5 bg-slate-200 dark:bg-slate-800"
        >
          <h2 className="text-teal-600 dark:text-yellow-400 text-5xl text-bold mb-5">
            Contactez-moi !
          </h2>
          <p className="text-slate-800 dark:text-slate-50 text-xl mb-5">
            Mon profil vous intéresse ? N&apos;hésitez pas à m&apos;envoyer un
            message via le formulaire ! Je vous répondrai dans les plus brefs
            délais 🙂
          </p>
          <ContactForm />
          <div className="flex-1 relative"></div>
        </section>
        <footer
          className="text-sm px-5 lg:px-10 pt-5 pb-5 h-auto overflow-hidden  dark:bg-slate-700 flex justify-center items-center text-slate-800 dark:text-slate-50
        "
        >
          <p className="text-center">
            Ce portfolio a été réalisé en{" "}
            <img
              src="../logo_technologies/react.png"
              alt="Logo React.js"
              className="w-16 h-auto p-1 inline"
            />{" "}
            /{" "}
            <img
              src="../logo_technologies/nextjs.png"
              alt="Logo Next.js"
              className="w-16 h-auto p-2 inline"
            />
            ,
            <br />
            stylisé avec{" "}
            <img
              src="../logo_technologies/tailwind.png"
              alt="Logo TailwindCSS"
              className="w-24 h-auto p-1 inline"
            />{" "}
            et deployé grâce à
            <img
              src="../logo_technologies/vercel.png"
              alt="Logo Vercel"
              className="w-16 h-auto p-1 inline"
            />
            .<br />
            L&apos;intégralité du code est en accès libre ici{" "}
            <a href="https://github.com/samyleedev/samyleedev-portfolio">
              <img
                src="../logo_technologies/github.png"
                alt="Logo Github"
                className="w-16 h-auto p-1 inline cursor-pointer animate-bounce transition ease-in-out hover:-translate-y-2  duration-300"
              />
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
