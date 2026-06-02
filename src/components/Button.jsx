import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'border-white/10 bg-white text-zinc-950 hover:bg-zinc-200 shadow-[0_0_40px_rgba(255,255,255,0.12)]',
  secondary: 'border-white/10 bg-white/[0.04] text-zinc-100 hover:bg-white/[0.08]',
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
  const classes = `inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`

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
