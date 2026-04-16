'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';


interface Panel {
  id: string;
  photoSide: 'left' | 'right';
  photoSrc: string;
  photoAlt: string;
  photoLabel: string;
  dataTitle: string;
  dataSubtitle: string;
  stats: {label: string;value: string;note: string;}[];
  bodyText: string;
  tag: string;
}

const panels: Panel[] = [
{
  id: 'panel-1',
  photoSide: 'left',
  photoSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  photoAlt: 'Elegant period property interior with original fireplaces and modern furnishings',
  photoLabel: 'Period Properties · Victorian & Edwardian',
  dataTitle: 'Valuation Approach',
  dataSubtitle: 'How we determine market value',
  tag: 'Step 01',
  stats: [
  { label: 'Comparable Sales', value: '15–25', note: 'analysed from Land Registry and agency data within 1-mile radius' },
  { label: 'Price per Sq Ft', value: '£385', note: 'average for 3-bed semi-detached in comparable condition' },
  { label: 'Rental Yield', value: '5.8%', note: 'gross yield based on current market rents in the area' }],

  bodyText:
  'We begin with a comprehensive sales comparison approach, examining recent transactions of similar properties in your vicinity. Our analysis factors in location nuances, property condition, and unique characteristics that influence market value.'
},
{
  id: 'panel-2',
  photoSide: 'right',
  photoSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  photoAlt: 'Contemporary kitchen and living space in a modern residential development',
  photoLabel: 'New Developments · Modern Living',
  dataTitle: 'Market Evidence',
  dataSubtitle: 'Data that supports our assessment',
  tag: 'Step 02',
  stats: [
  { label: 'New Build Premium', value: '12%', note: 'average premium over equivalent resale properties' },
  { label: 'Capital Growth', value: '4.2%', note: 'annual appreciation for developments under 5 years' },
  { label: 'Market Demand', value: 'High', note: 'strong buyer interest in energy-efficient homes' }],

  bodyText:
  'For new developments, we analyse builder pricing strategies, comparable resale values, and market absorption rates. We account for warranties, energy efficiency ratings, and modern specification premiums that buyers are willing to pay.'
},
{
  id: 'panel-3',
  photoSide: 'left',
  photoSrc: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
  photoAlt: 'Stunning aerial view of residential neighbourhood with mix of property types',
  photoLabel: 'Portfolio View · Diverse Assets',
  dataTitle: 'Risk Analysis & Projections',
  dataSubtitle: 'Understanding value drivers',
  tag: 'Step 03',
  stats: [
  { label: 'Optimistic Scenario', value: '+18%', note: 'value uplift following area regeneration' },
  { label: 'Market Value', value: '£485k', note: 'current open market assessment' },
  { label: 'Conservative View', value: '−5%', note: 'stress test with extended marketing period' }],

  bodyText:
  'Each valuation includes sensitivity analysis showing best, expected, and cautious scenarios. Investors use this to assess entry points; homeowners understand their equity position. Our reports are written for clarity, ready for mortgage applications or investment decisions.'
}];


function StatCard({ stat, delay }: {stat: Panel['stats'][0];delay: string;}) {
  return (
    <div
      className="reveal bg-card rounded-xl p-4 border border-coral/15"
      style={{ transitionDelay: delay }}>

      <div className="stat-number mb-0.5">{stat.value}</div>
      <div className="text-sm font-semibold text-ink mb-1">{stat.label}</div>
      <div className="text-xs text-muted/70 leading-relaxed">{stat.note}</div>
    </div>);

}

function SplitPanel({ panel, index }: {panel: Panel;index: number;}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Reveal observer
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    section.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

    // Subtle parallax on photo
    const onScroll = () => {
      if (!photoRef.current) return;
      const rect = section.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const drift = (progress - 0.5) * 40;
      photoRef.current.style.transform = `translateY(${drift}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      revealObs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isPhotoLeft = panel.photoSide === 'left';

  const PhotoCol =
  <div className="relative w-full h-[55vw] max-h-[640px] min-h-[380px] overflow-hidden bg-slate/10">
      <div ref={photoRef} className="absolute inset-[-10%] w-[120%] h-[120%]">
        <AppImage
        src={panel.photoSrc}
        alt={panel.photoAlt}
        fill
        className="object-cover" />
      
      </div>
      {/* Veil overlay */}
      <div className={`absolute inset-0 ${isPhotoLeft ? 'bg-gradient-to-r from-transparent to-canvas/20' : 'bg-gradient-to-l from-transparent to-canvas/20'}`} />
      {/* Photo label */}
      <div className="absolute bottom-6 left-6 right-6">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-coral inline-block" />
          {panel.photoLabel}
        </span>
      </div>
    </div>;


  const DataCol =
  <div className="flex flex-col justify-center px-10 md:px-14 py-14 md:py-20 bg-canvas">
      <div className="reveal max-w-[480px]">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-3 block">{panel.tag}</span>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight mb-2">
          {panel.dataTitle}
        </h2>
        <p className="text-muted text-sm mb-8">{panel.dataSubtitle}</p>
        <hr className="meadow-rule mb-8" />
      </div>

      {/* Stats grid */}
      <div className="grid gap-3 mb-8">
        {panel.stats.map((stat, i) =>
      <StatCard
        key={stat.label}
        stat={stat}
        delay={`${0.1 + i * 0.12}s`} />

      )}
      </div>

      <p className="reveal text-sm text-muted leading-relaxed reveal-delay-4 max-w-[420px]">
        {panel.bodyText}
      </p>
    </div>;


  return (
    <div
      ref={sectionRef}
      id={index === 0 ? 'our-process' : undefined}
      className="grid md:grid-cols-2 min-h-[480px]">
      
      {isPhotoLeft ?
      <>
          {PhotoCol}
          {DataCol}
        </> :

      <>
          {DataCol}
          {PhotoCol}
        </>
      }
    </div>);

}

export default function SplitInspectionSection() {
  return (
    <section className="w-full overflow-hidden divide-y divide-stone/20">
      {/* Section intro */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-3 block">Our Process</span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight max-w-lg">
              Thorough analysis,<br />transparent results.
            </h2>
          </div>
          <p className="text-muted text-sm leading-relaxed max-w-xs md:text-right">
            A three-step methodology ensures every valuation is grounded in solid evidence and market reality.
          </p>
        </div>
      </div>

      {panels.map((panel, i) =>
      <SplitPanel key={panel.id} panel={panel} index={i} />
      )}
    </section>);

}