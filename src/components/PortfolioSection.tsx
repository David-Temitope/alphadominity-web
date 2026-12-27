import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { VENTURES, type Venture } from '../data/brand';
import { LUXURY_EASE, Magnetic, RevealLine } from './MotionPrimitives';

interface PortfolioSectionProps {
  onInquireVenture: (ventureName: string) => void;
}

const VENTURE_ACCENT: Record<string, string> = {
  alphify: 'rgba(124, 58, 237, 0.24)',
  jarvis: 'rgba(56, 189, 248, 0.2)',
  tally: 'rgba(16, 185, 129, 0.2)',
  'artist-story': 'rgba(226, 188, 87, 0.22)',
  'blind-date': 'rgba(244, 63, 94, 0.22)',
};

function AppLogo({ id, name, size = 'lg' }: { id: string; name: string; size?: 'sm' | 'lg' }) {
  const cls =
    size === 'sm'
      ? 'w-9 h-9 rounded-lg shrink-0 border border-white/10'
      : 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shrink-0 border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.45)]';

  if (id === 'tally') {
    return (
      <svg viewBox="0 0 64 64" className={cls} aria-label={`${name} logo`}>
        <rect width="64" height="64" rx="14" fill="#0F172A" />
        <rect x="16" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <rect x="28.75" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <rect x="41.5" y="14" width="6.5" height="36" rx="3.25" fill="#FFFFFF" />
        <path d="M11 42L53 22" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'blind-date') {
    return <img src="/logos/blind-date.jpg" alt={`${name} logo`} className={`${cls} object-cover`} />;
  }

  if (id === 'alphify') {
    return (
      <svg viewBox="0 0 64 64" className={cls} aria-label={`${name} logo`}>
        <defs>
          <linearGradient id={`alphify-bg-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1338" />
            <stop offset="100%" stopColor="#0D0A1A" />
          </linearGradient>
          <linearGradient id={`alphify-fg-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#E2BC57" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill={`url(#alphify-bg-${size})`} />
        <path
          d="M32 14L48 48H40.5L36.8 39.8H27.2L23.5 48H16L32 14ZM34.5 34L32 28.2L29.5 34H34.5Z"
          fill={`url(#alphify-fg-${size})`}
        />
        <circle cx="47" cy="18" r="3" fill="#E2BC57" />
      </svg>
    );
  }

  if (id === 'jarvis') {
    return (
      <svg viewBox="0 0 64 64" className={cls} aria-label={`${name} logo`}>
        <rect width="64" height="64" rx="14" fill="#08121E" />
        <circle cx="32" cy="32" r="18" stroke="#38BDF8" strokeWidth="2.2" strokeOpacity="0.45" fill="none" />
        <circle cx="32" cy="32" r="11" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="16 6" fill="none" />
        <circle cx="32" cy="32" r="4.5" fill="#7DD3FC" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={cls} aria-label={`${name} logo`}>
      <defs>
        <linearGradient id={`as-bg-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22113A" />
          <stop offset="100%" stopColor="#0E0B16" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#as-bg-${size})`} />
      <path d="M32 14L36.8 26.8L50 32L36.8 37.2L32 50L27.2 37.2L14 32L27.2 26.8L32 14Z" fill="#E2BC57" />
      <circle cx="32" cy="32" r="4.5" fill="#0E0B16" />
    </svg>
  );
}

export function PortfolioSection({ onInquireVenture }: PortfolioSectionProps) {
  const [activeId, setActiveId] = useState<string>(VENTURES[0].id);
  const active: Venture = VENTURES.find((v) => v.id === activeId) ?? VENTURES[0];

  return (
    <section id="portfolio" className="py-24 sm:py-32 relative z-10 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Monumental Header matching Hero aesthetic */}
        <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[var(--gold-main)] mb-3">
              01 // Ecosystem
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[var(--text-primary)]">
              <RevealLine>OUR PRODUCTS.</RevealLine>
            </h2>
          </div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            05 Flagship Apps · Select to Inspect
          </p>
        </div>

        {/* Architectural Interactive Showcase — Left Selector Rail + Right Monumental Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Rail (Horizontal scroll pills on mobile, vertical architectural index on desktop) */}
          <div
            className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            role="tablist"
            aria-label="Select Alphadominity product"
          >
            {VENTURES.map((v) => {
              const isActive = v.id === active.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(v.id)}
                  className={`relative shrink-0 lg:shrink flex items-center gap-3.5 px-4 py-3.5 sm:py-4 rounded-2xl text-left border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#7C3AED]/70 bg-[#7C3AED]/10 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProductBar"
                      className="hidden lg:block absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b from-[#7C3AED] to-[#E2BC57]"
                      transition={{ duration: 0.4, ease: LUXURY_EASE }}
                    />
                  )}

                  <AppLogo id={v.id} name={v.name} size="sm" />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--gold-main)]">
                        {v.index}
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold tracking-tight truncate">
                        {v.name}
                      </span>
                    </div>
                    <div className="hidden lg:block text-xs text-[var(--text-muted)] truncate mt-0.5">
                      {v.category} · {v.status}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Monumental Product Stage */}
          <div className="lg:col-span-8 relative rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden p-6 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[460px]">
            {/* Tailored Ambient Glow per App */}
            <motion.div
              key={`glow-${active.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[110px]"
              style={{
                background: `radial-gradient(circle, ${VENTURE_ACCENT[active.id] ?? 'rgba(124,58,237,0.22)'} 0%, transparent 72%)`,
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: LUXURY_EASE }}
                className="relative z-10 flex flex-col justify-between h-full gap-8"
              >
                {/* Top App Identity Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-5">
                    <AppLogo id={active.id} name={active.name} size="lg" />
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[var(--gold-main)]">
                          {active.index} // {active.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border border-[var(--border-gold)] text-[var(--gold-main)]">
                          {active.status}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                        {active.name}
                      </h3>
                    </div>
                  </div>

                  <Magnetic className="self-start sm:self-center">
                    {active.url ? (
                      <a
                        href={active.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-medium uppercase tracking-[0.18em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-[0_0_28px_rgba(124,58,237,0.35)] transition-colors"
                      >
                        <span>{active.urlLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onInquireVenture(active.name)}
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-medium uppercase tracking-[0.18em] border border-[var(--border-strong)] hover:border-[#E2BC57] text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        <span>Request Access</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E2BC57]" />
                      </button>
                    )}
                  </Magnetic>
                </div>

                {/* Structured 3-Column Spec Grid: Function · Problem Solved · Target Audience */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  <div className="space-y-2">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[var(--text-muted)]">
                      01 · Function
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
                      {active.functionDesc}
                    </p>
                  </div>

                  <div className="space-y-2 md:border-l md:border-[var(--border-subtle)] md:pl-7">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[var(--violet-light)]">
                      02 · Problem Solved
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {active.problemSolved}
                    </p>
                  </div>

                  <div className="space-y-2 md:border-l md:border-[var(--border-subtle)] md:pl-7">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[var(--gold-main)]">
                      03 · Target Audience
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {active.targetAudience}
                    </p>
                  </div>
                </div>

                {/* Bottom Key Highlights + Platforms Strip */}
                <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {active.highlights.map((h) => (
                      <span key={h} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                        <Check className="w-3.5 h-3.5 text-[#E2BC57] shrink-0" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {active.platforms.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
