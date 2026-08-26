import { useEffect, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

const hasFinePointer =
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function CursorGlow() {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const glow = ref.current
    if (!glow || !hasFinePointer || reducedMotion) return

    function onMouseMove(e) {
      glow.style.left = `${e.clientX}px`
      glow.style.top = `${e.clientY}px`
      glow.classList.add('opacity-100')
    }
    function onMouseLeave() {
      glow.classList.remove('opacity-100')
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [reducedMotion])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hidden sm:block fixed w-[420px] h-[420px] rounded-full pointer-events-none z-1 opacity-0 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
      style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)' }}
    />
  )
}
