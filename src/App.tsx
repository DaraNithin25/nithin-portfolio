import { useState, type FormEvent } from "react"
import emailjs from "@emailjs/browser"

import About from "./pages/About"
import Skills from "./pages/Skills"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"

type Page = "home" | "about" | "skills" | "projects" | "contact"

/* =========================================================
   EMAILJS
========================================================= */

const EMAILJS_SERVICE_ID = "service_58zfpy6"
const EMAILJS_TEMPLATE_ID = "template_4s8gylp"
const EMAILJS_PUBLIC_KEY = "3FSTxXe-enJKTTl7L"


/* =========================================================
   ICONS
========================================================= */

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.3 9.41 7.88 10.94.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.53-1.34-1.28-1.7-1.28-1.7-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.68.41.36.78 1.07.78 2.16v3.19c0 .31.21.67.8.56C20.2 21.4 23.5 17.09 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.68H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.57V8.99h-3.57v11.46ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}


/* =========================================================
   APP
========================================================= */

function App() {
  const [page, setPage] = useState<Page>("home")

  const [isSending, setIsSending] = useState(false)

  const [messageStatus, setMessageStatus] = useState<
    "idle" | "success" | "error"
  >("idle")


  /* =======================================================
     NAVIGATION
  ======================================================= */

  const navigate = (newPage: Page) => {
    setPage(newPage)

    window.scrollTo(0, 0)

    setMessageStatus("idle")
  }


  /* =======================================================
     EMAILJS
  ======================================================= */

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (isSending) return

    const form = e.currentTarget

    setIsSending(true)
    setMessageStatus("idle")

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      )

      setMessageStatus("success")

      form.reset()
    } catch (error) {
      console.error("EmailJS error:", error)

      setMessageStatus("error")
    } finally {
      setIsSending(false)
    }
  }


  return (
    <div className="min-h-screen bg-[#071014] text-white">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="border-b border-white/5 bg-[#071014]">

        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 lg:px-8">

          {/* LOGO */}

          <button
            onClick={() => navigate("home")}
            className="text-2xl font-black tracking-tight"
          >
            ND<span className="text-cyan-400">.</span>
          </button>


          {/* NAVIGATION */}

          <div className="hidden items-center gap-8 md:flex">

            <button
              onClick={() => navigate("home")}
              className={`text-sm font-medium transition ${
                page === "home"
                  ? "text-cyan-400"
                  : "text-white/70 hover:text-cyan-400"
              }`}
            >
              Home
            </button>


            <button
              onClick={() => navigate("about")}
              className={`text-sm font-medium transition ${
                page === "about"
                  ? "text-cyan-400"
                  : "text-white/70 hover:text-cyan-400"
              }`}
            >
              About
            </button>


            <button
              onClick={() => navigate("skills")}
              className={`text-sm font-medium transition ${
                page === "skills"
                  ? "text-cyan-400"
                  : "text-white/70 hover:text-cyan-400"
              }`}
            >
              Skills
            </button>


            <button
              onClick={() => navigate("projects")}
              className={`text-sm font-medium transition ${
                page === "projects"
                  ? "text-cyan-400"
                  : "text-white/70 hover:text-cyan-400"
              }`}
            >
              Projects
            </button>


            <button
              onClick={() => navigate("contact")}
              className={`text-sm font-medium transition ${
                page === "contact"
                  ? "text-cyan-400"
                  : "text-white/70 hover:text-cyan-400"
              }`}
            >
              Contact
            </button>

          </div>


          {/* LET'S TALK */}

          <button
            onClick={() => navigate("contact")}
            className="rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-[#071014]"
          >
            Let's Talk
          </button>

        </div>

      </nav>


      {/* =================================================
          HOME
      ================================================= */}

      {page === "home" && (

        <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12 lg:px-8">

          <div className="grid w-full items-center gap-12 lg:grid-cols-2">

            {/* LEFT */}

            <section className="max-w-2xl">

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">

                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                <span className="text-xs font-medium tracking-wide text-white/65">
                  AVAILABLE FOR OPPORTUNITIES
                </span>

              </div>


              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
                Hello, I'm
              </p>


              <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">

                Nithin

                <br />

                <span className="text-white/85">
                  Dara<span className="text-cyan-400">.</span>
                </span>

              </h1>


              <h2 className="mt-7 text-xl font-semibold text-white/90 sm:text-2xl">

                Full-Stack Developer

                <span className="mx-2 text-cyan-400">
                  ×
                </span>

                AI Builder

              </h2>


              <p className="mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                I build modern web applications and AI-powered
                products that turn ideas into useful,
                real-world experiences.
              </p>


              <div className="mt-8 flex flex-wrap gap-4">

                <button
                  onClick={() => navigate("projects")}
                  className="group flex items-center rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#061014] transition hover:scale-[1.03] hover:bg-cyan-300"
                >
                  View Projects

                  <span className="ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowIcon />
                  </span>

                </button>


                <a
                  href="/Resume.pdf"
                   download="Nithin-Dara-Resume.pdf"
                  className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]"
                >
                  Download Resume
                </a>

              </div>


              {/* SOCIAL LINKS */}

              <div className="mt-9 flex flex-wrap items-center gap-3">

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/65 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <GithubIcon />
                  <span>GitHub</span>
                </a>


                <a
                  href="https://www.linkedin.com/in/dara-nithin-b12500377/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/65 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <LinkedinIcon />
                  <span>LinkedIn</span>
                </a>


                <a
                  href="mailto:daranithin25@gmail.com"
                  className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/65 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <MailIcon />
                  <span>Email</span>
                </a>

              </div>

            </section>


            {/* RIGHT - PROFILE PHOTO */}

            <section className="flex items-center justify-center">

              <img
                src="/profile.png"
                alt="Nithin Dara"
                className="h-auto w-[320px] object-contain sm:w-[390px] lg:w-[450px]"
              />

            </section>

          </div>

        </main>

      )}


      {/* =================================================
          SEPARATE PAGES
      ================================================= */}

      {page === "about" && <About />}

      {page === "skills" && <Skills />}

      {page === "projects" && <Projects />}

      {page === "contact" && (
        <Contact
          handleSubmit={handleSubmit}
          isSending={isSending}
          messageStatus={messageStatus}
        />
      )}


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="border-t border-white/5 px-6 py-7">

        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-sm text-white/30 sm:flex-row">

          <p>
            © {new Date().getFullYear()} Nithin Dara
          </p>

          <p>
            Designed & Built with passion.
          </p>

        </div>

      </footer>

    </div>
  )
}

export default App