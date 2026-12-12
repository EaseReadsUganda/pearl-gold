import React, { useState } from 'react';
import { Page } from '../types';
import { CornerMarks, Reveal, SectionKicker } from './ArchitecturalPrimitives';

interface ProcessProps {
  onNavigate?: (page: Page) => void;
}

const Process: React.FC<ProcessProps> = ({ onNavigate }) => {
  const [pageIndex, setPageIndex] = useState<0 | 1>(0);

  const steps = [
    {
      id: '01',
      title: 'Sourcing',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAXZ_Kx7CJxrSz8mS5wcew_8ZNZ-ecwQ0lvWDR7vpuElGTV8L3crzvamTFj6XqTOXe_BHxBJvQb9Atet1pjkNAP4npaaELg-iEGii63IGYahN5h8UfkKM8nWI3p215cmgt_NUIlwivepJg3LSCNMfW2AY87EEqKFLNN8wyhrW8grGUIjTGvbk9uqdMGxZ7ZmaXnNKKyWu6hSxSorIWQX-h9j40KFC9jGcpdWeU_1OZdG37bkrD11_cuAbjCRQgeZD03aqAJxj2CHlO0',
      summary:
        'Direct ethical partnerships with artisanal and small-scale mining cooperatives across Africa for fully traceable gold.',
      meta: 'ETHICAL MINING · TRACEABILITY · FAIR TRADE',
      cta: 'Explore Services',
    },
    {
      id: '02',
      title: 'Testing & Verification',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6WlfkCLHVqj7TAV2Mr8QrHXoZ_EQy9fhY2HtrXfpApOr8yIH_W_kdqKmJooprHqjKP0tEw_XCncUupRS7iLRd6fRzrI5mLiqvV7JsSD7UDDcci7_WqGXaYvaNdz48MBYYVG28OK4zN2KYb8R_esIXGZJQhlqQ_QyukR39nH2RdE82CCwc1QBkXbiFa019gr621Ho6Ius7LNZBGY9MAaMnGYizTJ8X-y7Lew3OiEw77p2wxgzAy50ogs5kaJGCDPA_tG3adkqfyyEA',
      summary:
        'State-of-the-art XRF and fire assay verification guaranteeing certified purity levels up to 99.99% and exact weight.',
      meta: 'XRF ASSAY · FIRE ASSAY · 99.99% PURITY',
      cta: 'Explore Services',
    },
    {
      id: '03',
      title: 'Trading & Documentation',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/bg2.jpg?resize=1536%2C778&ssl=1',
      summary:
        'Accurate export permits, customs clearance, and OECD-aligned compliance documentation for seamless international trade.',
      meta: 'OECD COMPLIANCE · EXPORT PERMITS · SWIFT',
      cta: 'Explore Services',
    },
    {
      id: '04',
      title: 'Delivery',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/imgi_6_goooo-m5KL1R1L7BSQGEo1-1.jpg?w=750&ssl=1',
      summary:
        'Fully insured global air freight through trusted carriers including Brinks, G4S, and Malca-Amit with live tracking.',
      meta: 'BRINKS & G4S · FULL INSURANCE · CIF DELIVERY',
      cta: 'Contact Us',
    },
  ];

  const visibleSteps = pageIndex === 0 ? steps.slice(0, 2) : steps.slice(2, 4);

  const handleAction = (e: React.MouseEvent, target: Page) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  return (
    <section className="bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Header Row matching ELIOS "INDUSTRIES SERVED" with Right Arrow Controls */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-6">
            <SectionKicker label="Working Style" tone="dark" className="mb-4" />
            <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-white text-balance">
              Our Business <br /> Working Process
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65 max-w-md">
              We are one of the leading companies in manufacturing &amp; petro chemical products. We make long-term investments goal industrial solutions.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPageIndex(pageIndex === 0 ? 1 : 0)}
                aria-label="Previous process steps"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ph ph-caret-left text-sm"></i>
              </button>
              <button
                type="button"
                onClick={() => setPageIndex(pageIndex === 0 ? 1 : 0)}
                aria-label="Next process steps"
                className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ph ph-caret-right text-sm"></i>
              </button>
            </div>
          </div>
        </Reveal>

        {/* 2-Up Split Architectural Cards (Exact ELIOS Left Photo + Right Dark Card Geometry) */}
        <div key={pageIndex} className="grid grid-cols-1 lg:grid-cols-2 gap-5 animate-pgh-slide-in">
          {visibleSteps.map((step) => (
            <div
              key={step.id}
              className="grid grid-cols-1 sm:grid-cols-12 bg-[#161616] border border-white/[0.08] overflow-hidden group min-h-[370px]"
            >
              {/* Left Image Half */}
              <div className="sm:col-span-5 relative min-h-[240px] sm:min-h-full overflow-hidden bg-[#111111]">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-3.5 left-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 bg-black/60 backdrop-blur-sm px-2.5 py-1">
                  {step.id} Step
                </div>
              </div>

              {/* Right Content Half */}
              <div className="sm:col-span-7 relative p-7 sm:p-8 flex flex-col justify-between">
                <CornerMarks tone="dark" offset="tight" />

                <div>
                  <span className="block font-mono text-xs tracking-[0.12em] text-white/60 mb-5 tabular-nums">
                    [{step.id}]
                  </span>
                  <h3 className="font-display font-normal text-2xl sm:text-[26px] tracking-[-0.02em] text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="font-mono text-[11px] leading-[1.75] tracking-[0.03em] uppercase text-white/65 mb-6">
                    {step.summary}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/45 pt-4 border-t border-white/10">
                    {step.meta}
                  </p>
                </div>

                <div className="pt-7">
                  <a
                    href={step.id === '04' ? '/?page=contact' : '/?page=services'}
                    onClick={(e) => handleAction(e, step.id === '04' ? 'contact' : 'services')}
                    className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
                    {step.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All 4 Steps Quick Index Bar so all 4 stages are always directly addressable */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6 border-t border-white/[0.08]">
          {steps.map((step, idx) => {
            const isVisible = pageIndex === 0 ? idx < 2 : idx >= 2;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setPageIndex(idx < 2 ? 0 : 1)}
                className={`text-left px-4 py-3 border transition-colors cursor-pointer ${
                  isVisible
                    ? 'bg-[#181818] border-[#D5BE47]/60 text-white'
                    : 'bg-transparent border-white/[0.08] text-white/55 hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#D5BE47] mr-2 tabular-nums">
                  {step.id}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;