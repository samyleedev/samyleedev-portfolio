import Head from "next/head";
import { projects, technologies } from "../utils/data";
import About from "../components/About";
import ContactForm from "../components/ContactForm";
import Conviction from "../components/Conviction";
import Hero from "../components/Hero";
import Nav from "../components/Nav";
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
        <div className="hidden md:flex lg:flex  flex-row w-screen h-40 bg-slate-200 overflow-hidden">
          {technologies.map(({ title, logo }) => (
            <div
              key={title}
              className="w-52 rounded-xl flex justify-center items-center mx-3 animate-marquee"
            >
              <img
                src={logo}
                alt={title}
                className="w-full object-cover transition ease-in-out duration-300 hover:scale-150 cursor-pointer"
              />
            </div>
          ))}
        </div>
        <div className="flex md:hidden lg:hidden  flex-row flex-wrap mb-10">
          {technologies.map(({ title, logo }) => (
            <div
              key={title}
              className="w-24 h-24 rounded-xl flex justify-center items-center m-3 bg-gray-300 p-5  hover:scale-105 cursor-pointer"
            >
              <img src={logo} alt={title} className=" object-contain" />
            </div>
          ))}
        </div>
        <section
          id="projects"
          className="px-5 lg:px-10 pt-10 pb-10 h-auto overflow-hidden  dark:bg-slate-700"
        >
          <h2 className="text-teal-600 dark:text-yellow-400 text-5xl mb-5">
            Mes projets
          </h2>

          <div className="flex flex-wrap">
            {projects.map(
              ({ id, title, description, type, image, tags, url, github }) => (
                <div
                  key={id}
                  className="w-80 h-[550px] flex flex-col bg-white rounded-lg  border border-gray-200 shadow-md  dark:bg-gray-800 dark:border-gray-700 m-3 overflow-hidden relative transition ease-in-out hover:scale-105"
                >
                  {type === "frontend" && (
                    <div className="bg-rose-600 rounded-xl w-12 h-12 absolute -right-2 -top-2">
                    <p className="text-white font-bold text-xs absolute bottom-3 left-1">
                      Front
                    </p>
                  </div>
                  )}
                  {type === "wordpress" && (
                    <div className="bg-blue-600 rounded-xl w-12 h-12 absolute -right-2 -top-2">
                    <p className="text-white font-bold text-xs absolute bottom-3 left-3">
                      WP
                    </p>
                  </div>
                  )}
                  {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer">
                      <img
                        src="../logo_technologies/github.png"
                        alt="Logo Github"
                        className="w-10 h-10 rounded-full absolute right-2 bottom-2 dark:backdrop-invert cursor-pointer transition ease-in-out hover:scale-110"
                      />
                    </a>
                  )}

                  <a
                    href={url}
                    key={id}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="flex justify-center h-40 bg-red-200">
                      <img className="object-cover w-full" src={image} alt="" />
                    </div>
                  </a>
                  <div className="p-5">
                    <a
                      href={url}
                      key={id}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {title}
                      </h5>
                    </a>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 text-ellipsis">
                      {description}
                    </p>

                    <div className="flex flex-wrap">
                      {tags.map((tag) => (
                        <p
                          className="bold text-gray-900 bg-slate-200  dark:bg-slate-700 w-fit p-2 mr-2 mb-2 rounded-xl dark:text-white"
                          key={tag}
                        >
                          {tag}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>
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
