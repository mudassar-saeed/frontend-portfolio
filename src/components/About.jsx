import Eyebrow from './Eyebrow.jsx'
import Reveal from './Reveal.jsx'
import { aboutFacts } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-10 md:gap-16 items-start">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h2 className="mb-6 text-[clamp(26px,3.5vw,34px)]">Front-end focused, full-stack capable.</h2>
          <div className="space-y-[18px] text-[var(--text-secondary)] text-base">
            <p>
              I&apos;m a front-end developer based in Pakistan, currently building interfaces at RK TechTribe while
              taking on freelance projects on the side. My core strength is turning a design or a rough idea into a
              fast, responsive interface, using React, Tailwind, and vanilla JavaScript as my main tools.
            </p>
            <p>
              I also work across the stack when a project calls for it, building backends with PHP, SQL, and MySQL,
              and increasingly folding AI integrations and prompt engineering into the products I build. I completed
              my BSIT at Govt Graduate College Burewala, where a hospital management system became my final year
              project, and my first real lesson in shipping something end-to-end.
            </p>
            <p>
              Longer term, I&apos;m working toward running my own software house; for now, that means treating every
              freelance project and personal build like it already has that bar.
            </p>
          </div>
        </Reveal>

        <Reveal className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] px-6">
          {aboutFacts.map((fact, i) => (
            <div key={fact.label} className={`py-5 ${i !== 0 ? 'border-t border-[var(--border)]' : ''}`}>
              <div className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wide">{fact.label}</div>
              <div className="mt-1.5 text-[15px] text-[var(--text-primary)]">{fact.value}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
