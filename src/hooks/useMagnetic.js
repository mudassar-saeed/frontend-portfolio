import { useEffect, useRef } from 'react'

const hasFinePointer =
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function useMagnetic({ reducedMotion = false } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const btn = ref.current
    if (!btn || !hasFinePointer || reducedMotion) return

    function onMouseMove(e) {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      btn.style.transform = `translate(${x * 0.25}px,${y * 0.35}px)`
    }
    function onMouseLeave() {
      btn.style.transform = ''
    }

    btn.addEventListener('mousemove', onMouseMove)
    btn.addEventListener('mouseleave', onMouseLeave)
    return () => {
      btn.removeEventListener('mousemove', onMouseMove)
      btn.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [reducedMotion])

  return ref
}
