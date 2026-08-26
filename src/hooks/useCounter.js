import { useEffect, useRef, useState } from 'react'

export default function useCounter(target, { duration = 900, reducedMotion = false } = {}) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (reducedMotion) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCount(target)
              obs.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 },
      )
      observer.observe(node)
      return () => observer.disconnect()
    }

    let rafId
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          let startTime = null
          function step(ts) {
            if (!startTime) startTime = ts
            const progress = Math.min((ts - startTime) / duration, 1)
            setCount(Math.floor(progress * target))
            if (progress < 1) rafId = requestAnimationFrame(step)
            else setCount(target)
          }
          rafId = requestAnimationFrame(step)
          obs.unobserve(entry.target)
        })
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [target, duration, reducedMotion])

  return [ref, count]
}
