
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Git & GitHub",
    "Python",
  ];

  const projects = [
    {
      number: "01",
      title: "Weather Web App",
      description:
        "A clean and responsive weather application designed to provide users with weather information through an intuitive interface.",
      technologies: ["JavaScript", "HTML", "CSS"],
    },
    {
      number: "02",
      title: "Online Voting System",
      description:
        "A web-based voting solution focused on a simple user experience, organized interface, and reliable interaction flow.",
      technologies: ["JavaScript", "HTML", "CSS"],
    },
    {
      number: "03",
      title: "Task Management Dashboard",
      description:
        "A modern dashboard for creating, organizing, tracking, and managing tasks with dynamic UI updates.",
      technologies: ["React", "Tailwind CSS"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111111]">

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-[#fafafa]/90 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

          <a
            href="#home"
            className="text-2xl font-bold tracking-tight"
          >
            Areeba<span className="text-[#7c3aed]">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="text-gray-900 hover:text-[#7c3aed] transition">
              Home
            </a>

            <a href="#about" className="text-gray-500 hover:text-[#7c3aed] transition">
              About
            </a>

            <a href="#skills" className="text-gray-500 hover:text-[#7c3aed] transition">
              Skills
            </a>

            <a href="#projects" className="text-gray-500 hover:text-[#7c3aed] transition">
              Projects
            </a>

            <a
              href="#contact"
              className="bg-[#111111] text-white px-5 py-2.5 rounded-full hover:bg-[#7c3aed] transition"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-black/5 bg-white px-6 py-5">
            <div className="flex flex-col gap-5 text-sm font-medium">

              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>

              <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
              >
                Skills
              </a>

              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
              >
                Projects
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>

            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <main>

        <section
          id="home"
          className="pt-32 pb-24 lg:pt-44 lg:pb-32"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="max-w-5xl">

              <div className="flex items-center gap-3 mb-7">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]"></span>

                <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500">
                  Frontend Developer
                </p>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-[-0.05em] leading-[0.95]">
                I build digital
                <br />

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#a855f7]">
                  experiences
                </span>{" "}
                that matter.
              </h1>

              <p className="mt-8 max-w-2xl text-lg lg:text-xl text-gray-500 leading-relaxed">
                I'm Areeba, a frontend developer focused on building
                modern, responsive and user-friendly web applications
                with clean code and thoughtful design.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <a
                  href="#projects"
                  className="bg-[#111111] text-white px-7 py-3.5 rounded-full font-medium hover:bg-[#7c3aed] transition duration-300"
                >
                  View My Work
                </a>

                <a
                  href="#contact"
                  className="border border-gray-300 px-7 py-3.5 rounded-full font-medium hover:border-[#7c3aed] hover:text-[#7c3aed] transition duration-300"
                >
                  Get In Touch
                </a>

              </div>

            </div>

            {/* Hero Bottom */}
            <div className="mt-20 pt-8 border-t border-black/10 flex flex-col sm:flex-row justify-between gap-5 text-sm text-gray-500">

              <p>
                Based in Pakistan
              </p>

              <p>
                Available for freelance & collaborations
              </p>

            </div>

          </div>
        </section>


        {/* ================= ABOUT ================= */}
        <section
          id="about"
          className="py-24 lg:py-32 bg-[#111111] text-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

              <div>
                <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-400">
                  About Me
                </p>

                <h2 className="mt-5 text-4xl lg:text-6xl font-bold tracking-tight leading-tight">
                  Turning ideas into
                  <span className="text-[#a78bfa]"> digital products.</span>
                </h2>
              </div>

              <div className="lg:pt-10">

                <p className="text-lg text-gray-300 leading-8">
                  I specialize in creating clean and engaging interfaces
                  that combine thoughtful design with practical functionality.
                  My approach is centered around writing maintainable code
                  while making every interaction feel simple and intuitive.
                </p>

                <p className="mt-6 text-lg text-gray-400 leading-8">
                  I enjoy working with modern frontend technologies and
                  continuously improving my skills through real-world
                  projects and creative problem solving.
                </p>

                <a
                  href="#contact"
                  className="inline-flex mt-8 text-white font-medium border-b border-[#a78bfa] pb-1 hover:text-[#a78bfa] transition"
                >
                  Let's work together →
                </a>

              </div>

            </div>

          </div>
        </section>


        {/* ================= SKILLS ================= */}
        <section
          id="skills"
          className="py-24 lg:py-32"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500">
              Expertise
            </p>

            <h2 className="mt-4 text-4xl lg:text-6xl font-bold tracking-tight">
              Tools I work with.
            </h2>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">

              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="bg-[#fafafa] p-7 hover:bg-white hover:text-[#7c3aed] transition duration-300"
                >

                  <span className="text-xs text-gray-400">
                    0{index + 1}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold">
                    {skill}
                  </h3>

                </div>
              ))}

            </div>

          </div>
        </section>


        {/* ================= PROJECTS ================= */}
        <section
          id="projects"
          className="py-24 lg:py-32 bg-gray-100"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

              <div>

                <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500">
                  Selected Work
                </p>

                <h2 className="mt-4 text-4xl lg:text-6xl font-bold tracking-tight">
                  Featured projects.
                </h2>

              </div>

              <p className="max-w-md text-gray-500 leading-7">
                A selection of projects showcasing my approach to
                frontend development, design and problem solving.
              </p>

            </div>


            <div className="mt-14 space-y-5">

              {projects.map((project) => (
                <article
                  key={project.number}
                  className="group bg-white border border-gray-200 rounded-2xl p-7 lg:p-10 hover:border-[#7c3aed]/40 transition duration-300"
                >

                  <div className="grid lg:grid-cols-[100px_1fr_auto] gap-6 lg:gap-10 items-start">

                    <span className="text-sm font-medium text-gray-400">
                      {project.number}
                    </span>

                    <div>

                      <h3 className="text-2xl lg:text-3xl font-bold group-hover:text-[#7c3aed] transition">
                        {project.title}
                      </h3>

                      <p className="mt-4 max-w-2xl text-gray-500 leading-7">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">

                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="text-xs font-medium bg-gray-100 px-3 py-1.5 rounded-full"
                          >
                            {technology}
                          </span>
                        ))}

                      </div>

                    </div>

                    <div className="text-2xl text-gray-300 group-hover:text-[#7c3aed] transition">
                      ↗
                    </div>

                  </div>

                </article>
              ))}

            </div>

          </div>
        </section>


        {/* ================= CONTACT ================= */}
        <section
          id="contact"
          className="py-28 lg:py-40"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="max-w-4xl">

              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500">
                Contact
              </p>

              <h2 className="mt-5 text-5xl lg:text-7xl font-bold tracking-[-0.04em] leading-tight">
                Have an idea?
                <br />
                <span className="text-gray-400">
                  Let's build it.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-lg text-gray-500 leading-8">
                I'm open to interesting projects, freelance opportunities
                and collaborations. Feel free to reach out.
              </p>

              <a
                href="mailto:your@email.com"
                className="inline-flex mt-9 bg-[#111111] text-white px-8 py-4 rounded-full font-medium hover:bg-[#7c3aed] transition duration-300"
              >
                Start a conversation →
              </a>

            </div>

          </div>
        </section>

      </main>


      {/* ================= FOOTER ================= */}
      <footer className="border-t border-black/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">

          <div className="flex flex-col md:flex-row justify-between gap-5">

            <div>
              <h3 className="font-bold text-lg">
                Areeba<span className="text-[#7c3aed]">.</span>
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Frontend Developer
              </p>
            </div>

            <div className="flex gap-6 text-sm text-gray-500">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#7c3aed] transition"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#7c3aed] transition"
              >
                LinkedIn
              </a>

              <a
                href="mailto:your@email.com"
                className="hover:text-[#7c3aed] transition"
              >
                Email
              </a>

            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-black/5 text-xs text-gray-400">
            © 2026 Areeba. All rights reserved.
          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;
