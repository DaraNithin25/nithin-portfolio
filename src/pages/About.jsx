function About() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12 lg:px-8">
      
      <div className="grid w-full items-center gap-12 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Get To Know Me
          </p>

          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.04em]">
            About
            <br />
            <span className="text-white/85">Me</span>
            <span className="text-cyan-400">.</span>
          </h1>

          <h2 className="mt-8 text-2xl font-bold">
            I'm Nithin Dara.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
            I'm a Full-Stack Developer and AI Builder passionate
            about creating modern applications and solving
            real-world problems through technology.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
            I enjoy building useful products, learning new
            technologies, and turning ideas into real applications.
          </p>
        </section>


        {/* RIGHT SIDE */}
        <section className="flex justify-center lg:justify-end">

          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.025] p-8">

            <h3 className="text-xl font-bold">
              Who I Am
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/50">
              A developer focused on Full-Stack Development,
              Artificial Intelligence and building real-world
              projects.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-2xl font-bold text-cyan-400">
                  Full
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Stack Development
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-2xl font-bold text-cyan-400">
                  AI
                </p>
                <p className="mt-1 text-xs text-white/50">
                  AI Applications
                </p>
              </div>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}

export default About;