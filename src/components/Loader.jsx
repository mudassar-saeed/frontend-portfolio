import { useEffect, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

export default function Loader() {
  const reducedMotion = usePrefersReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    function onLoad() {
      setTimeout(() => setHidden(true), reducedMotion ? 0 : 500)
    }
    if (document.readyState === 'complete') {
      onLoad()
    } else {
      window.addEventListener('load', onLoad)
      return () => window.removeEventListener('load', onLoad)
    }
  }, [reducedMotion])

  return (
    <div
      className={`fixed inset-0 z-999 flex items-center justify-center bg-[var(--bg)] transition-[opacity,visibility] duration-600 ${
        hidden ? 'opacity-0 invisible pointer-events-none' : ''
      }`}
    >
      <div className="flex items-center gap-2.5 font-mono text-sm text-[var(--text-secondary)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-[pulse_1s_ease-in-out_infinite]" />
        mudassar.dev
      </div>
    </div>
  )
}
