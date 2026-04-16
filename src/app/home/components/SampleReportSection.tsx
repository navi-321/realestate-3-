'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ReportLine {
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

const reportLines: ReportLine[] = [
  { label: 'Property Reference', value: 'PRW-2026-0842', note: '4-bed detached, modern build, BS postcode' },
  { label: 'Inspection Date', value: '8 March 2026' },
  { label: 'Current Market Value', value: '£485,000', highlight: true },
  { label: 'Price per Sq Ft', value: '£342', note: 'based on 1,418 sq ft internal area' },
  { label: 'Comparable Sales', value: '18 analysed', note: 'transactions within 1 mile, last 6 months' },
  { label: 'Rental Value', value: '£1,850 pcm', note: 'estimated monthly rental income' },
  { label: 'Gross Yield', value: '4.58%', note: 'based on current market value' },
  { label: 'Market Trend', value: '+3.2%', note: 'annual growth in local area' },
  { label: 'Confidence Level', value: 'High', note: 'strong comparable evidence' },
];

const deliverables = [
  { icon: 'DocumentTextIcon', label: 'Detailed PDF valuation report', desc: '14-18 pages, professionally formatted' },
  { icon: 'TableCellsIcon', label: 'Comparable sales analysis', desc: 'Spreadsheet with full transaction details' },
  { icon: 'ChartBarIcon', label: 'Market trend analysis', desc: 'Local area performance and projections' },
  { icon: 'MapPinIcon', label: 'Location assessment', desc: 'Amenities, schools, transport links' },
];

export default function SampleReportSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    section.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="sample-report" ref={sectionRef} className="bg-card py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-3 block">Sample Output</span>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-4">
            What you'll receive.
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
            Preview the quality and depth of our valuation reports. Clear, comprehensive, and ready for your lender or investment committee.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Mock report panel */}
          <div className="reveal reveal-delay-1 report-card">
            {/* Report header */}
            <div className="bg-navy-dark px-6 py-5 flex items-center justify-between rounded-t-[1.25rem]">
              <div>
                <div className="font-display text-white text-lg font-medium">Propwise</div>
                <div className="text-white/40 text-xs tracking-widest uppercase">Residential Valuation Report</div>
              </div>
              <div className="text-right">
                <div className="text-white/40 text-[10px] tracking-widest uppercase">Ref</div>
                <div className="text-white text-xs font-mono">PRW-2026-0842</div>
              </div>
            </div>

            {/* Report lines */}
            <div className="divide-y divide-slate/8">
              {reportLines.map((line) => (
                <div
                  key={line.label}
                  className={`px-6 py-3.5 flex items-start justify-between gap-4 ${
                    line.highlight ? 'bg-coral/8' : ''
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-medium ${line.highlight ? 'text-coral-dark' : 'text-muted'}`}>
                      {line.label}
                    </div>
                    {line.note && (
                      <div className="text-[10px] text-muted/50 mt-0.5 leading-relaxed">{line.note}</div>
                    )}
                  </div>
                  <div
                    className={`text-sm font-semibold shrink-0 ${
                      line.highlight ? 'text-coral-dark font-display text-base' : 'text-ink'
                    }`}
                  >
                    {line.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Report footer */}
            <div className="px-6 py-4 border-t border-stone/20 flex items-center justify-between">
              <span className="text-[10px] text-muted/40 tracking-widest uppercase">RICS Valuation — Professional Standards UK 2024</span>
              <span className="text-[10px] text-coral font-medium">Page 1 of 16</span>
            </div>
          </div>

          {/* Deliverables list + CTA */}
          <div className="space-y-6">
            <div className="reveal reveal-delay-2">
              <h3 className="font-display text-2xl text-ink font-medium mb-1">Every valuation includes:</h3>
              <p className="text-muted text-sm">Four comprehensive documents, delivered within five working days.</p>
            </div>

            <div className="space-y-4">
              {deliverables.map((item, i) => (
                <div
                  key={item.label}
                  className={`reveal flex items-start gap-4 p-4 bg-canvas rounded-xl border border-stone/20 hover:border-coral/40 transition-colors`}
                  style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-coral/12 flex items-center justify-center shrink-0">
                    <Icon name={item.icon as any} size={20} className="text-coral-dark" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink mb-0.5">{item.label}</div>
                    <div className="text-xs text-muted/70">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Turnaround note */}
            <div className="reveal reveal-delay-4 p-5 bg-coral/8 rounded-xl border border-coral/20">
              <div className="flex items-center gap-3 mb-2">
                <Icon name="ClockIcon" size={18} className="text-coral-dark" />
                <span className="text-sm font-semibold text-ink">5 working days from inspection</span>
              </div>
              <p className="text-xs text-muted/70 leading-relaxed">
                We schedule site visits within 48 hours of booking. Multiple property portfolios receive coordinated scheduling with a dedicated account manager.
              </p>
            </div>

            <div className="reveal reveal-delay-4">
              <a href="#order" className="btn-primary w-full py-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
                Book Your Valuation — £425
                <Icon name="ArrowRightIcon" size={16} className="text-white/70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}