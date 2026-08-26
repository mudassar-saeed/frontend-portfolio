import Icon from './Icon.jsx'
import { footerSocials } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="max-w-[1120px] mx-auto px-6 py-8 flex items-center justify-between flex-wrap gap-4">
      <p className="text-[13px] text-[var(--text-tertiary)]">
        &copy; {new Date().getFullYear()} Muhammad Mudassar Saeed. All rights reserved.
      </p>
      <div className="flex gap-5">
        {footerSocials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener"
            aria-label={social.label}
            className="text-[var(--text-tertiary)] transition-colors duration-250 hover:text-[var(--accent)] [&_svg]:w-4 [&_svg]:h-4"
          >
            <Icon name={social.icon} />
          </a>
        ))}
      </div>
    </footer>
  )
}
