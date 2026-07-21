import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Github, Linkedin, Mail, Send, Twitter } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:hello@thiru.dev?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="absolute bottom-0 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-lime-400/8 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading eyebrow="Let's Connect" title="Get In Touch" />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Have an idea?
              <br />
              Let's build something <span className="text-lime-400 text-glow">extraordinary</span>.
            </h3>
            <p className="mt-5 max-w-md leading-relaxed text-zinc-400">
              I'm always open to new opportunities, collaborations and interesting projects.
              Drop a message — I usually reply within a day.
            </p>

            <a
              href="mailto:hello@thiru.dev"
              className="mt-8 inline-flex items-center gap-3 rounded-2xl glass px-6 py-4 transition-all duration-300 hover:border-lime-400/40"
            >
              <span className="rounded-full bg-lime-400/15 p-2.5 text-lime-400">
                <Mail size={18} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-zinc-500">Email me at</span>
                <span className="font-display font-semibold text-white">hello@thiru.dev</span>
              </span>
            </a>

            <div className="mt-8 flex gap-3">
              {[
                { icon: Github, href: 'https://github.com' },
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Twitter, href: 'https://x.com' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.12, y: -3 }}
                  className="rounded-full glass p-3 text-zinc-400 transition-colors hover:text-lime-400"
                  aria-label={`social link ${i + 1}`}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4 rounded-3xl glass p-7"
          >
            {[
              { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
              { key: 'email', label: 'Your Email', type: 'email', placeholder: 'john@example.com' },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  {f.label}
                </label>
                <input
                  required
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key as 'name' | 'email']}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-lime-400/60"
                />
              </div>
            ))}
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about your project…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-lime-400/60"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 py-3.5 font-display text-sm font-bold text-zinc-950 transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(163,230,53,0.4)]"
            >
              Send Message <Send size={15} />
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* footer */}
      <footer className="relative mt-24 border-t border-zinc-900 pt-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} <span className="font-display font-semibold text-zinc-300">Thiru</span> — Crafted with React, Three.js & ☕
          </p>
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-lime-400"
          >
            Back to top
            <span className="rounded-full glass p-2 transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </footer>
    </section>
  )
}
