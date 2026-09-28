import { useState, useEffect } from 'react'

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

  return (
    <nav
      className={`site-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 backdrop-blur-xl nav-surface border-b border-white/5 shadow-lg shadow-black/20' : 'py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-display text-xl font-800 tracking-tight" style={{ fontFamily: 'Lexend, sans-serif', fontWeight: 800 }}>
          <span className="grad-text">AR</span>
          <span className="text-muted mx-1">·</span>
          <span className="text-secondary text-sm font-normal" style={{ fontFamily: 'Lexend, sans-serif' }}>dev</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {theme === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.9 13A9 9 0 0111 3.1 9 9 0 1020.9 13Z" />}
            </svg>
          </button>
          {/* CTA */}
          <a
            href="mailto:amritanshurai51@gmail.com"
            className="hidden md:block btn-primary text-sm"
            style={{ padding: '10px 24px' }}
          >
            <span>Hire Me</span>
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu md:hidden absolute top-full left-0 right-0 backdrop-blur-xl nav-surface border-b border-white/5 px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link text-lg" onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
          <a href="mailto:amritanshurai51@gmail.com" className="btn-primary text-center mt-2">
            <span>Hire Me</span>
          </a>
        </div>
      )}
    </nav>
  )
}
