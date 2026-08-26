import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { processSteps } from '../data/content.js'

export default function Process() {
  return (
    <section id="process" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHead eyebrow="Work Process" title="How a project moves from idea to delivery." />

        <Reveal as="div" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {processSteps.map((step, i) => (
            <div
              key={step.num}
              className={`pt-5 border-t-2 ${i === 0 ? 'border-[var(--accent)]' : 'border-[var(--border)]'}`}
            >
              <div className="font-mono text-xs text-[var(--text-tertiary)] mb-2.5">{step.num}</div>
              <h3 className="text-[17px] mb-2">{step.title}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{step.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
