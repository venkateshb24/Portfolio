import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { skillGroups } from '../data/portfolio'
import { getSkillIcon } from '../lib/skillIcons'
import { fadeUp, stagger, viewport } from '../lib/motion'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stacks"
      title="Technologies I use to build polished web products."
      className="border-t border-white/8 pt-16 lg:pt-24"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="space-y-6"
      >
        {skillGroups.map(({ title, items }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="flex flex-col gap-4 border-b border-white/5 pb-6 last:border-0 last:pb-0 md:flex-row md:items-center"
          >
            <h3 className="w-full text-xs font-semibold uppercase tracking-wider text-zinc-400 md:w-48 md:flex-shrink-0">
              {title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {items.map((item) => {
                const { Icon, color } = getSkillIcon(item)
                return (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2 transition duration-300 hover:border-white/16 hover:bg-white/[0.05]"
                  >
                    <Icon className="h-5 w-5" style={{ color }} aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-300">{item}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
