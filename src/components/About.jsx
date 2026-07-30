import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="bg-zinc-50 px-6 py-32 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-2 lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="space-y-6">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">About Me</h2>
          <p className="text-lg leading-relaxed text-zinc-600">
            I build thoughtful software at the intersection of AI, automation, and cloud. As a Computer Science student, I enjoy solving practical problems, building useful products, and learning in public.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="flex flex-col justify-center space-y-8">
          <div className="border-l-2 border-indigo-200 pl-6">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Current Focus</p>
            <p className="mt-2 text-lg font-medium text-zinc-900">AI • DevOps • Automation</p>
          </div>
          <div className="border-l-2 border-indigo-200 pl-6">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">What I Enjoy</p>
            <p className="mt-2 text-lg font-medium text-zinc-900">Building practical products & solving real problems</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
