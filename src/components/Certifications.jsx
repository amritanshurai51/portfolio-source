const certs = [
  { name: 'C Language', icon: '©', color: '#00e5ff' },
  { name: 'Java Certification', icon: '☕', color: '#f89820' },
  { name: 'SQL', icon: '🗄', color: '#7c3aed' },
  { name: 'Hackathon Participant', icon: '🏆', color: '#f472b6' },
  { name: 'Flipkart SCOA Pre-Assessment 2023', icon: '📦', color: '#22d3ee' },
  { name: 'Akhil Bhartiya Sanskriti Gyan Pariksha', icon: '📜', color: '#a78bfa' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 700px 350px at 50% 50%, rgba(244,114,182,0.04) 0%, transparent 70%)' }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-accent-pink uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Achievements
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
            <span className="grad-text">Certifications</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="fade-up grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {certs.map((c, i) => (
            <div
              key={c.name}
              className="glass-card p-5 flex items-center gap-4 group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${c.color}12`, border: `1px solid ${c.color}22` }}
              >
                {c.icon}
              </div>
              <span
                className="text-sm font-medium text-secondary leading-snug"
                style={{ fontFamily: 'Lexend, sans-serif' }}
              >
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
