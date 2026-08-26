import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { skillGroups } from '../data/content.js'

export default function Skills() {
  return (
    <section id="skills" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHead
          eyebrow="Skills"
          title="The toolkit, front to back."
          description="Front-end fundamentals through backend and AI tooling, the full range I build with."
        />

        <Reveal
          as="div"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)] rounded-[var(--radius-md)] overflow-hidden"
        >
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-[var(--bg)] px-6 py-7 transition-colors duration-300 hover:bg-[var(--surface)]">
              <div className="font-mono text-xs text-[var(--accent)] mb-3.5">{group.rank}</div>
              <h3 className="text-lg mb-3.5">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[13px] text-[var(--text-secondary)] px-2.5 py-1.5 border border-[var(--border-strong)] rounded-[var(--radius-sm)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
