import Eyebrow from './Eyebrow.jsx'
import Reveal from './Reveal.jsx'

export default function SectionHead({ eyebrow, title, description }) {
  return (
    <Reveal className="max-w-[620px] mb-16">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(28px,4vw,40px)]">{title}</h2>
      {description && <p className="mt-4 text-[17px] text-[var(--text-secondary)]">{description}</p>}
    </Reveal>
  )
}
