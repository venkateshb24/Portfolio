import { motion } from 'framer-motion'
import { GitBranch, Mail, Network, Send } from 'lucide-react'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { profile } from '../data/portfolio'
import { fadeUp, viewport } from '../lib/motion'

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Have an idea or opportunity? Let's connect." className="pb-10">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55 }}
          className="soft-card rounded-[28px] p-6 sm:p-8"
        >
          <p className="text-base leading-7 text-zinc-400">
            I am open to frontend, full-stack, dashboard, and product engineering work. Send a quick note and I will
            get back with context, availability, and next steps.
          </p>
          <div className="mt-8 space-y-3">
            {[
              [Mail, profile.email, `mailto:${profile.email}`],
              [GitBranch, 'GitHub profile', profile.github],
              [Network, 'LinkedIn profile', profile.linkedin],
            ].map(([Icon, label, href]) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-4 w-4 text-zinc-300" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="glass-panel rounded-[28px] p-5 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-zinc-300">
              Name
              <input
                className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/70 px-4 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-white/40 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
                placeholder="Your name"
              />
            </label>
            <label className="text-sm font-medium text-zinc-300">
              Email
              <input
                className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/70 px-4 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-white/40 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
                placeholder="you@example.com"
                type="email"
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-medium text-zinc-300">
            Message
            <textarea
              className="mt-2 min-h-40 w-full resize-y rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-4 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-white/40 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
              placeholder="Tell me what you are building..."
            />
          </label>
          <Button className="mt-5 w-full" icon={Send}>
            Send Message
          </Button>
        </motion.form>
      </div>
    </Section>
  )
}
