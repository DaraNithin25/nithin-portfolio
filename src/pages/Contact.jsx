function Contact({
  handleSubmit,
  isSending,
  messageStatus,
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12 lg:px-8">

      <div className="grid w-full items-center gap-12 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <section className="max-w-2xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Get In Touch
          </p>

          <h1 className="text-6xl font-black leading-[0.9] tracking-[-0.04em]">

            Contact
            <br />

            <span className="text-white/85">
              Me
            </span>

            <span className="text-cyan-400">
              .
            </span>

          </h1>


          <h2 className="mt-8 text-2xl font-bold">
            Let's Work{" "}
            <span className="text-cyan-400">
              Together.
            </span>
          </h2>


          <p className="mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
            I'm always interested in learning, collaborating,
            and building exciting projects. Feel free to reach
            out to me for collaboration, opportunities, or
            discussions about technology.
          </p>


          {/* EMAIL */}

          <a
            href="mailto:daranithin25@gmail.com"
            className="mt-7 flex w-fit items-center gap-3 text-sm text-white/70 transition hover:text-cyan-400"
          >
            <MailIcon />
            daranithin25@gmail.com
          </a>


          {/* SOCIAL LINKS */}

          <div className="mt-7 flex flex-wrap gap-3">

            <a
              href="https://github.com/DaraNithin25"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <GithubIcon />
              GitHub
            </a>


            <a
              href="https://www.linkedin.com/in/dara-nithin-b12500377/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <LinkedinIcon />
              LinkedIn
            </a>


            <a
              href="mailto:daranithin25@gmail.com"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <MailIcon />
              Email
            </a>

          </div>

        </section>


        {/* CONTACT FORM */}

        <section>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8"
          >

            <div className="grid gap-4 sm:grid-cols-2">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/60"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/60"
              />

            </div>


            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="mt-4 h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/60"
            />


            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows={7}
              className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/60"
            />


            <div className="mt-5 flex flex-wrap items-center gap-4">

              <button
                type="submit"
                disabled={isSending}
                className="rounded-full bg-cyan-400 px-7 py-3 text-sm font-bold text-[#071014] transition hover:scale-[1.02] hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Send Message"}
              </button>


              {messageStatus === "success" && (
                <p className="text-sm text-emerald-400">
                  Message sent successfully!
                </p>
              )}


              {messageStatus === "error" && (
                <p className="text-sm text-red-300">
                  Something went wrong. Please try again.
                </p>
              )}

            </div>

          </form>

        </section>

      </div>

    </main>
  );
}


/* ICONS */

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}


function GithubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .5A12 12 0 0 0 8.21 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.8 1.31 3.48 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6-.01c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.28c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}


function LinkedinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4.9v15H.5V8Zm7.9 0h4.7v2.05h.07c.65-1.24 2.24-2.55 4.61-2.55 4.93 0 5.84 3.25 5.84 7.47V23h-4.9v-7.12c0-1.7-.03-3.88-2.37-3.88-2.38 0-2.74 1.86-2.74 3.76V23H8.4V8Z" />
    </svg>
  );
}


export default Contact;