import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section id="experience" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHead eyebrow="Experience" title="Where I've worked and built." />

        <Reveal as="div" className="flex flex-col">
          {experience.map((item, i) => (
            <div
              key={item.role}
              className={`grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-8 py-6 sm:py-8 ${
                i !== 0 ? 'border-t border-[var(--border)]' : ''
              }`}
            >
              <div className="font-mono text-[13px] text-[var(--text-tertiary)] pt-1">{item.date}</div>
              <div>
                <div className="flex items-baseline gap-2.5 flex-wrap mb-2">
                  <h3 className="text-[19px]">{item.role}</h3>
                  <span
                    className={`font-mono text-[11px] px-2 py-[3px] rounded-full uppercase tracking-wide ${
                      item.tagVariant === 'accent'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'bg-[var(--signal-soft)] text-[var(--signal)]'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <p className="text-[15px] text-[var(--text-secondary)] max-w-[560px]">{item.body}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
