import { motion } from 'framer-motion'
import { ExternalLink, GitBranch, LineChart, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { featureIcons, projects } from '../data/portfolio'
import { fadeUp, stagger, viewport } from '../lib/motion'

const featured = projects.find((project) => project.featured)
const secondaryProjects = projects.filter((project) => !project.featured)

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Dashboard-grade project showcases with clean hierarchy and polished interactions.">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.6 }}
        className="soft-card overflow-hidden rounded-[32px]"
      >
        <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-zinc-200">
              <Sparkles className="h-4 w-4" />
              Featured build
            </div>
            <h3 className="text-3xl font-semibold text-zinc-50 sm:text-4xl">{featured.title}</h3>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">{featured.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {featured.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {featured.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/8 bg-zinc-950/50 p-4">
                  <p className="text-2xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-1 text-xs text-zinc-500">{metric.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={featured.github} variant="secondary" icon={GitBranch}>
                GitHub
              </Button>
              <Button href={featured.demo} icon={ExternalLink}>
                Live Demo
              </Button>
            </div>
          </div>

          <div className="project-visual relative min-h-[460px] overflow-hidden border-t border-white/8 p-5 lg:border-l lg:border-t-0">
            <div className="absolute inset-x-8 top-8 rounded-3xl border border-white/10 bg-zinc-950/80 p-4 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-100">PaceUp analytics</p>
                  <p className="text-xs text-zinc-500">Goal progress overview</p>
                </div>
                <LineChart className="h-5 w-5 text-zinc-300" />
              </div>
              <div className="flex h-32 items-end gap-2">
                {[58, 44, 72, 66, 88, 76, 96, 82].map((height, index) => (
                  <div key={height + index} className="flex-1 rounded-t-lg bg-zinc-200/70" style={{ height }} />
                ))}
              </div>
            </div>
            <div className="absolute bottom-8 left-7 right-16 rounded-3xl border border-white/10 bg-zinc-950/86 p-4 shadow-2xl backdrop-blur">
              <p className="mb-4 text-sm font-semibold text-zinc-100">Feature highlights</p>
              <div className="space-y-3">
                {featured.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] px-3 py-3">
                    <ShieldCheck className="h-4 w-4 text-zinc-300" />
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {secondaryProjects.map((project, index) => {
          const Icon = featureIcons[index % featureIcons.length]
          return (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group soft-card overflow-hidden rounded-3xl transition duration-300 hover:border-white/20 hover:shadow-glow"
            >
              <div className="project-visual relative h-52 overflow-hidden border-b border-white/8">
                <div className="absolute inset-5 rounded-3xl border border-white/10 bg-zinc-950/72 p-4 transition duration-500 group-hover:scale-[1.03]">
                  <Icon className="h-6 w-6 text-zinc-300" />
                  <div className="mt-10 grid grid-cols-3 gap-2">
                    <span className="h-16 rounded-2xl bg-white/[0.08]" />
                    <span className="h-16 rounded-2xl bg-white/[0.12]" />
                    <span className="h-16 rounded-2xl bg-white/[0.06]" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-zinc-50">{project.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-zinc-500">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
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
