export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 700px 400px at 70% 40%, rgba(0,229,255,0.04) 0%, transparent 70%)' }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-cyan-400/60 uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Who I Am
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Lexend, sans-serif' }}>
            About <span className="grad-text">Me</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div className="fade-up space-y-6">
            <p className="text-white/60 leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              I'm <span className="text-cyan-400 font-semibold">Amritanshu Rai</span>, a Frontend Developer based in Noida, India with over 1 year of professional experience building product-grade web interfaces.
            </p>
            <p className="text-white/60 leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              I specialize in <span className="text-violet-400 font-semibold">React.js, Tailwind CSS, and TypeScript</span>, crafting responsive and highly interactive experiences. I've worked in product-based environments, translating Figma designs into polished, functional UIs.
            </p>
            <p className="text-white/60 leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              My expertise includes building complex flows like <span className="text-pink-400 font-semibold">KYC workflows, onboarding systems, and OCR-integrated validation</span> pipelines used by real users on financial platforms.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4">
              {[
                { label: 'Degree', value: 'B.Tech — CSE' },
                { label: 'University', value: 'CCS University, Meerut' },
                { label: 'CGPA', value: '7.7 / 10' },
                { label: 'Location', value: 'Noida, India' },
              ].map(({ label, value }) => (
                <div key={label} className="glass-card p-4">
                  <div className="text-xs text-white/30 mb-1" style={{ fontFamily: 'Lexend, sans-serif' }}>{label}</div>
                  <div className="text-sm text-white/80 font-medium" style={{ fontFamily: 'Lexend, sans-serif' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="fade-up">
            <div className="glass-card p-8 space-y-6 border-glow">
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Lexend, sans-serif' }}>
                What drives me 🚀
              </h3>
              {[
                { icon: '🎨', title: 'Design Precision', desc: 'Pixel-perfect UIs from Figma to production' },
                { icon: '⚡', title: 'Performance', desc: 'Fast, efficient, accessible web apps' },
                { icon: '🔄', title: 'Clean Code', desc: 'Maintainable, scalable component architecture' },
                { icon: '🤝', title: 'Collaboration', desc: 'Working closely with design and backend teams' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-4 items-start group">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.15)' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white/80 mb-0.5" style={{ fontFamily: 'Lexend, sans-serif' }}>{title}</div>
                    <div className="text-xs text-white/40" style={{ fontFamily: 'Lexend, sans-serif' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
