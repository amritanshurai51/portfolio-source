export default function Contact() {
  return (
    <section id="contact" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 700px 400px at 50% 60%, rgba(124,58,237,0.06) 0%, transparent 70%)' }}
      />
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="fade-up mb-16">
          <p className="text-xs tracking-widest text-violet-400/60 uppercase mb-3" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Let's Work Together
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: 'Lexend, sans-serif' }}>
            Get In <span className="grad-text">Touch</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="fade-up glass-card p-10 border-glow">
          <p className="text-white/50 text-base leading-relaxed mb-10" style={{ fontFamily: 'Lexend, sans-serif' }}>
            I'm actively looking for new opportunities. Whether you have a project, a question, or just want to say hi — my inbox is always open!
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {[
              {
                icon: '📧',
                label: 'Email',
                value: 'amritanshurai51@gmail.com',
                href: 'mailto:amritanshurai51@gmail.com',
                color: '#00e5ff',
              },
              {
                icon: '📞',
                label: 'Phone',
                value: '+91-9838872599',
                href: 'tel:+919838872599',
                color: '#7c3aed',
              },
              {
                icon: '💼',
                label: 'LinkedIn',
                value: 'linkedin.com/in/amritanshu-rai-6b6421243',
                href: 'https://www.linkedin.com/in/amritanshu-rai-6b6421243',
                color: '#0a66c2',
              },
              {
                icon: '🐙',
                label: 'GitHub',
                value: 'github.com/amritanshurai51',
                href: 'https://github.com/amritanshurai51',
                color: '#f472b6',
              },
            ].map(({ icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass-card p-5 flex items-center gap-4 group text-left"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${color}12`, border: `1px solid ${color}22` }}
                >
                  {icon}
                </div>
                <div>
                  <div className="text-xs text-white/30 mb-0.5" style={{ fontFamily: 'Lexend, sans-serif' }}>{label}</div>
                  <div className="text-sm font-medium text-white/70" style={{ fontFamily: 'Lexend, sans-serif', wordBreak: 'break-all' }}>
                    {value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <a href="mailto:amritanshurai51@gmail.com" className="btn-primary inline-block">
            <span>Send Me a Message ✉️</span>
          </a>
        </div>

        <div className="fade-up mt-16 text-center text-white/20 text-xs" style={{ fontFamily: 'Lexend, sans-serif' }}>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
          Designed & Built by <span className="text-cyan-400/50">Amritanshu Rai</span> · {new Date().getFullYear()}
        </div>
      </div>
    </section>
  );
}
