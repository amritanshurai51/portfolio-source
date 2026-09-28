import { useEffect, useRef } from 'react'

const projects = [
  {
    title: 'OZEN — AI-Powered Skincare Platform',
    desc: 'Built a full-stack AI-powered platform for personalized skincare and grooming recommendations using React.js, FastAPI, and Claude’s multimodal API.',
    tags: ['React.js', 'Python', 'FastAPI', 'Claude API', 'Supabase', 'Stripe', 'Docker'],
    link: 'https://www.ozen.ae/',
    color: '#34d399',
    icon: '✨',
    highlights: [
      'Supabase authentication, user profiles, and AI scan storage',
      'Stripe payments and webhooks for credit-based AI scans',
      'Containerized with Docker for deployment on Railway',
    ],
  },
  {
    title: 'Canara Bank Securities Ltd.',
    period: 'Jan 2026',
    desc: 'Multi-step onboarding flow capturing user details and managing document uploads across multiple pages for Canara Bank Securities.',
    tags: ['HTML', 'CSS3', 'JavaScript (jQuery)', 'OCR'],
    link: 'https://live.meon.co.in/canmoney/individual',
    color: '#00e5ff',
    icon: '🏦',
    highlights: [
      'DigiLocker & OCR-based validation for PAN, signature, nominee, and income documents',
      'Real-time validation responses with logical flow control',
      'Restricts user progression on invalid document verification',
    ],
  },
  {
    title: 'Univest Re-KYC Platform',
    period: 'Aug 2025',
    desc: 'Re-KYC and RA-KYC flows for Univest — a large stock market platform — enabling users to update and resubmit their KYC details seamlessly.',
    tags: ['React.js (Vite)', 'Redux', 'HTML', 'CSS'],
    link: 'https://univest.in/',
    color: '#7c3aed',
    icon: '📈',
    highlights: [
      'API integration to fetch and pre-fill existing KYC data',
      'Seamless modification and resubmission of user KYC details',
      'Modified payload construction for backend verification',
    ],
  },
  {
    title: 'ChatWave - Real-Time Chat Application',
    period: 'Apr 2026',
    desc: 'Built a full-stack real-time chat app with JWT authentication, Socket.io WebSocket rooms, and live typing indicators for a seamless user experience.',
    tags: ['React.js', 'Node.js', 'Socket.io', 'MongoDB'],
    link: 'https://chat-app-n5xk.vercel.app/login',
    color: '#f472b6',
    icon: '💬',
    highlights: [
      'JWT authentication with secure user access flow',
      'Socket.io-powered real-time messaging, rooms, and typing indicators',
      'MongoDB-backed persistent message history across sessions',
    ],
  },
]

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.fade-up') || []
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 800px 400px at 20% 60%, rgba(0,229,255,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-accent-pink uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>What I've Built</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Featured <span className="grad-text">Projects</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="fade-up glass-card p-7 flex flex-col group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}
                >
                  {p.icon}
                </div>
                <div className="flex gap-2 items-center">
                  {p.period && <span className="tag">{p.period}</span>}
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                      title="View Project"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                    </a>
                  ) : (
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5" title="Private / Client Project">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                      </svg>
                    </span>
                  )}
                </div>
              </div>

              {/* Title + desc */}
              <h3
                className="text-lg font-bold text-heading mb-2 group-hover:transition-colors duration-300"
                style={{ fontFamily: 'Lexend, sans-serif', lineHeight: 1.3 }}
              >
                {p.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-5 flex-1" style={{ fontFamily: 'Lexend, sans-serif' }}>
                {p.desc}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-5">
                {p.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2 text-xs text-muted" style={{ fontFamily: 'Lexend, sans-serif' }}>
                    <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map(t => (
                  <span key={t} className="tag" style={{ color: p.color, borderColor: `${p.color}30`, background: `${p.color}08` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="fade-up text-center mt-14">
          <a
            href="https://github.com/amritanshurai51"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-3"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
