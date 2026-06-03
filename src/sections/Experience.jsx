import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {  X, ExternalLink, Download } from 'lucide-react'
import { Section } from '../components/Section'
import { experiences } from '../data/portfolio'
import { fadeUp, stagger, viewport } from '../lib/motion'

export function Experience() {
  const [activeCert, setActiveCert] = useState(null)

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Building practical experience through internships, projects, and continuous learning."
      className="border-t border-white/8 pt-16 lg:pt-24"
    >
      <div className="max-w-4xl">
        {/* Short supporting text */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.55 }}
          className="text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8 mb-16 max-w-5xl"
        >
          Hands-on work with modern web technologies, full stack applications, and product-focused development workflows.
        </motion.p>

        {/* Timeline container */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="relative border-l border-white/8 pl-6 ml-2 space-y-12 md:pl-10 md:ml-4"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="relative group flex flex-col md:flex-row md:items-start gap-4 md:gap-10"
            >
              {/* Timeline Indicator Node */}
              <span className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 border border-white/10 group-hover:border-white/30 transition duration-300">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 group-hover:bg-zinc-300 transition duration-300" />
              </span>

              {/* Year / Duration */}
              <div className="md:w-24 md:flex-shrink-0 text-sm font-mono font-medium text-zinc-500 md:pt-1 group-hover:text-zinc-400 transition duration-300">
                {exp.duration}
              </div>

              {/* Main Entry Details Split */}
              <div className="flex-1 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                {/* Left side details */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white transition duration-300">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                      <span className="text-sm text-zinc-400 font-medium">
                        {exp.company}
                      </span>
                      {exp.certificate && (
                        <button
                          onClick={() => setActiveCert({ img: exp.certificate, company: exp.company, role: exp.role })}
                          className="inline-flex items-center gap-1 rounded-full border border-emerald-500/10 bg-emerald-500/[0.03] px-2 py-0.5 text-[10px] font-medium text-emerald-400/90 transition hover:border-emerald-500/20 hover:bg-emerald-500/[0.06]"
                        >
                          
                          <span>Verify</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-zinc-400 max-w-2xl font-light">
                    {exp.description}
                  </p>

                  {/* Tech Stack tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-white/[0.02] border border-white/5 text-zinc-400 px-3 py-1 rounded-lg font-medium group-hover:border-white/10 group-hover:text-zinc-300 transition duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right side Certificate Preview Card */}
                {exp.certificate && (
                  <button
                    onClick={() => setActiveCert({ img: exp.certificate, company: exp.company, role: exp.role })}
                    className="group/cert relative block text-left w-40 h-24 rounded-xl border border-white/5 bg-zinc-950/40 overflow-hidden shadow-lg transition duration-300 hover:border-white/12 hover:scale-[1.03] mt-2 lg:mt-0 flex-shrink-0"
                  >
                    {/* Tiny certificate thumbnail image */}
                    <img
                      src={exp.certificate}
                      alt={`${exp.company} Certificate`}
                      className="w-full h-full object-cover object-center opacity-65 group-hover/cert:opacity-90 transition duration-300"
                    />
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/cert:opacity-100 flex items-center justify-center transition duration-300">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-white/90">
                        View Certificate
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-900/50">
                <div>
                  <h4 className="text-sm font-semibold text-zinc-100">
                    {activeCert.company}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {activeCert.role} Certificate
                  </p>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:text-white hover:bg-white/5 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body (Image Viewer) */}
              <div className="flex-1 overflow-auto bg-black/20 flex items-center justify-center p-4 min-h-[300px]">
                <img
                  src={activeCert.img}
                  alt={`${activeCert.company} Internship Certificate`}
                  className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-inner"
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10 bg-zinc-900/50">
                <a
                  href={activeCert.img}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <a
                  href={activeCert.img}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-600 shadow-md shadow-emerald-500/10 hover:shadow-emerald-600/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Full Image</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  )
}
