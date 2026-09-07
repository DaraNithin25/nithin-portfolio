function Skills() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12 lg:px-8">

      <div className="w-full">

        {/* TITLE */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
            What I Work With
          </p>

          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.04em]">
            My
            <br />
            <span className="text-white/85">Skills</span>
            <span className="text-cyan-400">.</span>
          </h1>
        </div>


        {/* SKILLS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <Skill
            title="Frontend"
            skills="HTML • CSS • JavaScript • React • Tailwind CSS"
          />

          <Skill
            title="Backend"
            skills="Node.js • Express.js • REST APIs"
          />

          <Skill
            title="Database"
            skills="MySQL • Database Design"
          />

          <Skill
            title="Programming"
            skills="Java • JavaScript • TypeScript"
          />

          <Skill
            title="AI"
            skills="AI Integration • AI-powered Applications"
          />

          <Skill
            title="Tools"
            skills="Git • GitHub • VS Code"
          />

        </div>

      </div>

    </main>
  );
}


function Skill({ title, skills }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-cyan-400/40">

      <h2 className="text-xl font-bold text-cyan-400">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-white/50">
        {skills}
      </p>

    </div>
  );
}


export default Skills;