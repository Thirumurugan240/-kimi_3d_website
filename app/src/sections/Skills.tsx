import { motion } from 'framer-motion'
import {
  Bot,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Palette,
  Rocket,
  Boxes,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const skills = [
  { icon: Code2, name: 'React & TypeScript', level: 92 },
  { icon: Boxes, name: 'Three.js / WebGL', level: 84 },
  { icon: Braces, name: 'JavaScript (ES6+)', level: 90 },
  { icon: Palette, name: 'UI / UX & Motion', level: 86 },
  { icon: Bot, name: 'AI Tools & LLMs', level: 80 },
  { icon: Database, name: 'Node & Databases', level: 76 },
  { icon: GitBranch, name: 'Git & DevOps', level: 82 },
  { icon: Rocket, name: 'Performance', level: 85 },
]

const tools = ['React', 'Three.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'Node.js', 'Python', 'Figma', 'Git', 'Vite', 'SQL', 'REST APIs']

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-lime-400/5 blur-[110px]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="What I Do Best" title="Skills & Expertise" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-lime-400/40"
            >
              <div className="mb-4 inline-flex rounded-xl bg-lime-400/10 p-3 text-lime-400 transition-transform duration-300 group-hover:scale-110">
                <s.icon size={22} />
              </div>
              <h3 className="font-display text-base font-semibold text-white">{s.name}</h3>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.2, delay: 0.2 + (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-lime-500 to-lime-300"
                />
              </div>
              <p className="mt-2 text-right text-xs font-semibold text-lime-400">{s.level}%</p>
            </motion.div>
          ))}
        </div>

        {/* toolbox */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="mr-2 flex items-center gap-2 font-display text-xs uppercase tracking-[0.3em] text-zinc-500">
            <Layers size={14} className="text-lime-400" /> Toolbox
          </span>
          {tools.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className="cursor-default rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-1.5 text-sm text-zinc-300 transition-colors hover:border-lime-400/50 hover:text-lime-300"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
