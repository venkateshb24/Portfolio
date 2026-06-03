import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { profile } from '../data/portfolio'
import { fadeUp, viewport } from '../lib/motion'

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Have an idea or opportunity? Let's connect." className="pb-16 lg:pb-24 border-t border-white/8 pt-16 lg:pt-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        
        {/* Left Column: Contact Cards + Social Links */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-6"
        >
          {/* Stacked Info Cards */}
          <div className="space-y-4">
            {/* Location Card */}
            <div className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-4.5 transition duration-300 hover:border-white/12 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/8 bg-zinc-950/80 text-zinc-400 group-hover:text-zinc-200 transition duration-300">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold text-zinc-300 group-hover:text-zinc-150 transition duration-300">
                {profile.location}
              </span>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${profile.phone}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-4.5 transition duration-300 hover:border-white/12 hover:bg-white/[0.04]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/8 bg-zinc-950/80 text-zinc-400 group-hover:text-zinc-200 transition duration-300">
                <Phone className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold text-zinc-300 group-hover:text-zinc-150 transition duration-300">
                {profile.phone}
              </span>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-4.5 transition duration-300 hover:border-white/12 hover:bg-white/[0.04]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/8 bg-zinc-950/80 text-zinc-400 group-hover:text-zinc-200 transition duration-300">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-base font-semibold text-zinc-300 group-hover:text-zinc-150 transition duration-300 truncate block">
                  {profile.email}
                </span>
              </div>
            </a>
          </div>

          {/* Social circular icons */}
          <div className="flex items-center gap-4 pt-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/8 bg-white/[0.02] text-zinc-400 transition duration-300 hover:border-white/16 hover:bg-white/[0.06] hover:text-white hover:scale-[1.05]"
              aria-label="GitHub Profile"
            >
              <FaGithub className="h-6 w-6" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/8 bg-white/[0.02] text-zinc-400 transition duration-300 hover:border-white/16 hover:bg-white/[0.06] hover:text-white hover:scale-[1.05]"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="h-6 w-6" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Contact Form Card */}
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="soft-card rounded-[32px] p-6 sm:p-8 flex flex-col gap-5 border border-white/8 bg-zinc-950/30 backdrop-blur-md h-full justify-between"
        >
          <div className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-zinc-300">
                Name
                <input
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/70 px-4 text-zinc-100 outline-none transition placeholder:text-zinc-655 focus:border-white/25 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)] text-sm font-normal"
                  placeholder="Your name"
                />
              </label>
              <label className="text-sm font-semibold text-zinc-300">
                Email
                <input
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/70 px-4 text-zinc-100 outline-none transition placeholder:text-zinc-655 focus:border-white/25 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)] text-sm font-normal"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-zinc-300">
              Message
              <textarea
                className="mt-2 min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-4 text-zinc-100 outline-none transition placeholder:text-zinc-655 focus:border-white/25 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)] text-sm font-normal"
                placeholder="Tell me what you are building..."
              />
            </label>
          </div>
          <Button className="mt-2 w-full h-12 rounded-2xl" icon={Send}>
            Send Message
          </Button>
        </motion.form>
      </div>
    </Section>
  )
}
