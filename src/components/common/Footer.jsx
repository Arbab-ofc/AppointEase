import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="mt-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/10 via-transparent to-[var(--color-highlight)]/10 blur-xl opacity-60 animate-pulse" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative">
        <div className="grid gap-5 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-[var(--color-primary)] tracking-tight">AppointEase</h3>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              A polished platform by Arbab Arshad, purpose-built to orchestrate academic appointments with clarity,
              speed, and intent. Designed to keep students, teachers, and administrators aligned with secure access,
              responsive layouts, and thoughtful interactions.
            </p>
            <div className="flex items-center gap-3 text-[var(--color-text-secondary)] text-xs">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Reliable</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Secure</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Responsive</span>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wide">Connect</h4>
            <div className="flex items-center gap-3 text-[var(--color-text-secondary)]">
              <a
                href="https://www.linkedin.com/in/arbab-ofc/"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-highlight)] hover:-translate-y-1 transition"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://github.com/Arbab-ofc"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-highlight)] hover:-translate-y-1 transition"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="mailto:arbabprvt@gmail.com"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[var(--color-highlight)] hover:-translate-y-1 transition"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Response within one business day. No sales spam—only collaboration.
            </p>
          </div>
        </div>
        <div className="mt-6 border-t border-white/10 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--color-text-secondary)]">
          <span>© {new Date().getFullYear()} AppointEase. All rights reserved.</span>
          <span>Designed with precision by Arbab Arshad.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
