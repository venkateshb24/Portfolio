import { motion } from 'framer-motion'
import { MapPin, UserRound } from 'lucide-react'
import { Section } from '../components/Section'
import { profile, skillGroups, socials, timeline } from '../data/portfolio'
import { fadeUp, stagger, viewport } from '../lib/motion'

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A product-minded developer focused on craft, clarity, and dependable systems.">
      <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <motion.aside
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55 }}
          className="soft-card rounded-[28px] p-5"
        >
          <div className="project-visual mb-5 grid aspect-square place-items-center overflow-hidden rounded-3xl border border-white/8">
            <div className="grid h-28 w-28 place-items-center rounded-full border border-white/15 bg-zinc-950/70">
              <UserRound className="h-12 w-12 text-zinc-200" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-zinc-50">{profile.name}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{profile.role}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-zinc-400" />
            {profile.location}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </motion.aside>

        <div className="space-y-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ duration: 0.55 }}
            className="soft-card rounded-[28px] p-6 sm:p-8"
          >
            <p className="text-lg leading-8 text-zinc-300">
              I like building interfaces that feel calm at first glance and powerful when someone starts using them.
              My current focus is turning product ideas into clean React experiences backed by sensible APIs,
              reliable data models, and deployment habits that make iteration easier.
            </p>
            <p className="mt-5 text-base leading-7 text-zinc-500">
              I am especially interested in dashboards, developer tools, and systems where good typography,
              subtle motion, and strong information hierarchy can make complex workflows feel simple.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid gap-4 sm:grid-cols-2"
          >
            {timeline.map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="soft-card rounded-3xl p-5">
                <p className="text-sm font-semibold text-zinc-300">{item.period}</p>
                <h3 className="mt-3 text-lg font-semibold text-zinc-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {skillGroups.map(({ title, icon: Icon, items }) => (
          <motion.div key={title} variants={fadeUp} className="soft-card rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20">
            <Icon className="h-5 w-5 text-zinc-300" />
            <h3 className="mt-5 text-lg font-semibold text-zinc-100">{title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-400">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
