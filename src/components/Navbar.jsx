import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between py-6">
        <a href="#hero" className="text-sm font-bold uppercase tracking-widest text-zinc-900">
          ADARSH<span className="text-indigo-600">.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-zinc-500 transition hover:text-indigo-600">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="https://github.com/adarshmore19" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-zinc-500 transition hover:text-indigo-600">
            <FiGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/adarsh-more-b62361329" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-zinc-500 transition hover:text-indigo-600">
            <FiLinkedin size={20} />
          </a>
          <a href="mailto:adarshmore20@gmail.com" aria-label="Email" className="text-zinc-500 transition hover:text-indigo-600">
            <FiMail size={20} />
          </a>
        </div>
      </div>
    </motion.header>
  )
}
