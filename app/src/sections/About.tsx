import { useEffect, useRef } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { Download, MapPin, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix])

  return <span ref={ref}>0{suffix}</span>
}

const stats = [
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 25, suffix: '+', label: 'Projects Completed' },
  { value: 12, suffix: '+', label: 'Happy Clients' },
  { value: 8, suffix: '+', label: 'Technologies' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Who I Am" title="About Me" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* photo card */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: 12 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md [perspective:1200px]"
          >
            <motion.div
              whileHover={{ rotateY: -8, rotateX: 5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="relative overflow-hidden rounded-3xl border border-lime-400/25 bg-gradient-to-b from-zinc-900 to-zinc-950 p-2 shadow-[0_20px_80px_rgba(163,230,53,0.12)]"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/assets/profile-full.jpg"
                  alt="Thiru"
                  className="h-[420px] w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-bold text-white">Thiru</p>
                    <p className="flex items-center gap-1 text-xs text-zinc-400">
                      <MapPin size={12} className="text-lime-400" /> India
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-lime-400/15 px-3 py-1 text-[11px] font-semibold text-lime-300">
                    <Sparkles size={12} /> Open to work
                  </span>
                </div>
              </div>
            </motion.div>

            {/* floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -right-4 -top-4 rounded-2xl glass px-4 py-3 text-center"
            >
              <p className="font-display text-2xl font-bold text-lime-400">3+</p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400">Years</p>
            </motion.div>
          </motion.div>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              A developer who loves blending <span className="text-lime-400">design</span>,{' '}
              <span className="text-lime-400">motion</span> and{' '}
              <span className="text-lime-400">technology</span>.
            </h3>
            <p className="mt-6 leading-relaxed text-zinc-400">
              I'm Thiru, a creative developer passionate about building modern web
              experiences — from interactive 3D interfaces to AI-powered products. I care
              deeply about the details: buttery-smooth animations, clean architecture and
              interfaces that feel alive.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              When I'm not shipping code, I'm exploring new tools, learning design systems
              and pushing side projects that keep my curiosity sharp.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl glass p-4 text-center transition-colors hover:border-lime-400/40"
                >
                  <p className="font-display text-3xl font-bold text-lime-400">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-lime-400/50 px-6 py-3 font-display text-sm font-semibold text-lime-400 transition-all duration-300 hover:bg-lime-400 hover:text-zinc-950"
            >
              <Download size={16} /> Download Résumé
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
