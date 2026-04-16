'use client';
import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FixedCtaBarProps {
  onOrderClick: () => void;
}

export default function FixedCtaBar({ onOrderClick }: FixedCtaBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`cta-bar ${visible ? 'visible' : ''}`} role="complementary" aria-label="Book valuation">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-coral animate-pulse" />
          <span className="text-sm text-muted font-medium">Residential property valuations · RICS-registered</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a href="mailto:portfolio@propwise.co.uk" className="text-xs text-muted/60 hover:text-coral transition-colors">
            Need five or more valuations? Enquire about portfolio rates
          </a>
          <button
            onClick={onOrderClick}
            className="btn-primary px-7 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            Book Your Valuation
            <span className="font-medium text-white/75">£425</span>
            <Icon name="ArrowRightIcon" size={14} className="text-white/60" />
          </button>
        </div>
      </div>
    </div>
  );
}