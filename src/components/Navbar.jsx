import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/portfolio'
import { Button } from './Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-end rounded-2xl border px-4 py-3 transition duration-300 md:justify-between ${
          scrolled
            ? 'border-white/10 bg-zinc-950/70 shadow-2xl shadow-black/30 backdrop-blur-2xl'
            : 'border-white/5 bg-zinc-950/35 backdrop-blur-xl'
        }`}
      >
        <div className="hidden w-24 md:block" aria-hidden="true" />

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button href={profile.resume} icon={Download} className="h-10 px-4" target="_blank" rel="noreferrer">
            Resume
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-100 md:hidden"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-zinc-950/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex gap-2">
            <Button href={profile.resume} icon={Download} className="flex-1" target="_blank" rel="noreferrer">
              Resume
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
