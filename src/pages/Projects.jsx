function Projects() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12 lg:px-8">

      <div className="w-full">

        {/* TITLE */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Things I've Built
          </p>

          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.04em]">
            My
            <br />
            <span className="text-white/85">Projects</span>
            <span className="text-cyan-400">.</span>
          </h1>
        </div>


        {/* PROJECTS */}
        <div className="grid gap-5 lg:grid-cols-3">

          <Project
            number="01"
            title="AI Career Copilot"
            description="An AI-powered platform designed to help students with career preparation, skill development and career guidance."
            tech="React • Node.js • AI"
          />

          <Project
            number="02"
            title="Medicine Reminder"
            description="A full-stack application that helps users manage medicines, reminders and schedules."
            tech="React • Node.js • MySQL"
          />

          <Project
            number="03"
            title="KisanSetu"
            description="A platform connecting farmers and buyers with role-based functionality for managing agricultural products."
            tech="React • Node.js • MySQL"
          />

        </div>

      </div>

    </main>
  );
}


function Project({ number, title, description, tech }) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">

      <div className="flex items-center justify-between">

        <span className="text-sm font-bold text-cyan-400">
          {number}
        </span>

        <span className="text-white/20 transition group-hover:text-cyan-400">
          ↗
        </span>

      </div>


      <h2 className="mt-8 text-2xl font-bold">
        {title}
      </h2>


      <p className="mt-4 text-sm leading-7 text-white/50">
        {description}
      </p>


      <p className="mt-6 text-xs font-medium uppercase tracking-wider text-white/35">
        {tech}
      </p>

    </div>
  );
}


export default Projects;