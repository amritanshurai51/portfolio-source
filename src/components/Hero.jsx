import { useEffect, useRef, useState } from 'react'

const TITLES = ['Frontend Developer', 'React Specialist', 'UI/UX Enthusiast', 'Web Craftsman']

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timeout = useRef(null)

  useEffect(() => {
    const full = TITLES[titleIdx]
    if (!deleting && displayed.length < full.length) {
      timeout.current = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 70)
    } else if (!deleting && displayed.length === full.length) {
      timeout.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setTitleIdx((titleIdx + 1) % TITLES.length)
    }
    return () => clearTimeout(timeout.current)
  }, [displayed, deleting, titleIdx])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 900px 600px at 50% 50%, rgba(0,229,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div className="space-y-8 hero-mobile-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-medium text-cyan-300/70" style={{ fontFamily: 'Lexend, sans-serif' }}>
              Available for Opportunities
            </span>
          </div>

          <div>
            <h1 className="font-display text-6xl md:text-7xl font-extrabold leading-none mb-4" style={{ fontFamily: 'Lexend, sans-serif' }}>
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="grad-text glow-cyan">Amritanshu</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-white/50" style={{ fontFamily: 'Lexend, sans-serif', minHeight: '2.5rem' }}>
              <span className="text-violet-400 font-medium">{displayed}</span>
              <span className="blink text-cyan-400">|</span>
            </h2>
          </div>

          <p className="text-base text-white/50 leading-relaxed max-w-md" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Crafting pixel-perfect, highly interactive web experiences with React, Tailwind CSS, and a passion for clean, maintainable code. 1+ year building products at Meon Technologies.
          </p>

          <div className="flex flex-wrap gap-4 hero-actions">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
            </a>
            <a href="#contact" className="btn-ghost">Get In Touch</a>
          </div>

          {/* Stats */}
          <div className="flex gap-10 pt-4">
            {[['1+', 'Years Exp.'], ['3+', 'Projects'], ['5+', 'Tech Stack']].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-bold grad-text" style={{ fontFamily: 'Lexend, sans-serif' }}>{n}</div>
                <div className="text-xs text-white/40 mt-1" style={{ fontFamily: 'Lexend, sans-serif' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Avatar / Visual */}
        <div className="flex justify-center items-center">
          <div className="relative float">
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-400/10 scale-125" />
            <div className="absolute inset-0 rounded-full border border-violet-400/10 scale-150" />

            {/* Card */}
            <div
              className="relative border-glow w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, rgba(0,229,255,0.08) 60%, transparent 100%)',
                border: '1px solid rgba(0,229,255,0.2)',
              }}
            >
              <div className="text-center space-y-2">
                <div
                  className="text-8xl font-extrabold grad-text leading-none"
                  style={{ fontFamily: 'Lexend, sans-serif' }}
                >AR</div>
                <div className="text-sm text-white/40 tracking-widest uppercase" style={{ fontFamily: 'Lexend, sans-serif', fontSize: '0.65rem' }}>
                  Frontend Dev
                </div>
              </div>
              <div className="pulse-ring" />
            </div>

            {/* Floating chips */}
            {[
              { label: 'React', color: '#61dafb', top: '10%', left: '-12%' },
              { label: 'Tailwind', color: '#38bdf8', top: '70%', left: '-14%' },
              { label: 'Redux', color: '#7c3aed', top: '10%', right: '-12%' },
              { label: 'TypeScript', color: '#3178c6', top: '70%', right: '-14%' },
            ].map(({ label, color, ...pos }) => (
              <div
                key={label}
                className="absolute glass-card px-3 py-1.5 text-xs font-semibold"
                style={{ ...pos, color, borderColor: `${color}33`, fontFamily: 'Lexend, sans-serif', fontSize: '0.7rem' }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs tracking-widest text-white/50" style={{ fontFamily: 'Lexend, sans-serif', fontSize: '0.6rem' }}>SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent" />
      </div>
    </section>
  )
}
