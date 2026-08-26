import { useEffect, useState } from 'react'

export default function useTypingEffect(phrases, { reducedMotion = false } = {}) {
  const [text, setText] = useState(reducedMotion ? phrases[0] : '')

  useEffect(() => {
    if (reducedMotion) {
      setText(phrases[0])
      return
    }

    let phraseIndex = 0
    let charIndex = 0
    let deleting = false
    let timeoutId

    function typeLoop() {
      const current = phrases[phraseIndex]
      if (!deleting) {
        charIndex++
        setText(current.slice(0, charIndex))
        if (charIndex === current.length) {
          deleting = true
          timeoutId = setTimeout(typeLoop, 1400)
          return
        }
      } else {
        charIndex--
        setText(current.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          phraseIndex = (phraseIndex + 1) % phrases.length
        }
      }
      timeoutId = setTimeout(typeLoop, deleting ? 35 : 65)
    }

    timeoutId = setTimeout(typeLoop, deleting ? 35 : 65)
    return () => clearTimeout(timeoutId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  return text
}
