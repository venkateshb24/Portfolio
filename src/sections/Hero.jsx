import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { Button } from '../components/Button'
import { profile } from '../data/portfolio'
import { fadeUp, stagger } from '../lib/motion'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-44">
      <div className="grid-overlay absolute inset-0" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl">
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-tight text-zinc-50 sm:text-5xl lg:text-6xl"
          >
            {profile.headline}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            {profile.intro}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary" icon={Mail}>
              Contact Me
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
