import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import useReveal from '../hooks/useReveal.js'

export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const reducedMotion = usePrefersReducedMotion()
  const [ref, inView] = useReveal({ reducedMotion })

  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in-view' : ''} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
