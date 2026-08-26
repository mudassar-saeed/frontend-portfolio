import useMagnetic from '../hooks/useMagnetic.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

const base =
  'inline-flex items-center gap-2 rounded-[var(--radius-sm)] text-sm font-medium border border-transparent transition-[transform,background,border-color,color] duration-250 will-change-transform [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0'

const variants = {
  primary:
    'bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-0.5',
}

const sizes = {
  md: 'px-6 py-3.5',
  sm: 'px-4 py-2.5 text-[13px]',
}

export default function Button({
  as: Tag = 'a',
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className = '',
  children,
  ...props
}) {
  const reducedMotion = usePrefersReducedMotion()
  const magneticRef = useMagnetic({ reducedMotion })

  return (
    <Tag
      ref={magnetic ? magneticRef : undefined}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
