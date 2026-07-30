export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white px-6 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Adarsh More. Built with React & Tailwind.</p>
        <div className="flex flex-wrap gap-6">
          <a href="https://github.com/adarshmore19" target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/adarsh-more-b62361329" target="_blank" rel="noreferrer" className="font-medium transition hover:text-indigo-600">
            LinkedIn
          </a>
          <a href="mailto:adarshmore20@gmail.com" className="font-medium transition hover:text-indigo-600">
            Email
          </a>
          <a href="/resume.pdf" className="font-medium transition hover:text-indigo-600">
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
