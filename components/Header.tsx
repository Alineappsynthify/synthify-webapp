'use client';

import { Moon, Sun } from 'lucide-react';
import { Avatar } from './Avatar';
import { CreditBadge } from './CreditBadge';
import { useTheme } from '@/lib/theme-context';
import { useState, useEffect } from 'react';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] bg-[var(--synthify-header)] border-b border-[var(--synthify-border)] z-50">
      <div className="h-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-synthify-blue-primary to-synthify-purple-primary flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-2xl font-bold text-[var(--synthify-text-primary)]">
            Synthify
          </span>
        </div>

        <nav className="flex items-center gap-12">
          <a
            href="#como-usar"
            className="text-base font-medium text-[var(--synthify-text-secondary)] hover:text-synthify-blue-primary transition-colors duration-200 cursor-pointer"
          >
            Como usar
          </a>
          <a
            href="#preco"
            className="text-base font-medium text-[var(--synthify-text-secondary)] hover:text-synthify-blue-primary transition-colors duration-200 cursor-pointer"
          >
            Preço
          </a>
          <button
            onClick={toggleTheme}
            className="text-[var(--synthify-text-secondary)] hover:text-synthify-blue-primary transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {mounted ? (theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />) : <Sun size={20} />}
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <CreditBadge credits={4470} />
          <button className="w-[140px] h-[44px] bg-[var(--synthify-btn-primary)] hover:bg-[var(--synthify-btn-primary-hover)] text-[var(--synthify-btn-primary-text)] rounded-xl text-[15px] font-semibold transition-all duration-200 hover:brightness-110 cursor-pointer">
            Comprar
          </button>
          <Avatar name="Ana" size={44} />
        </div>
      </div>
    </header>
  );
}
