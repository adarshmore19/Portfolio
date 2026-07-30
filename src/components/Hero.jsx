import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 sm:text-7xl lg:text-8xl">
            Building practical <span className="text-indigo-600">software</span><br />
            for the modern web.
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-500 sm:text-xl">
            I&apos;m Adarsh More. I create AI products, automation workflows, and cloud-ready systems that turn complex ideas into dependable software.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a href="#projects" className="rounded-md bg-indigo-600 px-8 py-3.5 font-medium text-white transition hover:bg-indigo-700">
              View Projects
            </a>
            <a href="#about" className="rounded-md bg-zinc-100 px-8 py-3.5 font-medium text-zinc-900 transition hover:bg-zinc-200">
              More About Me
            </a>
          </div>
        </motion.div>
      </div>
      <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-12 flex flex-col items-center text-sm font-medium text-zinc-400 transition hover:text-indigo-600">
        <span className="mb-2">Scroll</span>
        <FiArrowDown className="animate-bounce" />
      </motion.a>
    </section>
  )
}
