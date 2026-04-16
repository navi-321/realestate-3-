'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-stone/20 py-3.5' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            size={28}
            text="Propwise"
            className={`font-display font-semibold tracking-tight text-lg transition-colors duration-300 ${
              scrolled ? 'text-ink' : 'text-white'
            }`}
          />
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {['Our Process', 'Sample Report', 'Credentials']?.map((item) => (
            <a
              key={item}
              href={`#${item?.toLowerCase()?.replace(' ', '-')}`}
              className={`text-sm font-medium transition-colors duration-300 hover:text-coral ${
                scrolled ? 'text-muted' : 'text-white/80'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#order"
          className="btn-primary px-5 py-2.5 rounded-lg text-sm hidden md:inline-flex items-center gap-2"
        >
          <span>Book Valuation</span>
          <span className="font-medium text-white/80">£425</span>
        </a>
      </div>
    </header>
  );
}