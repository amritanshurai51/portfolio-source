export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 700px 400px at 70% 40%, rgba(0,229,255,0.04) 0%, transparent 70%)' }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-16">
          <p className="text-xs tracking-widest text-accent-cyan uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Who I Am
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
            About <span className="grad-text">Me</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div className="fade-up space-y-6">
            <p className="text-secondary leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              I'm <span className="text-accent-cyan font-semibold">Amritanshu Rai</span>, a Software Developer based in Noida, India with 2 years of professional experience building responsive web applications. My work spans frontend interfaces, API integrations, and full-stack products.
            </p>
            <p className="text-secondary leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              I specialize in <span className="text-accent-violet font-semibold">React.js, Next.js, TypeScript, and Tailwind CSS</span>, using Redux Toolkit and Context API to manage application state. I translate Figma designs into accessible interfaces, with a focus on performance, maintainable code, and testing with Jest and React Testing Library.
            </p>
            <p className="text-secondary leading-relaxed text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
              My backend toolkit includes <span className="text-accent-pink font-semibold">Node.js, Express.js, Python, FastAPI, and SQL</span>. I build REST API and WebSocket integrations, KYC workflows, and OCR-based validation. My projects also include OZEN, an AI-powered skincare platform using Claude API, Supabase, Stripe payments, and Docker for deployment.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4">
              {[
                { label: 'Degree', value: 'B.Tech — CSE' },
                { label: 'University', value: 'CCS University, Meerut' },
                { label: 'CGPA', value: '7.7 / 10' },
                { label: 'Location', value: 'Noida, India' },
              ].map(({ label, value }) => (
                <div key={label} className="glass-card p-4">
                  <div className="text-xs text-muted mb-1" style={{ fontFamily: 'Lexend, sans-serif' }}>{label}</div>
                  <div className="text-sm text-secondary font-medium" style={{ fontFamily: 'Lexend, sans-serif' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="fade-up">
            <div className="glass-card p-8 space-y-6 border-glow">
              <h3 className="text-lg font-bold text-heading" style={{ fontFamily: 'Lexend, sans-serif' }}>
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
                    <div className="text-sm font-semibold text-secondary mb-0.5" style={{ fontFamily: 'Lexend, sans-serif' }}>{title}</div>
                    <div className="text-xs text-muted" style={{ fontFamily: 'Lexend, sans-serif' }}>{desc}</div>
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
