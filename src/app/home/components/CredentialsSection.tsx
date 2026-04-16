'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const stats = [
{ value: '850+', label: 'Valuations Delivered', note: 'Since 2018' },
{ value: '£3.2bn', label: 'Property Value Assessed', note: 'Total portfolio value' },
{ value: '24 hrs', label: 'Site Visit Booking', note: 'From initial enquiry' },
{ value: '5 days', label: 'Report Delivery', note: 'Average turnaround' }];


const clientTypes = [
{ icon: 'HomeModernIcon', label: 'Buy-to-Let Investors', desc: 'Single properties to portfolios of 50+ units' },
{ icon: 'BuildingOffice2Icon', label: 'Portfolio Managers', desc: 'Quarterly valuations and asset benchmarking' },
{ icon: 'AcademicCapIcon', label: 'Property Developers', desc: 'Pre-purchase assessments and GDV calculations' }];


const testimonials = [
{
  quote: "The comparable sales analysis was thorough and well-presented. Our mortgage lender accepted the valuation without any queries, speeding up our purchase significantly.",
  name: "James Thornton",
  role: "Property Investor",
  company: "Thornton Property Holdings",
  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
},
{
  quote: "We rely on Propwise for quarterly valuations across our 35-property portfolio. Their consistency and attention to detail makes our reporting effortless.",
  name: "Sarah Chen",
  role: "Investment Director",
  company: "Meridian Residential Fund",
  img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80"
}];


export default function CredentialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {if (e.isIntersecting) e.target.classList.add('visible');}),
      { threshold: 0.08 }
    );
    section.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="credentials" ref={sectionRef} className="py-20 md:py-28 bg-canvas overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <div className="reveal mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-3 block">Who We Work With</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight max-w-lg">
              Trusted across<br />the property sector.
            </h2>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              From individual investors to large portfolio managers — our valuations meet the highest professional standards.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map((stat, i) =>
          <div
            key={stat.label}
            className={`reveal p-6 bg-card rounded-2xl border border-coral/15`}
            style={{ transitionDelay: `${i * 0.1}s` }}>

              <div className="stat-number mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-ink mb-0.5">{stat.label}</div>
              <div className="text-xs text-muted/60">{stat.note}</div>
            </div>
          )}
        </div>

        <hr className="meadow-rule mb-14" />

        {/* Client types */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {clientTypes.map((ct, i) =>
          <div
            key={ct.label}
            className={`reveal flex gap-4 p-5 bg-card rounded-2xl border border-stone/20 hover:border-coral/35 transition-colors`}
            style={{ transitionDelay: `${i * 0.12}s` }}>

              <div className="w-11 h-11 rounded-xl bg-coral/12 flex items-center justify-center shrink-0">
                <Icon name={ct.icon as any} size={22} className="text-coral-dark" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink mb-1">{ct.label}</div>
                <div className="text-xs text-muted/70 leading-relaxed">{ct.desc}</div>
              </div>
            </div>
          )}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) =>
          <div
            key={t.name}
            className={`reveal p-7 bg-card rounded-2xl border border-stone/20`}
            style={{ transitionDelay: `${i * 0.15}s` }}>

              <Icon name="ChatBubbleLeftEllipsisIcon" size={28} className="text-coral/50 mb-4" />
              <p className="text-sm text-ink-light leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-muted/10 shrink-0">
                  <AppImage
                  src={t.img}
                  alt={`Portrait of ${t.name}, ${t.role} at ${t.company}`}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover" />

                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-muted/60">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Credential pills */}
        <div className="flex flex-wrap gap-3 mt-10 reveal reveal-delay-3">
          {[
          'RICS Registered Valuers — Professional Standards UK 2024',
          'Land Registry Data Integration',
          'Comprehensive Comparable Analysis',
          'UK Finance Compliant Reports',
          'Lender-Approved Methodology'].
          map((pill) =>
          <span key={pill} className="credential-pill">
              <Icon name="CheckCircleIcon" size={14} className="text-coral" />
              {pill}
            </span>
          )}
        </div>
      </div>
    </section>);

}