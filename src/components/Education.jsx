import Eyebrow from './Eyebrow.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function Education() {
  return (
    <section id="education" className="py-12 md:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <Reveal>
          <Eyebrow>Education</Eyebrow>
          <div className="border border-[var(--border)] rounded-[var(--radius-md)] p-7">
            <h3 className="text-[19px] mb-1.5">BS Information Technology</h3>
            <div className="font-mono text-[13px] text-[var(--text-tertiary)] mb-4">
              Govt Graduate College Burewala &middot; 2021 – 2025
            </div>
            <p className="text-[14.5px] text-[var(--text-secondary)]">
              Final year project: Medicare HMS, a full-stack Hospital Management System covering patients,
              appointments, billing, and admin workflows.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <Eyebrow>Certifications</Eyebrow>
          <div className="border border-dashed border-[var(--border-strong)] rounded-[var(--radius-md)] px-7 py-10 text-center text-[14px] text-[var(--text-tertiary)]">
            <Icon name="award" className="w-7 h-7 mx-auto mb-3.5 text-[var(--text-tertiary)]" />
            <div>No certifications listed yet. Check back soon.</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
