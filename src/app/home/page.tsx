'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import SplitInspectionSection from './components/SplitInspectionSection';
import SampleReportSection from './components/SampleReportSection';
import CredentialsSection from './components/CredentialsSection';
import OrderFormSection from './components/OrderFormSection';
import FixedCtaBar from './components/FixedCtaBar';

export default function HomePage() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas">
      <Header />

      <main>
        <HeroSection />
        <SplitInspectionSection />
        <SampleReportSection />
        <CredentialsSection />
        <OrderFormSection />
      </main>

      <Footer />

      {/* Fixed bottom CTA bar — always visible after first scroll */}
      <FixedCtaBar onOrderClick={() => {
        const orderSection = document.getElementById('order');
        orderSection?.scrollIntoView({ behavior: 'smooth' });
      }} />
    </div>
  );
}