import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND, VENTURES } from '../data/brand';
import { PrismCanvas } from './PrismCanvas';
import { LUXURY_EASE, Magnetic, VentureMarquee } from './MotionPrimitives';

interface HeroProps {
  isIvory: boolean;
}

export function Hero({ isIvory }: HeroProps) {
  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24">
      {/* Subtle architectural background grid */}
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-25 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_45%,black_10%,transparent_80%)]" />

      {/* Main Split Stage — Zero Text Overlap */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp, High-Contrast Editorial Headline & CTAs */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                {BRAND.name} · {BRAND.location}
              </span>
            </motion.div>

            <h1 className="font-display font-bold tracking-[-0.04em] leading-[1.0] text-[clamp(2.5rem,5.4vw,4.75rem)] text-[var(--text-primary)]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
                >
                  THE BEGINNING
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  className="block prism-gradient-text"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
                >
                  OF DOMINATION.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-normal"
            >
              A multi-product technology company building focused software across AI education,
              offline intelligence, smart infrastructure, and interactive entertainment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: LUXURY_EASE }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#portfolio"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.2em] bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-[0_0_32px_rgba(124,58,237,0.35)] transition-all group"
                >
                  <span>{BRAND.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.2em] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#E2BC57] transition-colors"
              >
                Partner With Us
              </a>
            </motion.div>
          </div>

          {/* Right Column: Dedicated Framed Interactive 3D Apex Prism Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[440px] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
              <PrismCanvas isIvory={isIvory} />
              <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)]">
                <span>THE APEX PRISM</span>
                <span>05 APPS</span>
              </div>
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                <span>9.0765° N · ABUJA</span>
                <span className="text-[var(--gold-main)]">INTERACTIVE 3D</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Infinite Product Marquee */}
      <div className="relative z-10 w-full">
        <VentureMarquee items={VENTURES.map((v) => `${v.index} ${v.name}`)} />
      </div>
    </section>
  );
}
