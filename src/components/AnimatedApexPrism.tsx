import { useState } from 'react';
import { motion } from 'framer-motion';

const SNAP_EASE = [0.16, 1, 0.3, 1] as const;

interface AnimatedApexPrismProps {
  className?: string;
}

export function AnimatedApexPrism({ className = 'w-72 h-72 sm:w-96 sm:h-96 lg:w-[460px] lg:h-[460px]' }: AnimatedApexPrismProps) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div
      key={replayKey}
      onClick={() => setReplayKey((k) => k + 1)}
      title="Click to replay logo assembly"
      className="relative cursor-pointer select-none flex items-center justify-center"
    >
      {/* Ambient Violet & Gold Impact Glow */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.45, opacity: 0 }}
        animate={{ scale: [0.45, 1.35, 1.08], opacity: [0, 0.72, 0.38] }}
        transition={{ duration: 1.25, delay: 0.5, ease: SNAP_EASE }}
        className="pointer-events-none absolute w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.58) 0%, rgba(226,188,87,0.28) 52%, transparent 74%)',
        }}
      />

      {/* Tight viewBox (14..106) so the actual prism fills ~85% of the frame, with overflow-visible for wind entry */}
      <svg
        viewBox="14 14 92 90"
        className={`${className} overflow-visible drop-shadow-[0_32px_80px_rgba(124,58,237,0.36)]`}
        aria-label="Alphadominity Apex Prism Logo"
      >
        <defs>
          <linearGradient id="anim-v1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C1A8FF" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="anim-v2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="anim-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4CC" />
            <stop offset="48%" stopColor="#E2BC57" />
            <stop offset="100%" stopColor="#B08420" />
          </linearGradient>
          <linearGradient id="sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <clipPath id="prism-clip">
            <polygon points="20,98 56,20 72,20 36,98" />
            <polygon points="77,46 100,98 83,98 68,64" />
            <polygon points="50,74 75,46 82,62 57,90" />
          </clipPath>
        </defs>

        {/* Subtle geometric guide lines that trace in and fade out */}
        <motion.g
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: 'easeOut' }}
        >
          <motion.line
            x1="12"
            y1="112"
            x2="64"
            y2="4"
            stroke="#A78BFA"
            strokeOpacity="0.32"
            strokeWidth="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: SNAP_EASE }}
          />
          <motion.line
            x1="58"
            y1="6"
            x2="108"
            y2="112"
            stroke="#A78BFA"
            strokeOpacity="0.28"
            strokeWidth="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: SNAP_EASE }}
          />
          <motion.circle
            cx="60"
            cy="60"
            r="43"
            fill="none"
            stroke="#E2BC57"
            strokeOpacity="0.24"
            strokeWidth="0.6"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: SNAP_EASE }}
            style={{ transformOrigin: '60px 60px' }}
          />
        </motion.g>

        {/* PART 1: Left Ascending Violet Blade — wind-swept from upper-left */}
        <motion.polygon
          points="20,98 56,20 72,20 36,98"
          fill="url(#anim-v1)"
          initial={{ x: -64, y: -48, rotate: -18, scale: 0.7, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.92, delay: 0.12, ease: SNAP_EASE }}
          style={{ transformOrigin: '46px 59px' }}
        />

        {/* PART 2: Right Descending Deep Violet Facet — wind-swept from lower-right */}
        <motion.polygon
          points="77,46 100,98 83,98 68,64"
          fill="url(#anim-v2)"
          initial={{ x: 66, y: 42, rotate: 20, scale: 0.7, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.92, delay: 0.26, ease: SNAP_EASE }}
          style={{ transformOrigin: '84px 72px' }}
        />

        {/* PART 3: Champagne Gold Keystone Prism — glides across diagonal & snaps into lock */}
        <motion.polygon
          points="50,74 75,46 82,62 57,90"
          fill="url(#anim-g)"
          initial={{ x: -52, y: 48, rotate: -26, scale: 0.58, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.42, ease: SNAP_EASE }}
          style={{ transformOrigin: '66px 68px' }}
        />

        {/* Metallic Light Sheen Sweep after lock-in */}
        <g clipPath="url(#prism-clip)">
          <motion.rect
            x="-50"
            y="0"
            width="38"
            height="130"
            fill="url(#sheen-grad)"
            initial={{ x: -60, skewX: -22, opacity: 0 }}
            animate={{ x: 155, skewX: -22, opacity: [0, 1, 0] }}
            transition={{ duration: 0.85, delay: 0.92, ease: 'easeInOut' }}
          />
        </g>
      </svg>
    </div>
  );
}
