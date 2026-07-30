import { motion } from 'framer-motion'
import { experience } from '../data/projects'

export default function Experience() {
  return (
    <section id="experience" className="bg-zinc-50 px-6 py-32 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">Experience</h2>
          <p className="text-lg text-zinc-500">A timeline of learning, building, and shipping.</p>
        </motion.div>
        <div className="space-y-12">
          {experience.map((item) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="flex flex-col gap-4 border-l-2 border-indigo-200 pl-6 md:flex-row md:items-baseline md:justify-between md:border-l-0 md:border-t-2 md:pl-0 md:pt-6">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-bold text-zinc-900">{item.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-zinc-600">{item.details}</p>
              </div>
              <span className="font-mono text-sm font-medium text-indigo-600">{item.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
