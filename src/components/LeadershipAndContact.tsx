import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { ApexPrismLogo } from './ApexPrismLogo';
import { DigitalBusinessCard } from './DigitalBusinessCard';
import { BRAND, PILLARS } from '../data/brand';
import { LUXURY_EASE, Magnetic, RevealLine } from './MotionPrimitives';

interface LeadershipAndContactProps {
  inquirySubject: string;
}

export function LeadershipAndContact({ inquirySubject }: LeadershipAndContactProps) {
  const [formOpen, setFormOpen] = useState(Boolean(inquirySubject));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${BRAND.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      inquirySubject ? `[Alphadominity] ${inquirySubject}` : `[Alphadominity] Inquiry from ${name}`
    );
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* 02 // STANDARD */}
      <section id="philosophy" className="py-20 sm:py-28 border-t border-[var(--border-subtle)] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[var(--gold-main)] mb-10 sm:mb-12">
            02 // Standard
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PILLARS.map((p, idx) => (
              <motion.div
                key={p.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: LUXURY_EASE }}
                className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)]"
              >
                <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--violet-light)]">
                  {p.index}
                </span>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm text-[var(--text-secondary)]">{p.line}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // FOUNDER + INTERACTIVE 3D CARD */}
      <section id="leadership" className="py-20 sm:py-28 border-t border-[var(--border-subtle)] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[var(--gold-main)]">
              03 // Founder
            </div>

            <div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                <RevealLine>{BRAND.founder.name}</RevealLine>
              </h2>
              <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--violet-light)]">
                {BRAND.founder.title} · Abuja, Nigeria
              </p>
            </div>

            <p className="font-display text-xl sm:text-2xl text-[var(--text-secondary)] font-normal">
              “{BRAND.founder.quote}”
            </p>

            <div className="pt-3 flex flex-wrap gap-2.5">
              {BRAND.founder.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs border border-[var(--border-subtle)] bg-[var(--card-bg)] hover:border-[#7C3AED] transition-colors"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--gold-main)]">
                    {s.label}
                  </span>
                  <span className="text-[var(--text-secondary)]">{s.handle}</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <DigitalBusinessCard />
          </motion.div>
        </div>
      </section>

      {/* 04 // CONNECT */}
      <section id="contact" className="py-20 sm:py-28 border-t border-[var(--border-subtle)] relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[var(--gold-main)] mb-4">
            04 // Connect
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
            <RevealLine>
              LET’S <span className="prism-gradient-text">BUILD.</span>
            </RevealLine>
          </h2>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Magnetic className="w-full sm:w-auto">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.18em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : BRAND.email}</span>
              </button>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setFormOpen((o) => !o)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.18em] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#E2BC57] transition-colors cursor-pointer"
              >
                <span>{formOpen ? 'Close Form' : 'Send a Note'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </Magnetic>
          </div>

          <AnimatePresence>
            {(formOpen || inquirySubject) && (
              <motion.form
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 36 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                onSubmit={handleSubmit}
                className="overflow-hidden text-left max-w-xl mx-auto p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] space-y-4"
              >
                {inquirySubject && (
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--gold-main)]">
                    Topic: {inquirySubject}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-transparent border border-[var(--border-subtle)] focus:border-[#7C3AED] focus:outline-none text-[var(--text-primary)]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-transparent border border-[var(--border-subtle)] focus:border-[#7C3AED] focus:outline-none text-[var(--text-primary)]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Brief message..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-transparent border border-[var(--border-subtle)] focus:border-[#7C3AED] focus:outline-none text-[var(--text-primary)] resize-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.18em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white cursor-pointer"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-[var(--border-subtle)] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ApexPrismLogo className="w-6 h-6" uid="foot" />
            <span className="font-display text-xs font-semibold tracking-[0.26em] text-[var(--text-primary)]">
              {BRAND.name}
            </span>
          </div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] text-center sm:text-right">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.domain}
          </div>
        </div>
      </footer>
    </>
  );
}
