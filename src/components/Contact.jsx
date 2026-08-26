import Eyebrow from './Eyebrow.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { contactLinks } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="py-12 md:py-20">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col sm:flex-row sm:justify-between sm:items-end flex-wrap gap-10">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="text-[clamp(32px,5vw,52px)] max-w-[560px]">Have a project? Let&apos;s talk.</h2>
        </Reveal>
        <Reveal as="div" className="flex flex-col gap-3.5 items-start">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener' : undefined}
              className="flex items-center gap-2.5 text-[15px] text-[var(--text-secondary)] transition-colors duration-250 hover:text-[var(--accent)] hover:gap-3.5 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0"
            >
              <Icon name={link.icon} />
              {link.label}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
