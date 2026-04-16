'use client';
import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

type PropertyType = 'HMO' | 'PBSA' | 'mixed-use' | '';

interface StepOneData {
  postcode: string;
  propertyType: PropertyType;
  units: string;
}

interface StepTwoData {
  preferredDate: string;
  notes: string;
  fileName: string;
}

export default function OrderFormSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [stepOne, setStepOne] = useState<StepOneData>({ postcode: '', propertyType: '', units: '' });
  const [stepTwo, setStepTwo] = useState<StepTwoData>({ preferredDate: '', notes: '', fileName: '' });
  const [submitted, setSubmitted] = useState(false);

  // Reveal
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

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const canProceedStep1 = stepOne.postcode.trim().length >= 5 && stepOne.propertyType !== '' && stepOne.units.trim() !== '';

  const handleStepOneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canProceedStep1) setStep(2);
  };

  const handleStepTwoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only submission — backend connection point
    setSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setStepTwo((p) => ({ ...p, fileName: file.name }));
  };

  return (
    <>
      {/* ── Order Section ── */}
      <section id="order" ref={sectionRef} className="py-20 md:py-28 bg-navy-dark overflow-hidden relative">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_60%_40%,rgba(234,88,12,0.6)_0%,transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_20%_80%,rgba(30,41,59,0.9)_0%,transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Left: copy */}
            <div>
              <div className="reveal">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-3 block">Book Now</span>
                <h2 className="font-display text-4xl md:text-5xl font-medium text-white leading-tight mb-5">
                  Start your<br />valuation today.
                </h2>
                <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-sm">
                  A fixed fee of £425 includes the site visit, comprehensive valuation report, comparable sales analysis, and market assessment. Transparent pricing with no surprises.
                </p>
              </div>

              <div className="space-y-4 reveal reveal-delay-2">
                {[
                  { icon: 'MapPinIcon', text: 'Covering all major UK cities and surrounding counties' },
                  { icon: 'ClockIcon', text: 'Site visit within 48 hours · Report within 5 working days' },
                  { icon: 'DocumentCheckIcon', text: 'RICS-compliant reports accepted by all major lenders' },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <Icon name={item.icon as any} size={17} className="text-coral mt-0.5 shrink-0" />
                    <span className="text-white/60 text-sm leading-relaxed">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Portfolio link */}
              <div className="mt-8 reveal reveal-delay-3">
                <a href="mailto:portfolio@propwise.co.uk" className="text-sm text-coral/80 hover:text-coral underline underline-offset-4 decoration-coral/30 transition-colors">
                  Need five or more valuations? Enquire about portfolio rates →
                </a>
              </div>
            </div>

            {/* Right: price card */}
            <div className="reveal reveal-delay-2">
              <div className="bg-canvas rounded-2xl p-8 md:p-10 border border-white/5 shadow-2xl">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="font-display text-5xl text-ink font-medium">£425</div>
                    <div className="text-muted text-xs mt-1">per property · all-inclusive</div>
                  </div>
                  <span className="credential-pill text-xs">
                    <Icon name="CheckBadgeIcon" size={14} className="text-coral" />
                    RICS Registered
                  </span>
                </div>

                <hr className="meadow-rule mb-6" />

                <ul className="space-y-3 mb-8">
                  {[
                    'Comprehensive on-site property inspection',
                    'Detailed PDF valuation report (14-18 pages)',
                    'Comparable sales analysis spreadsheet',
                    'Local market trend assessment',
                    'Location and amenities evaluation',
                    '30 days of follow-up consultation',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-ink-light">
                      <Icon name="CheckIcon" size={15} className="text-coral shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => { setModalOpen(true); setStep(1); setSubmitted(false); }}
                  className="btn-primary w-full py-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2"
                >
                  Book Your Valuation — £425
                  <Icon name="ArrowRightIcon" size={16} className="text-white/70" />
                </button>

                <p className="text-center text-xs text-muted/50 mt-4">
                  Secure payment via Stripe · VAT invoice provided
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form Modal ── */}
      <div
        className={`form-overlay flex items-center justify-center p-4 md:p-8 ${modalOpen ? 'open' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        role="dialog"
        aria-modal="true"
        aria-label="Order appraisal form"
      >
        <div className="form-panel w-full max-w-lg">
          {/* Modal header */}
          <div className="flex items-center justify-between p-6 border-b border-stone/20">
            <div>
              <div className="font-display text-xl text-ink font-medium">Book Your Valuation</div>
              <div className="text-xs text-muted/60 mt-0.5">
                {submitted ? 'Confirmation' : step === 1 ? 'Step 1 of 2 — Property Details' : 'Step 2 of 2 — Site Visit Preferences'}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Step dots */}
              {!submitted && (
                <div className="flex gap-1.5">
                  <div className={`step-dot ${step >= 1 ? 'active' : ''}`} />
                  <div className={`step-dot ${step >= 2 ? 'active' : ''}`} />
                </div>
              )}
              <button
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone/20 hover:bg-stone/30 flex items-center justify-center transition-colors"
                aria-label="Close form"
              >
                <Icon name="XMarkIcon" size={16} className="text-muted" />
              </button>
            </div>
          </div>

          {/* Modal body */}
          <div className="p-6">
            {submitted ? (
              /* ── Confirmation ── */
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-green/12 flex items-center justify-center mx-auto mb-5">
                  <Icon name="CheckCircleIcon" size={28} className="text-green-dark" />
                </div>
                <h3 className="font-display text-2xl text-ink font-medium mb-3">Booking Received</h3>
                <p className="text-sm text-muted leading-relaxed max-w-sm mx-auto mb-6">
                  We'll confirm your site visit date by email within 4 business hours. A calendar invitation and access instructions will follow once confirmed.
                </p>
                <div className="p-4 bg-card rounded-xl border border-coral/15 text-left mb-6">
                  <div className="text-xs font-semibold text-muted mb-2 uppercase tracking-widest">Your Booking Summary</div>
                  <div className="space-y-1.5 text-sm text-ink-light">
                    <div className="flex justify-between"><span className="text-muted/70">Postcode</span><span>{stepOne.postcode.toUpperCase()}</span></div>
                    <div className="flex justify-between"><span className="text-muted/70">Type</span><span>{stepOne.propertyType}</span></div>
                    <div className="flex justify-between"><span className="text-muted/70">Units</span><span>{stepOne.units}</span></div>
                    <div className="flex justify-between"><span className="text-muted/70">Preferred Date</span><span>{stepTwo.preferredDate || 'Flexible'}</span></div>
                    <hr className="meadow-rule my-2" />
                    <div className="flex justify-between font-semibold text-ink"><span>Total</span><span>£425</span></div>
                  </div>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="btn-primary px-8 py-3 rounded-lg text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            ) : step === 1 ? (
              /* ── Step 1 ── */
              <form onSubmit={handleStepOneSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">Postcode</label>
                  <input
                    type="text"
                    className="field"
                    placeholder="e.g. BS8 3NA"
                    value={stepOne.postcode}
                    onChange={(e) => setStepOne((p) => ({ ...p, postcode: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">Property Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['House', 'Flat', 'Other'] as PropertyType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setStepOne((p) => ({ ...p, propertyType: t }))}
                        className={`py-3 rounded-xl text-xs font-semibold border transition-all ${
                          stepOne.propertyType === t
                            ? 'bg-coral/15 border-coral/40 text-coral-dark' : 'bg-canvas border-stone/20 text-muted hover:border-stone/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">Number of Bedrooms</label>
                  <input
                    type="number"
                    className="field"
                    placeholder="e.g. 3"
                    min={1}
                    value={stepOne.units}
                    onChange={(e) => setStepOne((p) => ({ ...p, units: e.target.value }))}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={!canProceedStep1}
                  className={`btn-primary w-full py-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 ${
                    !canProceedStep1 ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                >
                  Continue
                  <Icon name="ArrowRightIcon" size={15} className="text-white/70" />
                </button>
              </form>
            ) : (
              /* ── Step 2 ── */
              <form onSubmit={handleStepTwoSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">Preferred Site Visit Date</label>
                  <input
                    type="date"
                    className="field"
                    value={stepTwo.preferredDate}
                    onChange={(e) => setStepTwo((p) => ({ ...p, preferredDate: e.target.value }))}
                  />
                  <p className="text-xs text-muted/50 mt-1">Leave blank if flexible — we'll suggest three options.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">
                    Upload Property Documents <span className="font-normal normal-case text-muted/40">(optional)</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 bg-canvas border border-dashed border-stone/30 rounded-xl cursor-pointer hover:border-coral/50 transition-colors">
                    <Icon name="ArrowUpTrayIcon" size={18} className="text-muted/50 shrink-0" />
                    <span className="text-sm text-muted/60 truncate">
                      {stepTwo.fileName || 'Click to upload floor plans or EPC'}
                    </span>
                    <input type="file" accept=".pdf,.xlsx,.xls,.csv" className="sr-only" onChange={handleFileChange} />
                  </label>
                  <p className="text-xs text-muted/40 mt-1">PDF, Excel, or CSV · Max 10 MB</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-widest">Additional Information <span className="font-normal normal-case text-muted/40">(optional)</span></label>
                  <textarea
                    className="field resize-none"
                    rows={3}
                    placeholder="Access details, extension plans, specific requirements..."
                    value={stepTwo.notes}
                    onChange={(e) => setStepTwo((p) => ({ ...p, notes: e.target.value }))}
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-lg text-sm font-semibold border border-stone/20 text-muted hover:bg-stone/5 transition-colors"
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-2 flex-grow py-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
                    Confirm Booking — £425
                    <Icon name="CheckIcon" size={15} className="text-white/70" />
                  </button>
                </div>

                <p className="text-center text-xs text-muted/40">
                  {/* Backend connection point: on submit, POST to /api/orders with form data */}
                  Payment taken after site visit confirmation · Secure via Stripe
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}