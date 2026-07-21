import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const timeline = [
  {
    icon: Briefcase,
    period: '2024 — Present',
    role: 'Creative Developer',
    org: 'SocialEagle.ai',
    points: [
      'Building AI-powered social media automation products',
      'Crafting interactive front-ends with React and motion design',
    ],
  },
  {
    icon: Briefcase,
    period: '2023 — 2024',
    role: 'Front-End Developer',
    org: 'Freelance',
    points: [
      'Shipped responsive websites and dashboards for clients',
      'Delivered 3D / WebGL landing pages that boosted engagement',
    ],
  },
  {
    icon: GraduationCap,
    period: '2020 — 2024',
    role: 'Computer Science',
    org: 'B.E. / B.Tech',
    points: [
      'Graduated with a focus on software engineering & web tech',
      'Led college tech-club projects and hackathon teams',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-lime-400/5 blur-[120px]" />
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <SectionHeading eyebrow="My Journey" title="Experience & Education" />

        <div className="relative">
          {/* vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[22px] top-0 h-full w-px origin-top bg-gradient-to-b from-lime-400 via-lime-400/40 to-transparent sm:left-1/2"
          />

          <div className="space-y-12">
            {timeline.map((item, i) => {
              const left = i % 2 === 0
              return (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex sm:items-center ${
                    left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* node */}
                  <div className="absolute left-[22px] z-10 -translate-x-1/2 sm:left-1/2">
                    <div className="animate-pulse-ring flex h-11 w-11 items-center justify-center rounded-full border border-lime-400/50 bg-zinc-950 text-lime-400">
                      <item.icon size={18} />
                    </div>
                  </div>

                  {/* card */}
                  <div
                    className={`ml-16 w-full sm:ml-0 sm:w-[calc(50%-3rem)] ${
                      left ? 'sm:mr-auto' : 'sm:ml-auto'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="rounded-2xl glass p-6 transition-colors duration-300 hover:border-lime-400/40"
                    >
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime-400">
                        {item.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">{item.role}</h3>
                      <p className="text-sm font-medium text-zinc-500">{item.org}</p>
                      <ul className="mt-4 space-y-2">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex gap-2 text-sm leading-relaxed text-zinc-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
