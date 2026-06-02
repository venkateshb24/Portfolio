import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-white/8 px-5 py-8 text-sm text-zinc-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
      <p>Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide.</p>
      <p>{profile.name} Portfolio</p>
    </footer>
  )
}
