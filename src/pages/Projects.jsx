const projects = [
  {
    number: "01",
    title: "Smart Ration Queue",
    description: "A web application focused on improving the ration distribution experience, with separate frontend and backend repositories.",
    stack: "Web application · Frontend / Backend",
    repository: "https://github.com/DaraNithin25/smart-ration-queue-frontend",
    label: "Explore repository",
  },
  {
    number: "02",
    title: "Faculty Management",
    description: "A faculty management application with a dedicated frontend repository. Explore the source to see its implementation.",
    stack: "Frontend · Web application",
    repository: "https://github.com/DaraNithin25/faculty-management-frontend",
    label: "Explore repository",
  },
  {
    number: "03",
    title: "SkillBridge",
    description: "A software project in the portfolio. Visit the repository to explore its source code and current project details.",
    stack: "Development project",
    repository: "https://github.com/DaraNithin25/SkillBridge",
    label: "Explore repository",
  },
]

function Projects() {
  return (
    <main className="mx-auto min-h-[calc(100vh-88px)] w-full max-w-7xl px-5 py-20 sm:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p>
        <h1 className="section-heading mt-6">Things I've<br /><span>built</span><b>.</b></h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/50">A selection of projects and experiments. Open a repository to explore the source code and technical details.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.number} className="project-card group">
            <div className="flex items-center justify-between"><span className="project-number">{project.number}</span><span className="project-mark">↗</span></div>
            <h2 className="mt-10 text-2xl font-bold tracking-tight">{project.title}</h2>
            <p className="mt-4 min-h-24 text-sm leading-7 text-white/55">{project.description}</p>
            <p className="mt-7 text-[10px] font-bold uppercase tracking-[.16em] text-violet-200/65">{project.stack}</p>
            <a href={project.repository} target="_blank" rel="noopener noreferrer" className="project-link mt-7">{project.label} <span>↗</span></a>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Projects
