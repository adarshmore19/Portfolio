import { motion } from 'framer-motion'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-32 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">Selected Work</h2>
          <p className="text-lg text-zinc-500">Products blending robust engineering with refined design.</p>
        </motion.div>
        <div className="grid gap-12 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="group relative flex flex-col">
              <div className="mb-6 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                <a href={project.links.github} target="_blank" rel="noreferrer" className="block">
                  <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
                </a>
              </div>
              <div className="flex flex-1 flex-col">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-zinc-900 transition group-hover:text-indigo-600">{project.title}</h3>
                </div>
                <p className="mb-6 leading-relaxed text-zinc-600">{project.description}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
