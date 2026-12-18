import { useState, type FormEvent } from "react"
import emailjs from "@emailjs/browser"
import About from "./pages/About"
import Skills from "./pages/Skills"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"

type Page = "home" | "about" | "skills" | "projects" | "contact"

const EMAILJS_SERVICE_ID = "service_58zfpy6"
const EMAILJS_TEMPLATE_ID = "template_4s8gylp"
const EMAILJS_PUBLIC_KEY = "3FSTxXe-enJKTTl7L"

const navItems: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "About", page: "about" },
  { label: "Skills", page: "skills" },
  { label: "Projects", page: "projects" },
  { label: "Contact", page: "contact" },
]

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

function HeroGraphic() {
  return (
    <div className="hero-art" aria-label="Abstract animated code and orbital graphic">
      <div className="art-glow" />
      <div className="art-grid" />
      <div className="orbit orbit-one"><span /></div>
      <div className="orbit orbit-two"><span /></div>
      <div className="orbit orbit-three"><span /></div>
      <div className="core-card">
        <div className="code-window-top"><span /><span /><span /><small>BUILD / CREATE / REPEAT</small></div>
        <div className="code-content">
          <p><i>const</i> developer = {"{"}</p>
          <p className="indent">name: <b>"Nithin Dara"</b>,</p>
          <p className="indent">focus: <b>"full-stack"</b>,</p>
          <p className="indent">curiosity: <em>Infinity</em></p>
          <p>{"}"}</p>
          <p className="code-result">→ turning ideas into products<span className="typing-cursor">_</span></p>
        </div>
        <div className="code-tags"><span>REACT</span><span>NODE.JS</span><span>AI</span></div>
      </div>
      <div className="float-tag tag-top"><span className="status-dot" /> Always learning</div>
      <div className="float-tag tag-bottom"><span>✳</span> Build · Iterate · Ship</div>
      <div className="art-cross cross-one">+</div><div className="art-cross cross-two">✳</div>
    </div>
  )
}

function App() {
  const [page, setPage] = useState<Page>("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [messageStatus, setMessageStatus] = useState<"idle" | "success" | "error">("idle")

  const navigate = (nextPage: Page) => {
    setPage(nextPage)
    setMenuOpen(false)
    setMessageStatus("idle")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSending) return
    const form = event.currentTarget
    setIsSending(true)
    setMessageStatus("idle")
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY)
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
    <div className="site-shell min-h-screen overflow-hidden text-white">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header sticky top-0 z-50 border-b border-white/[0.07]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <button onClick={() => navigate("home")} className="brand-mark" aria-label="Nithin Dara home">nd<span>.</span></button>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => <button key={item.page} onClick={() => navigate(item.page)} className={`nav-link ${page === item.page ? "nav-link-active" : ""}`}>{item.label}</button>)}
          </div>
          <button onClick={() => navigate("contact")} className="header-cta hidden sm:inline-flex">Let's talk <ArrowIcon /></button>
          <button onClick={() => setMenuOpen((open) => !open)} className="menu-toggle md:hidden" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>{menuOpen ? "×" : "☰"}</button>
        </nav>
        {menuOpen && <div className="mobile-nav md:hidden">{navItems.map((item) => <button key={item.page} onClick={() => navigate(item.page)} className={page === item.page ? "mobile-nav-active" : ""}>{item.label}</button>)}<button onClick={() => navigate("contact")}>Let's talk ↗</button></div>}
      </header>

      {page === "home" && <main>
        <section className="hero-section mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_.95fr]">
          <div className="hero-copy relative z-10">
            <div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026</div>
            <p className="mt-8 text-sm font-medium tracking-wide text-white/55">Hello, I'm</p>
            <h1 className="hero-title mt-3">Nithin<br /><span>Dara<span className="title-period">.</span></span></h1>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-lg font-medium text-white/75 sm:text-xl">
              <span>Full-Stack Developer</span><span className="role-divider">✳</span><span>AI Enthusiast</span>
            </div>
            <p className="hero-description mt-6 max-w-xl">I design and build thoughtful digital experiences — from responsive interfaces to useful products powered by modern technology.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => navigate("projects")} className="primary-button">Explore my work <ArrowIcon /></button>
              <button onClick={() => navigate("contact")} className="secondary-button">Get in touch</button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a className="social-link" href="https://github.com/DaraNithin25" target="_blank" rel="noopener noreferrer">⌘ GitHub <span>↗</span></a>
              <a className="social-link" href="https://www.linkedin.com/in/dara-nithin-b12500377/" target="_blank" rel="noopener noreferrer">in LinkedIn <span>↗</span></a>
              <a className="social-link" href="mailto:daranithin25@gmail.com">✉ Email <span>↗</span></a>
            </div>
          </div>
          <div className="hero-visual-wrap"><HeroGraphic /></div>
        </section>
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <div className="section-rule" />
          <div className="grid gap-8 py-8 sm:grid-cols-3">
            <div><p className="stat-kicker">01 / APPROACH</p><h2 className="stat-title">Curious by default.</h2><p className="stat-copy">Learning new tools and finding better ways to solve problems.</p></div>
            <div><p className="stat-kicker">02 / FOCUS</p><h2 className="stat-title">Build with purpose.</h2><p className="stat-copy">Creating clean, useful experiences that put people first.</p></div>
            <div><p className="stat-kicker">03 / MINDSET</p><h2 className="stat-title">Always improving.</h2><p className="stat-copy">Turning feedback, experiments and ideas into progress.</p></div>
          </div>
        </section>
      </main>}

      {page === "about" && <About />}
      {page === "skills" && <Skills />}
      {page === "projects" && <Projects />}
      {page === "contact" && <Contact handleSubmit={handleSubmit} isSending={isSending} messageStatus={messageStatus} />}

      <footer className="site-footer mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-7 text-xs text-white/35 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Nithin Dara. Built with curiosity.</p>
        <button onClick={() => navigate("home")} className="footer-top">Back to top ↑</button>
      </footer>
    </div>
  )
}

export default App
