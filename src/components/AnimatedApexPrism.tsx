import { useState } from 'react';
import { motion } from 'framer-motion';

const SNAP_EASE = [0.16, 1, 0.3, 1] as const;

interface AnimatedApexPrismProps {
  className?: string;
}

export function AnimatedApexPrism({ className = 'w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px]' }: AnimatedApexPrismProps) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div
      key={replayKey}
      onClick={() => setReplayKey((k) => k + 1)}
      title="Click to replay logo assembly"
      className="relative cursor-pointer select-none flex items-center justify-center"
    >
      {/* Impact Light Burst when all 3 facets lock together */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.35, 1.05], opacity: [0, 0.72, 0.36] }}
        transition={{ duration: 1.25, delay: 0.52, ease: SNAP_EASE }}
        className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.6) 0%, rgba(226,188,87,0.3) 50%, transparent 74%)',
        }}
      />

      <svg
        viewBox="-40 -40 200 200"
        className={`${className} overflow-visible drop-shadow-[0_28px_70px_rgba(124,58,237,0.34)]`}
        aria-label="Alphadominity Apex Prism Logo"
      >
        <defs>
          <linearGradient id="anim-v1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B89CFF" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="anim-v2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="anim-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2C2" />
            <stop offset="48%" stopColor="#E2BC57" />
            <stop offset="100%" stopColor="#B08420" />
          </linearGradient>
          <linearGradient id="sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <clipPath id="prism-clip">
            <polygon points="20,98 56,20 72,20 36,98" />
            <polygon points="77,46 100,98 83,98 68,64" />
            <polygon points="50,74 75,46 82,62 57,90" />
          </clipPath>
        </defs>

        {/* Subtle After-Effects-style geometric guide lines that draw in and fade out */}
        <motion.g
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: 'easeOut' }}
        >
          <motion.line
            x1="8"
            y1="124"
            x2="66"
            y2="-2"
            stroke="#A78BFA"
            strokeOpacity="0.32"
            strokeWidth="0.7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: SNAP_EASE }}
          />
          <motion.line
            x1="58"
            y1="4"
            x2="112"
            y2="124"
            stroke="#A78BFA"
            strokeOpacity="0.28"
            strokeWidth="0.7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: SNAP_EASE }}
          />
          <motion.circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="#E2BC57"
            strokeOpacity="0.26"
            strokeWidth="0.7"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: SNAP_EASE }}
            style={{ transformOrigin: '60px 60px' }}
          />
        </motion.g>

        {/* PART 1: Left Ascending Violet Blade — swept in from upper-left wind stream */}
        <motion.polygon
          points="20,98 56,20 72,20 36,98"
          fill="url(#anim-v1)"
          initial={{ x: -72, y: -54, rotate: -18, scale: 0.68, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.92, delay: 0.12, ease: SNAP_EASE }}
          style={{ transformOrigin: '46px 59px' }}
        />

        {/* PART 2: Right Descending Deep Violet Facet — swept in from lower-right wind stream */}
        <motion.polygon
          points="77,46 100,98 83,98 68,64"
          fill="url(#anim-v2)"
          initial={{ x: 74, y: 48, rotate: 20, scale: 0.68, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.92, delay: 0.26, ease: SNAP_EASE }}
          style={{ transformOrigin: '84px 72px' }}
        />

        {/* PART 3: Champagne Gold Keystone Prism — glides in across the diagonal and snaps into lock */}
        <motion.polygon
          points="50,74 75,46 82,62 57,90"
          fill="url(#anim-g)"
          initial={{ x: -58, y: 56, rotate: -26, scale: 0.55, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.42, ease: SNAP_EASE }}
          style={{ transformOrigin: '66px 68px' }}
        />

        {/* Metallic Light Sweep across the locked logo right after assembly */}
        <g clipPath="url(#prism-clip)">
          <motion.rect
            x="-60"
            y="0"
            width="42"
            height="140"
            fill="url(#sheen-grad)"
            initial={{ x: -70, skewX: -22, opacity: 0 }}
            animate={{ x: 165, skewX: -22, opacity: [0, 1, 0] }}
            transition={{ duration: 0.85, delay: 0.92, ease: 'easeInOut' }}
          />
        </g>
      </svg>
    </div>
  );
}
