import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ApexPrismLogo } from './ApexPrismLogo';
import { BRAND } from '../data/brand';

interface NavbarProps {
  isIvory: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Ecosystem', href: '#portfolio' },
  { label: 'Standard', href: '#philosophy' },
  { label: 'Founder', href: '#leadership' },
  { label: 'Connect', href: '#contact' },
];

export function Navbar({ isIvory, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl"
      style={{
        backgroundColor: isIvory ? 'rgba(245, 245, 247, 0.86)' : 'rgba(6, 6, 10, 0.78)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <ApexPrismLogo className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-105" uid="nav" />
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.22em] text-[var(--text-primary)]">
            {BRAND.name}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            title={isIvory ? 'Switch to Dark Obsidian' : 'Switch to Light Mode'}
            aria-label={isIvory ? 'Switch to Dark Obsidian theme' : 'Switch to Light theme'}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {isIvory ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>
          <a
            href="#portfolio"
            className="px-5 py-2.5 rounded-full text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap bg-white text-[#06060A] hover:bg-[#E2BC57] transition-colors"
          >
            {BRAND.cta}
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)]"
          >
            {isIvory ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="lg:hidden px-6 py-6 flex flex-col gap-5 border-t border-[var(--border-subtle)]"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-lg font-medium text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#portfolio"
            onClick={() => setMobileOpen(false)}
            className="mt-2 py-3.5 rounded-full text-center text-xs font-medium uppercase tracking-[0.2em] bg-[#7C3AED] text-white"
          >
            {BRAND.cta}
          </a>
        </div>
      )}
    </header>
  );
}
