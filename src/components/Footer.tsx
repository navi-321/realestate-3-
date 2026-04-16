import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-stone/20 py-10 px-6 bg-canvas">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Logo + copyright */}
        <div className="flex items-center gap-3">
          <AppLogo size={20} text="Propwise" className="font-display text-sm text-ink/70 font-semibold" />
          <span className="text-muted-light text-sm">·</span>
          <span className="text-sm text-muted">© 2026</span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-6 text-sm font-medium text-muted">
          {[
            { label: 'Our Process', href: '#our-process' },
            { label: 'Sample Report', href: '#sample-report' },
            { label: 'Credentials', href: '#credentials' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ]?.map((link) => (
            <a
              key={link?.label}
              href={link?.href}
              className="hover:text-ink transition-colors duration-200 focus:outline-none focus:underline"
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* Contact */}
        <a
          href="mailto:hello@propwise.co.uk"
          className="text-sm text-muted/70 hover:text-coral transition-colors"
        >
          hello@propwise.co.uk
        </a>
      </div>
    </footer>
  );
}