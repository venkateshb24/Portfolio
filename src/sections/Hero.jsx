import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Button } from '../components/Button'
import { profile } from '../data/portfolio'
import { fadeUp, stagger } from '../lib/motion'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92svh] overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-28 lg:pt-40"
    >
      <div className="grid-overlay absolute inset-0" />
      <div className="hero-lighting pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-[calc(92svh-12rem)] max-w-7xl items-center justify-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="mb-4 text-base font-semibold text-zinc-300 sm:text-lg">
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-zinc-50 sm:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-lg font-semibold text-zinc-200 sm:text-xl">
            {profile.role}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-center text-base leading-8 text-zinc-400 sm:max-w-2xl sm:text-lg"
          >
            {profile.headline}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 flex items-center justify-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-zinc-400" />
            {profile.location}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <Button href="#projects" className="h-11 px-5">
              View Projects
            </Button>
            <Button href="#contact" variant="secondary" icon={ArrowUpRight} className="h-11 px-5">
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
