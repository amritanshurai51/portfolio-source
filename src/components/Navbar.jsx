import { useState, useEffect } from 'react'

export default function Navbar() {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 backdrop-blur-xl bg-[rgba(5,11,24,0.85)] border-b border-white/5 shadow-lg shadow-black/20' : 'py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-display text-xl font-800 tracking-tight" style={{ fontFamily: 'Lexend, sans-serif', fontWeight: 800 }}>
          <span className="grad-text">AR</span>
          <span className="text-white/30 mx-1">·</span>
          <span className="text-white/70 text-sm font-normal" style={{ fontFamily: 'Lexend, sans-serif' }}>dev</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>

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
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-cyan-400 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 backdrop-blur-xl bg-[rgba(5,11,24,0.95)] border-b border-white/5 px-6 py-6 flex flex-col gap-5">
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
