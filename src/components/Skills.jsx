import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    label: 'Frontend Technologies',
    icon: '⚡',
    color: '#00e5ff',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    label: 'State Management',
    icon: '🔄',
    color: '#34d399',
    skills: ['Redux', 'Redux Toolkit', 'Context API'],
  },
  {
    label: 'UI & Responsive Design',
    icon: '⚛️',
    color: '#7c3aed',
    skills: ['Tailwind CSS', 'Material UI', 'Bootstrap', 'Responsive Web Design', 'Accessibility', 'Figma (Design-to-Code)'],
  },
  {
    label: 'API & Integration',
    icon: '🔗',
    color: '#a78bfa',
    skills: ['RESTful APIs', 'WebSockets', 'Axios', 'Fetch API', 'Postman', 'DigiLocker Integration', 'OCR Integration'],
  },
  {
    label: 'Testing & Performance',
    icon: '🧪',
    color: '#60a5fa',
    skills: ['Jest', 'React Testing Library', 'Performance Optimization', 'Debugging'],
  },
  {
    label: 'Developer Tools & DevOps',
    icon: '🛠',
    color: '#f472b6',
    skills: ['Git', 'GitHub', 'Bitbucket', 'Docker', 'CI/CD Pipelines', 'VS Code', 'IntelliJ IDEA', 'Eclipse'],
  },
  {
    label: 'Database',
    icon: '🗄',
    color: '#22d3ee',
    skills: ['SQL', 'Oracle SQL'],
  },
  {
    label: 'Additional Skills',
    icon: '💡',
    color: '#fb923c',
    skills: ['Frontend System Design', 'Web Security Fundamentals', 'Agile/Scrum', 'Node.js', 'Python', 'Express.js'],
  },
]

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-accent-cyan uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>
            What I Work With
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Technical <span className="grad-text">Skills</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <div
              key={group.label}
              className="fade-up glass-card p-6"
              style={{ transitionDelay: `${gi * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${group.color}15`, border: `1px solid ${group.color}25` }}
                >
                  {group.icon}
                </div>
                <h3 className="font-semibold text-secondary text-sm" style={{ fontFamily: 'Lexend, sans-serif' }}>
                  {group.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(sk => (
                  <span
                    key={sk}
                    className="skill-pill"
                    style={{ borderColor: `${group.color}25`, color: group.color, background: `${group.color}0d` }}
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
