import { useEffect, useRef } from 'react'

const experiences = [
  {
    company: 'Meon Technologies',
    link: 'https://meon.co.in/',
    role: 'Frontend Developer',
    period: 'Jan 2025 — Present',
    type: 'Full-time',
    location: 'Noida, India',
    color: '#00e5ff',
    points: [
      'Developed frontend interfaces in a product-based environment aligned with customer requirements and Figma designs.',
      'Built interactive and responsive web applications with dynamic UI behavior and client-specific functionalities.',
      'Designed and customized KYC workflows using drag-and-drop interfaces, improving usability and configuration efficiency.',
    ],
  },
  {
    company: 'Jspider',
    link: 'https://jspiders.com/',
    role: 'Java Full Stack Developer (Training)',
    period: 'Oct 2023 — Aug 2024',
    type: 'Training',
    location: 'Noida, India',
    color: '#7c3aed',
    points: [
      'Led end-to-end development of web applications covering both frontend and backend technologies.',
      'Applied efficient database solutions using MySQL and Oracle SQL, optimizing data retrieval and storage.',
    ],
  },
]

export default function Experience() {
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
    <section id="experience" ref={sectionRef} className="py-28 relative">
      {/* bg tint */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 800px 400px at 80% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-accent-violet uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>Career Path</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
            My <span className="grad-text">Experience</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="experience-timeline absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-violet-400/40 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={exp.company} className="fade-up flex gap-8" style={{ transitionDelay: `${i * 120}ms` }}>
                {/* Dot */}
                <div className="flex-shrink-0 mt-0 md:mt-2">
                  <div className="timeline-dot" style={{ background: exp.color, boxShadow: `0 0 0 4px ${exp.color}20, 0 0 20px ${exp.color}40` }} />
                </div>

                {/* Card */}
                <div className="flex-1 glass-card p-6 pb-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent-cyan transition-colors"
                        >
                          {exp.company}
                        </a>
                      </h3>
                      <p className="themed-accent text-sm font-medium mt-0.5" style={{ color: exp.color, fontFamily: 'Lexend, sans-serif' }}>{exp.role}</p>
                    </div>
                    <div className="experience-meta text-right">
                      <div className="tag">{exp.type}</div>
                      <p className="text-xs text-muted mt-1.5" style={{ fontFamily: 'Lexend, sans-serif' }}>{exp.period}</p>
                      <p className="text-xs text-muted" style={{ fontFamily: 'Lexend, sans-serif' }}>{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.points.map((p, j) => (
                      <li key={j} className="flex gap-3 text-sm text-muted leading-relaxed" style={{ fontFamily: 'Lexend, sans-serif' }}>
                        <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
