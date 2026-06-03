import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'border-white/10 bg-white text-zinc-950 shadow-[0_16px_48px_rgba(255,255,255,0.13)] hover:bg-zinc-200 hover:shadow-[0_18px_60px_rgba(255,255,255,0.18)]',
  secondary:
    'border-white/12 bg-white/[0.035] text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.075]',
  ghost: 'border-transparent bg-transparent text-zinc-300 hover:bg-white/[0.06] hover:text-white',
}

export function Button({
  children,
  href,
  variant = 'primary',
  icon: Icon = ArrowRight,
  className = '',
  ...props
}) {
  const classes = `inline-flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
        {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      </a>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
    </button>
  )
}
