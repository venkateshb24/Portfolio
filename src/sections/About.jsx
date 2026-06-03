import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { fadeUp, viewport } from '../lib/motion'

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Product-minded developer focused on clean, dependable web systems.">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.55 }}
        className="max-w-3xl"
      >
        <div className="space-y-5">
          <p className="text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            I build modern web applications with clean UI, solid performance, and maintainable code. I enjoy turning ideas into
            well-structured React experiences backed by practical APIs and databases.
          </p>
          <p className="text-base leading-7 text-zinc-500 sm:text-lg sm:leading-8">
            I care about the small details that make software feel dependable — clear structure, consistent patterns, and interfaces
            that stay calm and readable as features grow.
          </p>
        </div>
      </motion.div>
    </Section>
  )
}
