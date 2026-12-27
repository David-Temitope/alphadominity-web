interface ApexPrismLogoProps {
  className?: string;
  variant?: 'color' | 'gold';
  uid?: string;
}

export function ApexPrismLogo({ className = 'w-9 h-9', variant = 'color', uid = 'ap' }: ApexPrismLogoProps) {
  if (variant === 'gold') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF0CA" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7420" />
          </linearGradient>
          <linearGradient id={`${uid}-g2`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5C158" />
            <stop offset="100%" stopColor="#8A6619" />
          </linearGradient>
          <linearGradient id={`${uid}-g3`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="100%" stopColor="#C89B2E" />
          </linearGradient>
        </defs>
        <polygon points="20,98 56,20 72,20 36,98" fill={`url(#${uid}-g1)`} />
        <polygon points="77,46 100,98 83,98 68,64" fill={`url(#${uid}-g2)`} />
        <polygon points="50,74 75,46 82,62 57,90" fill={`url(#${uid}-g3)`} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-v1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B096FF" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${uid}-v2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`${uid}-g`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF0CA" />
          <stop offset="48%" stopColor="#DFB84B" />
          <stop offset="100%" stopColor="#B58922" />
        </linearGradient>
      </defs>
      <polygon points="20,98 56,20 72,20 36,98" fill={`url(#${uid}-v1)`} />
      <polygon points="77,46 100,98 83,98 68,64" fill={`url(#${uid}-v2)`} />
      <polygon points="50,74 75,46 82,62 57,90" fill={`url(#${uid}-g)`} />
    </svg>
  );
}
