import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { VENTURES, type Venture, type VentureCategory } from '../data/brand';
import { LUXURY_EASE, RevealLine } from './MotionPrimitives';

const CATEGORIES: VentureCategory[] = ['All', 'AI', 'Infrastructure', 'Entertainment'];

interface PortfolioSectionProps {
  onInquireVenture: (ventureName: string) => void;
}

function AppLogo({ id, name }: { id: string; name: string }) {
  if (id === 'tally') {
    // Real Tally official icon from tally-register/src/app/icon.svg
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 border border-white/10" aria-label={`${name} logo`}>
        <rect width="64" height="64" rx="14" fill="#0F172A" />
        <rect x="16" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <rect x="28.75" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <rect x="41.5" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <path d="M11 42L53 22" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'blind-date') {
    // Real Blind Date official logo from blind-date/design-reference/logo.jpg
    return (
      <img
        src="/logos/blind-date.jpg"
        alt={`${name} logo`}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 object-cover border border-white/10"
      />
    );
  }

  if (id === 'alphify') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 border border-white/10" aria-label={`${name} logo`}>
        <defs>
          <linearGradient id="alphify-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1338" />
            <stop offset="100%" stopColor="#0D0A1A" />
          </linearGradient>
          <linearGradient id="alphify-fg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#E2BC57" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#alphify-bg)" />
        <path d="M32 14L48 48H40.5L36.8 39.8H27.2L23.5 48H16L32 14ZM34.5 34L32 28.2L29.5 34H34.5Z" fill="url(#alphify-fg)" />
        <circle cx="47" cy="18" r="3" fill="#E2BC57" />
      </svg>
    );
  }

  if (id === 'jarvis') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 border border-white/10" aria-label={`${name} logo`}>
        <rect width="64" height="64" rx="14" fill="#08121E" />
        <circle cx="32" cy="32" r="18" stroke="#38BDF8" strokeWidth="2.2" strokeOpacity="0.45" fill="none" />
        <circle cx="32" cy="32" r="11" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="16 6" fill="none" />
        <circle cx="32" cy="32" r="4.5" fill="#7DD3FC" />
      </svg>
    );
  }

  // artist-story
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 border border-white/10" aria-label={`${name} logo`}>
      <defs>
        <linearGradient id="as-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22113A" />
          <stop offset="100%" stopColor="#0E0B16" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#as-bg)" />
      <path d="M32 14L36.8 26.8L50 32L36.8 37.2L32 50L27.2 37.2L14 32L27.2 26.8L32 14Z" fill="#E2BC57" />
      <circle cx="32" cy="32" r="4.5" fill="#0E0B16" />
    </svg>
  );
}

export function PortfolioSection({ onInquireVenture }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VentureCategory>('All');
  const [selected, setSelected] = useState<Venture | null>(null);

  const filtered =
    activeCategory === 'All'
      ? VENTURES
      : VENTURES.filter((v) => v.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 sm:py-28 lg:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[var(--gold-main)] mb-3">
              01 // Our Apps
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              <RevealLine>Products Built to Matter.</RevealLine>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2 shrink-0"
            role="tablist"
            aria-label="Filter products"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-all cursor-pointer ${
                    active
                      ? 'border-[#7C3AED] bg-[#7C3AED]/20 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Structured App Logo + Specs Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((venture, idx) => (
              <motion.article
                key={venture.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: LUXURY_EASE }}
                onClick={() => setSelected(venture)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(venture);
                  }
                }}
                className="group rounded-2xl p-6 border border-[var(--border-subtle)] bg-[var(--card-bg)] hover:border-[#7C3AED]/60 hover:bg-[var(--card-hover)] transition-colors duration-300 cursor-pointer flex flex-col justify-between gap-6"
              >
                <div>
                  {/* App Logo + Name + Status */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <AppLogo id={venture.id} name={venture.name} />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--violet-light)] transition-colors truncate">
                          {venture.name}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                          {venture.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-wider whitespace-nowrap shrink-0 border border-[var(--border-subtle)] text-[var(--gold-main)]">
                      {venture.status}
                    </span>
                  </div>

                  {/* Clean Structured Description: Function · Problem Solved · Target Audience */}
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-1">
                        Function
                      </dt>
                      <dd className="text-[var(--text-primary)] leading-relaxed">
                        {venture.functionDesc}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--violet-light)] mb-1">
                        Problem Solved
                      </dt>
                      <dd className="text-[var(--text-secondary)] leading-relaxed">
                        {venture.problemSolved}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--gold-main)] mb-1">
                        Target Audience
                      </dt>
                      <dd className="text-[var(--text-secondary)] leading-relaxed">
                        {venture.targetAudience}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Clean Card Footer */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {venture.platforms.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono-tech uppercase tracking-wider bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--gold-main)] transition-colors shrink-0">
                    <span>{venture.url ? 'Open' : 'Details'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* On-Demand Product Modal (portaled to body above navbar) */}
      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
              onClick={() => setSelected(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="dossier-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8 border border-[var(--border-strong)]"
                style={{ backgroundColor: 'var(--bg-surface)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close product details"
                  className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 mb-5">
                  <AppLogo id={selected.id} name={selected.name} />
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--gold-main)]">
                      {selected.category} · {selected.status}
                    </div>
                    <h3
                      id="dossier-title"
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                    >
                      {selected.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {selected.functionDesc}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)]">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--violet-light)] mb-1">
                      Problem Solved
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {selected.problemSolved}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)]">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--gold-main)] mb-1">
                      Target Audience
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {selected.targetAudience}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-[#E2BC57] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {selected.platforms.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  {selected.url ? (
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.16em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors"
                    >
                      <span>{selected.urlLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const name = selected.name;
                        setSelected(null);
                        onInquireVenture(name);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.16em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors cursor-pointer"
                    >
                      <span>Request Access</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
