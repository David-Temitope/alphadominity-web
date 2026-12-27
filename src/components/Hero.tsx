import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND, VENTURES } from '../data/brand';
import { ApexPrismLogo } from './ApexPrismLogo';
import { LUXURY_EASE, Magnetic, VentureMarquee } from './MotionPrimitives';

export function Hero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 150, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24">
      {/* Subtle architectural grid */}
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_35%_45%,black_10%,transparent_80%)]" />

      {/* Main Split Hero — Clean Open Space, Zero Card Clutter */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Crisp, High-Contrast Headline & CTAs */}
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

          {/* Right Column: Clean Floating Vector Apex Prism — No Card, No HUD Text */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-5 relative flex items-center justify-center py-6 sm:py-10"
            style={{ perspective: 1000 }}
          >
            {/* Ambient Violet & Gold Aura */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.08, 1], opacity: [0.38, 0.55, 0.38] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-[90px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(124,58,237,0.55) 0%, rgba(226,188,87,0.22) 55%, transparent 75%)',
              }}
            />

            {/* Crisp Floating SVG Apex Prism with Smooth Pointer Tilt */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              <motion.div
                animate={{ y: [-7, 7, -7] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ApexPrismLogo
                  className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 drop-shadow-[0_24px_60px_rgba(124,58,237,0.32)]"
                  variant="color"
                  uid="hero-mark"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Product Marquee */}
      <div className="relative z-10 w-full">
        <VentureMarquee items={VENTURES.map((v) => `${v.index} ${v.name}`)} />
      </div>
    </section>
  );
}
