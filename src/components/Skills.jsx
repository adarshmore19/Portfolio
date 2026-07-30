import { motion } from 'framer-motion'
import { skills } from '../data/projects'

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-32 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">Skills & Tools</h2>
          <p className="text-lg text-zinc-500">A curated stack built for building fast and shipping confidently.</p>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="border-t-2 border-zinc-100 pt-6">
              <h3 className="mb-6 text-xl font-bold text-zinc-900">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded border border-indigo-100 bg-indigo-50/50 px-3 py-1.5 text-sm font-medium text-indigo-900 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-100/50">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
