import Button from './Button.jsx'
import Icon from './Icon.jsx'
import useCounter from '../hooks/useCounter.js'
import useTypingEffect from '../hooks/useTypingEffect.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { heroStats, typingPhrases } from '../data/content.js'

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const typed = useTypingEffect(typingPhrases, { reducedMotion })

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-[var(--header-h)] relative border-b border-[var(--border)]"
    >
      <div className="hero-grid-bg absolute inset-0 opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="relative z-2 w-full max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-center">
        <div>
          <div className="font-mono text-[15px] text-[var(--accent)] mb-7 flex items-center gap-2.5 min-h-5">
            <span>{typed}</span>
            <span className="inline-block w-2 h-4 bg-[var(--signal)] animate-[blink_1s_step-end_infinite]" aria-hidden="true" />
          </div>
          <h1 className="text-[clamp(38px,6vw,68px)] mb-5">
            Muhammad Mudassar
            <br />
            <span className="text-[var(--accent)]">Saeed.</span>
          </h1>
          <p className="text-lg md:text-[19px] text-[var(--text-secondary)] max-w-[520px] mb-10">
            Turning ideas into responsive, user-friendly websites: front-end development, React apps, and thoughtful AI integrations.
          </p>
          <div className="flex gap-3.5 flex-wrap mb-16">
            <Button href="#projects" variant="primary">View Projects</Button>
            <Button href="#contact" variant="ghost">Get in Touch</Button>
            <Button
              href="/assets/Muhammad-Mudassar-Saeed-Resume.pdf"
              download
              target="_blank"
              rel="noopener"
              variant="ghost"
            >
              <Icon name="download" />
              Resume
            </Button>
          </div>
          <div className="flex gap-8 md:gap-12 pt-8 border-t border-[var(--border)]">
            {heroStats.map((stat) => (
              <Stat key={stat.label} count={stat.count} label={stat.label} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>

        <div className="aspect-[4/5] max-w-[320px] md:max-w-none rounded-[var(--radius-md)] bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-tertiary)] font-mono text-[13px] overflow-hidden p-5">
          <img
            src="/assets/images/profile.png"
            alt="Portrait of Muhammad Mudassar Saeed"
            className="w-full h-full object-contain"
            onError={(e) => {
              e.currentTarget.parentElement.textContent = 'Add profile.png to public/assets/images/'
            }}
          />
        </div>
      </div>
    </section>
  )
}

function Stat({ count, label, reducedMotion }) {
  const [ref, value] = useCounter(count, { reducedMotion })
  return (
    <div>
      <div ref={ref} className="font-display text-[30px] font-semibold text-[var(--text-primary)]">
        {value}
      </div>
      <div className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wide mt-1">{label}</div>
    </div>
  )
}
