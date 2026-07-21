import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

type Project = {
  index: string
  title: string
  description: string
  tags: string[]
  gradient: string
}

const projects: Project[] = [
  {
    index: '01',
    title: 'Immersive 3D Portfolio',
    description:
      'A WebGL-powered personal portfolio with real-time 3D scenes, particle systems and physics-based motion.',
    tags: ['React', 'Three.js', 'R3F'],
    gradient: 'from-lime-400/30 via-emerald-500/10 to-transparent',
  },
  {
    index: '02',
    title: 'AI Content Platform',
    description:
      'Social media automation suite that generates, schedules and analyzes content with LLM-driven insights.',
    tags: ['AI', 'Node.js', 'React'],
    gradient: 'from-emerald-400/30 via-lime-500/10 to-transparent',
  },
  {
    index: '03',
    title: 'E-Commerce Experience',
    description:
      'Conversion-focused storefront with 3D product previews, micro-interactions and a headless architecture.',
    tags: ['Next.js', 'Stripe', '3D'],
    gradient: 'from-lime-300/25 via-teal-400/10 to-transparent',
  },
  {
    index: '04',
    title: 'Analytics Dashboard',
    description:
      'Real-time data visualization platform with animated charts, custom reports and role-based access.',
    tags: ['TypeScript', 'D3', 'SQL'],
    gradient: 'from-green-400/25 via-lime-400/10 to-transparent',
  },
]

function TiltCard({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 180, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="[perspective:1100px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 transition-colors duration-300 hover:border-lime-400/40"
      >
        {/* cover */}
        <div className={`relative h-52 bg-gradient-to-br ${project.gradient} grid-bg`}>
          <span
            className="absolute right-5 top-3 font-display text-7xl font-bold text-stroke-white"
            style={{ transform: 'translateZ(40px)' }}
          >
            {project.index}
          </span>
          <div className="absolute bottom-4 left-5 flex gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-zinc-950/70 px-3 py-1 text-[11px] font-medium text-lime-300 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* body */}
        <div className="p-6" style={{ transform: 'translateZ(24px)' }}>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-lime-300">
              {project.title}
            </h3>
            <div className="flex gap-2">
              <button
                aria-label="View source"
                className="rounded-full glass p-2 text-zinc-400 transition-all hover:scale-110 hover:text-lime-400"
              >
                <Github size={16} />
              </button>
              <button
                aria-label="Open project"
                className="rounded-full glass p-2 text-zinc-400 transition-all hover:scale-110 hover:text-lime-400"
              >
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
        </div>

        {/* hover glow */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -inset-24 bg-lime-400/10 blur-3xl" />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Selected Work" title="Featured Projects" />
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((p, i) => (
            <TiltCard key={p.index} project={p} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-zinc-300 transition-colors hover:text-lime-400"
          >
            See more on GitHub
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
