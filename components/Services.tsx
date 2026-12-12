import React, { useState } from 'react';
import { Page } from '../types';
import { CornerMarks, Reveal, SectionKicker } from './ArchitecturalPrimitives';

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const serviceSlides = [
    {
      index: '01',
      title: 'Ethical Sourcing',
      category: 'GLOBAL · SOURCING',
      description:
        'Direct partnerships with artisanal and small-scale mining cooperatives across Africa ensuring conflict-free, responsibly extracted gold with full supply chain traceability.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDx8dbWM9ByCGQgvH2OcD5N8TVH7vy0jvZVK2Nlt-hTaIwkC2Fm0Xn21tY804XM7Ub2NhgX4deiT07p78liXjBVhZIud0EEK4erelApnjt1vgQeKIgAUllI-jnc62RPmD_WvZ5LZvGbddJ2TJNwR1oHKtqRQm6Ji9VE7GuyuCjC1GAL3Un-7EGqXE0XVDb94gCbvoKkIXW5yHD33Nb9Rg3kj64XQQ32RSVrPW6UHarHlHDyVnFyD3jhBmt2N5aRsBgoCkx2dUhjVZNO',
      imageAlt: 'Miner displaying raw gold nugget',
      metricValue: '100',
      metricSuffix: '%',
      metricLabel: 'Ethically Sourced',
      features: [
        {
          icon: 'ph-handshake',
          label: 'Fair Trade',
          detail: 'Direct local mine partnerships',
        },
        {
          icon: 'ph-leaf',
          label: 'Eco Standards',
          detail: 'Environmental safety & rehab',
        },
        {
          icon: 'ph-path',
          label: 'Traceability',
          detail: 'Mine-to-refinery custody',
        },
      ],
    },
    {
      index: '02',
      title: 'Assaying & Refining',
      category: 'XRF · 99.99% PURITY',
      description:
        'State-of-the-art XRF and fire assaying technology certified by independent international laboratories to guarantee exact weight and purity up to 99.99%.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6WlfkCLHVqj7TAV2Mr8QrHXoZ_EQy9fhY2HtrXfpApOr8yIH_W_kdqKmJooprHqjKP0tEw_XCncUupRS7iLRd6fRzrI5mLiqvV7JsSD7UDDcci7_WqGXaYvaNdz48MBYYVG28OK4zN2KYb8R_esIXGZJQhlqQ_QyukR39nH2RdE82CCwc1QBkXbiFa019gr621Ho6Ius7LNZBGY9MAaMnGYizTJ8X-y7Lew3OiEw77p2wxgzAy50ogs5kaJGCDPA_tG3adkqfyyEA',
      imageAlt: 'Precision lab scale for gold assaying and purity verification',
      metricValue: '99.99',
      metricSuffix: '%',
      metricLabel: 'Verified Purity Standard',
      features: [
        {
          icon: 'ph-flask',
          label: 'XRF & Fire Assay',
          detail: 'Precision purity analysis',
        },
        {
          icon: 'ph-seal-check',
          label: 'Certified Labs',
          detail: 'Independent global verification',
        },
        {
          icon: 'ph-briefcase',
          label: 'A Full Services',
          detail: 'Global trading & mining scope',
        },
      ],
    },
    {
      index: '03',
      title: 'Trading & Documentation',
      category: 'OECD · COMPLIANCE',
      description:
        'Comprehensive export permits, customs clearance, and OECD-aligned compliance frameworks delivering accurate documentation for seamless international gold trade.',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/bg2.jpg?resize=1536%2C778&ssl=1',
      imageAlt: 'Gold trading documentation and international compliance',
      metricValue: '28',
      metricSuffix: '+',
      metricLabel: "Year's of Experience",
      features: [
        {
          icon: 'ph-scales',
          label: 'OECD Compliant',
          detail: 'International trade compliance',
        },
        {
          icon: 'ph-files',
          label: 'Swift Customs',
          detail: 'Accurate export documentation',
        },
        {
          icon: 'ph-wrench',
          label: 'Maintenance',
          detail: 'Trusted mining & trade support',
        },
      ],
    },
    {
      index: '04',
      title: 'Global Logistics',
      category: 'BRINKS · G4S · CIF',
      description:
        'Reliable, fully insured air freight via premier secure carriers including Brinks, G4S, and Malca-Amit with real-time tracking to Dubai, Europe, Asia, and North America.',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/imgi_6_goooo-m5KL1R1L7BSQGEo1-1.jpg?w=750&ssl=1',
      imageAlt: 'Secure global gold delivery and armored logistics',
      metricValue: '4',
      metricSuffix: '+',
      metricLabel: 'Global Trading Hubs',
      features: [
        {
          icon: 'ph-shield-check',
          label: 'Secure Carriers',
          detail: 'Brinks, G4S & Malca-Amit',
        },
        {
          icon: 'ph-airplane-takeoff',
          label: 'CIF Shipping',
          detail: 'Insured international air freight',
        },
        {
          icon: 'ph-clock',
          label: '2hr Clearance',
          detail: 'Direct Entebbe hub export',
        },
      ],
    },
  ];

  const active = serviceSlides[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? serviceSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === serviceSlides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="services"
      className="bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Split Header Row */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-6">
            <SectionKicker label="What We Do" tone="dark" className="mb-4" />
            <h2 className="font-display font-normal text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.08] tracking-[-0.03em] text-white text-balance">
              Get Premium Gold <br /> Services
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65 mb-6 max-w-xl">
              Pearl Gold Hub is a specialized gold trading and mining company, connecting buyers to high-quality, responsibly sourced gold across Africa. Our focus on integrity, efficiency, and professionalism has established us as a trusted leader.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/?page=contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
                Contact Us
              </a>
              <a
                href="/?page=services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center gap-2.5 bg-[#181818] hover:bg-[#222222] text-white border border-white/15 hover:border-[#D5BE47] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#D5BE47]"></span>
                Explore Services
              </a>
            </div>
          </div>
        </Reveal>

        {/* Interactive 4-Slide Showcase Card + Dynamic Framed Photo & Metric Overlay */}
        <Reveal delayMs={80} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Dark Architectural Feature Card */}
          <div className="lg:col-span-7 relative bg-[#161616] border border-white/[0.08] p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[460px]">
            <CornerMarks tone="dark" />

            {/* Top Meta Row */}
            <div className="flex items-center justify-between gap-4 mb-10">
              <span className="font-mono text-xs tracking-[0.12em] text-white/80 tabular-nums">
                [{active.index}]
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                {active.category}
              </span>
            </div>

            {/* Animated Active Slide Body */}
            <div key={active.index} className="my-auto animate-pgh-slide-in">
              <h3 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-white mb-4">
                {active.title}
              </h3>
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65 max-w-xl mb-10">
                {active.description}
              </p>

              {/* 3-Column Icon-Backed Sub-Capabilities Row (Exact ELIOS [01] Feature Strip) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-white/10">
                {active.features.map((feat) => (
                  <div key={feat.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-white/80">
                      <i className={`ph-duotone ${feat.icon} text-base text-[#D5BE47]`}></i>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                        {feat.label}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] leading-[1.55] uppercase tracking-[0.03em] text-white/90">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Controls Row: Primary Gold CTA + Slide Selector & Arrows */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-10 mt-6">
              <a
                href="/?page=contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
                Contact Us
              </a>

              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1 mr-2">
                  {serviceSlides.map((slide, idx) => (
                    <button
                      key={slide.index}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${slide.title}`}
                      className={`px-2.5 py-2 font-mono text-[10px] tabular-nums transition-colors cursor-pointer ${
                        activeSlide === idx
                          ? 'bg-white/15 text-[#D5BE47]'
                          : 'text-white/45 hover:text-white'
                      }`}
                    >
                      {slide.index}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous service"
                  className="w-10 h-10 bg-[#1F1F1F] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/10 flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <i className="ph ph-arrow-left text-sm"></i>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next service"
                  className="w-10 h-10 bg-[#1F1F1F] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/10 flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <i className="ph ph-arrow-right text-sm"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Right Framed Image with Dynamic Slide Photo & Frosted Metric Overlay */}
          <div className="lg:col-span-5 relative overflow-hidden border border-white/[0.08] bg-[#161616] min-h-[380px] lg:min-h-[480px]">
            <img
              key={active.image}
              src={active.image}
              alt={active.imageAlt}
              className="w-full h-full object-cover object-center animate-pgh-slide-in"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <CornerMarks tone="dark" />

            {/* ELIOS-style Bottom-Right Glass Metric Tile */}
            <div
              key={active.metricLabel}
              className="absolute bottom-5 right-5 left-5 sm:left-auto sm:min-w-[240px] bg-black/55 backdrop-blur-md border border-white/15 p-6 animate-pgh-slide-in"
            >
              <CornerMarks tone="dark" offset="tight" />
              <div className="font-display font-normal text-4xl sm:text-5xl tabular-nums text-white leading-none mb-2">
                {active.metricValue}
                <span className="text-[#D5BE47]">{active.metricSuffix}</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                {active.metricLabel}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Interactive Service Strip for Quick Direct Access */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {serviceSlides.map((slide, idx) => (
            <button
              key={slide.index}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`text-left px-4 py-3.5 border transition-colors cursor-pointer ${
                activeSlide === idx
                  ? 'bg-[#181818] border-[#D5BE47]/65 text-white'
                  : 'bg-transparent border-white/[0.08] text-white/55 hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#D5BE47] mr-2 tabular-nums">
                {slide.index}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;