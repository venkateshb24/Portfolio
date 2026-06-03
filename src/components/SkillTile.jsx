import { getSkillIcon } from '../lib/skillIcons'

export function SkillTile({ name }) {
  const { Icon, color } = getSkillIcon(name)

  return (
    <div className="group flex flex-col items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-5 transition duration-300 hover:border-white/16 hover:bg-white/[0.06]">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/8 bg-zinc-950/80">
        <Icon className="h-6 w-6" style={{ color }} aria-hidden="true" />
      </div>
      <span className="text-center text-xs font-medium leading-tight text-zinc-400 transition group-hover:text-zinc-300">
        {name}
      </span>
    </div>
  )
}
