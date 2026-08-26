import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import useTheme from '../hooks/useTheme.js'
import useScrollProgress from '../hooks/useScrollProgress.js'
import useActiveSection from '../hooks/useActiveSection.js'
import { navLinks } from '../data/content.js'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { scrolled, progress } = useScrollProgress()
  const active = useActiveSection(sectionIds)
  const [navOpen, setNavOpen] = useState(false)
  const navRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : ''
    const mainEl = document.querySelector('main')
    const footerEl = document.querySelector('footer')
    if (mainEl) mainEl.inert = navOpen
    if (footerEl) footerEl.inert = navOpen
  }, [navOpen])

  useEffect(() => {
    function onClick(e) {
      if (!navOpen) return
      if (navRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return
      setNavOpen(false)
    }
    function onKeyDown(e) {
      if (e.key === 'Escape' && navOpen) {
        setNavOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [navOpen])

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.5 bg-[var(--accent)] z-998 transition-[width] duration-100 ease-linear"
        style={{ width: `${progress}%` }}
      />
      <header
        className={`site-header fixed top-0 left-0 right-0 h-[var(--header-h)] z-100 flex items-center border-b transition-colors duration-300 ${
          scrolled ? 'border-[var(--border)]' : 'border-transparent'
        }`}
      >
        <div className="max-w-[1120px] w-full mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="font-mono font-semibold text-[17px] flex items-center gap-2">
            <span className="text-[var(--accent)]">&lt;</span>MS<span className="text-[var(--accent)]">/&gt;</span>
          </a>

          <nav id="site-nav" ref={navRef}>
            <ul className="hidden md:flex md:gap-8">
              {navLinks.map((link) => (
                <NavItem key={link.href} link={link} active={active} onClick={() => setNavOpen(false)} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-secondary)] transition-colors duration-250 hover:text-[var(--accent)] hover:border-[var(--accent)]"
            >
              <Icon name={theme === 'dark' ? 'moon' : 'sun'} className="w-4 h-4" />
            </button>
            <button
              ref={toggleRef}
              onClick={() => setNavOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={navOpen}
              aria-controls="site-nav"
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] text-[var(--text-primary)]"
            >
              <span
                className="w-5 h-[1.5px] bg-current transition-transform duration-300"
                style={navOpen ? { transform: 'translateY(6.5px) rotate(45deg)' } : undefined}
              />
              <span
                className="w-5 h-[1.5px] bg-current transition-opacity duration-300"
                style={navOpen ? { opacity: 0 } : undefined}
              />
              <span
                className="w-5 h-[1.5px] bg-current transition-transform duration-300"
                style={navOpen ? { transform: 'translateY(-6.5px) rotate(-45deg)' } : undefined}
              />
            </button>
          </div>
        </div>

        {navOpen && (
          <ul className="md:hidden fixed top-[var(--header-h)] left-0 right-0 bottom-0 z-99 flex flex-col gap-6 bg-[var(--bg)] p-8">
            {navLinks.map((link) => (
              <NavItem key={link.href} link={link} active={active} onClick={() => setNavOpen(false)} large />
            ))}
          </ul>
        )}
      </header>
    </>
  )
}

function NavItem({ link, active, onClick, large = false }) {
  const isActive = active === link.href.slice(1)
  return (
    <li>
      <a
        href={link.href}
        onClick={onClick}
        className={`relative inline-block py-1 transition-colors duration-250 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-[var(--accent)] after:transition-[width] after:duration-250 ${
          large ? 'text-2xl' : 'text-sm'
        } ${
          isActive
            ? 'text-[var(--text-primary)] after:w-full'
            : 'text-[var(--text-secondary)] after:w-0 hover:text-[var(--text-primary)] hover:after:w-full'
        }`}
      >
        {link.label}
      </a>
    </li>
  )
}
