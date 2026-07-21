import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import HeroScene from '../components/three/HeroScene'

const roles = ['Creative Developer', 'AI Enthusiast', 'UI / UX Designer', 'Problem Solver']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative h-svh min-h-[640px] w-full overflow-hidden">
      {/* ambient background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />

      {/* 3D layer */}
      <HeroScene />

      {/* HTML overlay */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-10">
          <div className="max-w-2xl pt-16 md:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
              <span className="text-xs font-medium tracking-widest text-zinc-300">AVAILABLE FOR WORK</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mb-2 font-display text-sm uppercase tracking-[0.4em] text-zinc-400"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-7xl font-bold leading-[0.95] text-white sm:text-8xl lg:text-9xl"
            >
              THI<span className="text-lime-400 text-glow">RU</span>
            </motion.h1>

            <div className="mt-5 h-10 sm:h-12">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={roleIdx}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45 }}
                  className="font-display text-2xl font-medium text-lime-400 sm:text-4xl"
                >
                  {roles[roleIdx]}
                </motion.h2>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-6 max-w-md leading-relaxed text-zinc-400"
            >
              I craft immersive digital experiences where clean code meets bold design —
              turning ideas into interactive, pixel-perfect products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-lime-400 px-7 py-3.5 font-display text-sm font-semibold text-zinc-950 transition-all duration-300 hover:shadow-[0_0_36px_rgba(163,230,53,0.45)]"
              >
                View My Work
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="rounded-full border border-zinc-700 px-7 py-3.5 font-display text-sm font-semibold text-white transition-all duration-300 hover:border-lime-400 hover:text-lime-400"
              >
                Get In Touch
              </a>

              <div className="ml-1 flex items-center gap-3">
                {[
                  { icon: Github, href: 'https://github.com', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:hello@thiru.dev', label: 'Email' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="rounded-full glass p-2.5 text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-lime-400"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* scroll hint */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="pointer-events-auto absolute bottom-7 left-1/2 -translate-x-1/2"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-zinc-500"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em]">Scroll</span>
            <ArrowDown size={16} className="text-lime-400" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  )
}
