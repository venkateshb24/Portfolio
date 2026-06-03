import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, GitBranch, ShieldCheck } from 'lucide-react'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { featureIcons, projects } from '../data/portfolio'
import { fadeUp, stagger, viewport } from '../lib/motion'

export function Projects() {
  return (
    <Section id="projects" className="border-t border-white/8 pt-16 lg:pt-24">
      {/* Custom section header with "View All" action button */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase text-zinc-400">Projects</p>
          <h2 className="text-3xl font-semibold leading-tight text-zinc-50 sm:text-4xl lg:text-5xl">
            Dashboard-grade project showcases with clean hierarchy.
          </h2>
        </div>
        <div className="flex-shrink-0">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition duration-300 hover:border-white/16 hover:bg-white/[0.06] hover:text-white"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project, index) => {
          return (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group soft-card overflow-hidden rounded-3xl transition duration-300 hover:border-white/16 hover:shadow-glow flex flex-col h-full justify-between"
            >
              {/* Project screenshot header wrapper */}
              <div className="project-visual relative h-52 overflow-hidden border-b border-white/8">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.05]"
                  />
                )}
              </div>
              
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-50 group-hover:text-white transition duration-300">
                    {project.title}
                  </h3>
                  <p className="mt-3 min-h-[96px] text-sm leading-6 text-zinc-400 font-light">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400 font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 flex gap-2">
                  <Button href={project.github} variant="secondary" icon={GitBranch} className="h-10 flex-1 px-3">
                    GitHub
                  </Button>
                  <Button href={project.demo} variant="ghost" icon={ExternalLink} className="h-10 flex-1 px-3">
                    Demo
                  </Button>
                </div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>
    </Section>
  )
}
