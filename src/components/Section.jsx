import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../lib/motion'

export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10 ${className}`}>
      {(eyebrow || title) && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 max-w-3xl"
        >
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase text-zinc-400">{eyebrow}</p>
          ) : null}
          {title ? (
            <h2 className="text-3xl font-semibold leading-tight text-zinc-50 sm:text-4xl lg:text-5xl">{title}</h2>
          ) : null}
        </motion.div>
      )}
      {children}
    </section>
  )
}
