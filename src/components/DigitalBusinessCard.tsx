import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { ApexPrismLogo } from './ApexPrismLogo';
import { BRAND } from '../data/brand';

export function DigitalBusinessCard() {
  const [flipped, setFlipped] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 180, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="w-full max-w-[460px] mx-auto">
      <motion.div
        ref={wrapRef}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="card-scene cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        aria-label="Flip Alphadominity executive card"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
      >
        <div className={`card-flipper ${flipped ? 'is-flipped' : ''}`}>
          {/* FRONT — Sleek Matte Obsidian Metal Tech Card */}
          <div
            className="card-face rounded-2xl border border-white/15 flex flex-col items-center justify-center p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.65)] overflow-hidden"
            style={{
              background: 'radial-gradient(circle at 30% 20%, #19162B 0%, #0A0A10 62%, #060609 100%)',
            }}
          >
            <ApexPrismLogo className="w-14 h-14 sm:w-16 sm:h-16" variant="color" uid="card-f" />
            <div className="mt-4 font-display text-sm sm:text-base font-semibold tracking-[0.28em] pl-[0.28em] text-white">
              {BRAND.name}
            </div>
            <div className="mt-2 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#E2BC57]/90">
              {BRAND.tagline}
            </div>
          </div>

          {/* BACK — Clean Tech Founder Specs */}
          <div
            className="card-face card-face-back rounded-2xl border border-white/15 flex items-center p-5 sm:p-7 shadow-[0_28px_80px_rgba(0,0,0,0.65)] text-white"
            style={{
              background: 'radial-gradient(circle at 85% 20%, #171429 0%, #09090F 72%)',
            }}
          >
            <div className="w-[30%] flex flex-col items-center justify-center pr-4 border-r border-white/10 gap-2.5">
              <ApexPrismLogo className="w-10 h-10" variant="color" uid="card-b" />
              <span className="font-mono-tech text-[8px] uppercase tracking-[0.18em] text-[#B89CFF] text-center">
                {BRAND.domain}
              </span>
            </div>

            <div className="w-[70%] pl-4 sm:pl-6 flex flex-col justify-center min-w-0">
              <div className="font-display text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase text-white truncate">
                {BRAND.founder.name}
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E2BC57] mt-1">
                {BRAND.founder.title}
              </div>
              <div className="mt-3.5 space-y-1.5 text-[11px] sm:text-xs text-white/75 truncate">
                <div className="truncate">{BRAND.email}</div>
                <div>{BRAND.domain}</div>
                <div className="text-white/50">Abuja, Nigeria</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-center">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          <RotateCw className="w-3 h-3" />
          <span>{flipped ? 'Flip to Front' : 'Tap to Flip Card'}</span>
        </button>
      </div>
    </div>
  );
}
