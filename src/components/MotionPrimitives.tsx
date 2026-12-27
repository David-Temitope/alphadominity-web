import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#7C3AED] via-[#D4AF37] to-[#FAF0CA]"
    />
  );
}

export function CursorAura() {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 120, damping: 24 });
  const y = useSpring(my, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX - 220);
      my.set(e.clientY - 220);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  return (
    <motion.div
      style={{ x, y }}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none z-0 opacity-20 blur-[90px] hidden md:block"
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.42) 0%, rgba(124,58,237,0.22) 48%, transparent 72%)',
        }}
      />
    </motion.div>
  );
}

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealLine({ children, delay = 0, className = '' }: RevealLineProps) {
  return (
    <motion.span
      className={`block ${className}`}
      initial={{ y: 26, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.span>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className = '', strength = 0.22 }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function VentureMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-y border-[var(--border-gold)] py-4 select-none">
      <motion.div
        className="flex items-center gap-10 whitespace-nowrap w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono-tech text-xs uppercase tracking-[0.34em] text-[var(--text-secondary)]">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/70 inline-block" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
