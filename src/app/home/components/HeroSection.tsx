'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fade-in headline after a beat
    const t1 = setTimeout(() => {
      headlineRef.current?.classList.add('visible');
    }, 200);
    const t2 = setTimeout(() => {
      subRef.current?.classList.add('visible');
    }, 400);
    return () => {clearTimeout(t1);clearTimeout(t2);};
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Full-bleed background photo */}
      <div className="absolute inset-0 w-full h-full">
        <AppImage
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Modern residential property exterior at dusk with warm interior lighting visible through large windows"
          fill
          priority
          className="object-cover object-center scale-[1.03] transition-transform duration-[8000ms] ease-out"
          style={{ transform: 'scale(1.0)' } as React.CSSProperties} />

      </div>

      {/* Layered atmospheric gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy/30 to-navy-dark/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/40 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 max-w-7xl mx-auto w-full">
        {/* Top badge */}
        <div className="absolute top-28 left-6 md:left-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 text-xs font-medium tracking-widest uppercase">
            Certified Surveyors · Trusted Since 2018
          </span>
        </div>

        <div className="max-w-2xl">
          <h1 ref={headlineRef} className="hero-headline mb-6">
            Your Property's True Value,<br />
            Expertly Determined.
          </h1>
          <p ref={subRef} className="hero-sub text-white/65 text-lg font-light leading-relaxed mb-10 max-w-lg">
            Comprehensive valuations for residential buy-to-let portfolios, new developments, and investment properties — backed by rigorous market analysis and comparable sales data.
          </p>

          {/* Hero CTA row */}
          <div ref={scrollRef} className="hero-sub flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a href="#order" className="btn-primary px-8 py-4 rounded-lg text-sm font-semibold inline-flex items-center gap-3">
              Book Your Valuation
              <span className="font-medium text-white/75 text-base">£425</span>
            </a>
            <a href="#our-process" className="text-white/60 text-sm font-medium hover:text-white/90 transition-colors underline underline-offset-4 decoration-white/30">
              Discover our approach ↓
            </a>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2 text-white/40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/40 animate-pulse" />
          <span className="text-[10px] tracking-[0.25em] uppercase rotate-90 origin-center translate-y-4">Scroll</span>
        </div>
      </div>
    </section>);

}