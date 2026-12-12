import React, { useRef } from 'react';
import { Page } from '../types';
import { CornerMarks, SectionKicker, useParallax } from './ArchitecturalPrimitives';

interface HeroProps {
  onNavigate?: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const parallaxY = useParallax(heroFrameRef, 26);

  const handleScrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoToContact = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  const socialLinks = [
    { name: 'Twitter', url: 'https://twitter.com' },
    { name: 'Pinterest', url: 'https://pinterest.com' },
    { name: 'Facebook', url: 'https://facebook.com' },
    { name: 'Instagram', url: 'https://instagram.com' },
  ];

  return (
    <section className="relative bg-white dark:bg-[#121212] pt-28 lg:pt-36 pb-0 overflow-hidden transition-colors duration-200">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Asymmetric Editorial Row matching ELIOS Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-10 lg:pb-14">
          {/* Left: Kicker, Dominant Headline & 24/7 Direct Line */}
          <div className="lg:col-span-7">
            <SectionKicker label="Premium Mining Solutions" tone="light" className="mb-5" />
            <h1 className="font-display font-normal text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.03] tracking-[-0.035em] text-[#111111] dark:text-white text-balance">
              Trusted Gold <br />
              Supplier
            </h1>

            {/* Partner / Hotline Proof Bar (ELIOS 450+ Partner Cluster Position) */}
            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="tel:+256772653789"
                className="group inline-flex items-center gap-4 pr-6 border-r border-black/10 dark:border-white/10"
              >
                <span className="w-10 h-10 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] flex items-center justify-center shrink-0 group-hover:bg-[#D5BE47] group-hover:text-[#111111] transition-colors">
                  <i className="ph-fill ph-phone-call text-base"></i>
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5C59] dark:text-[#A1A19B]">
                    Call Us 24/7
                  </span>
                  <span className="block font-mono text-sm font-medium tabular-nums text-[#111111] dark:text-white group-hover:text-[#BCA632] transition-colors">
                    +256 772 653 789
                  </span>
                </div>
              </a>

              <div>
                <span className="block font-display text-2xl font-medium tabular-nums text-[#111111] dark:text-white leading-none">
                  28+
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5C59] dark:text-[#A1A19B] mt-1">
                  Year&apos;s of Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right: Technical Mono Copy + Dual Architectural CTAs */}
          <div className="lg:col-span-5 lg:pl-8 flex flex-col justify-end">
            <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B] max-w-md mb-7">
              Providing value to our clients through ongoing products &amp; innovation. We source and refine the highest quality gold across Africa.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#about"
                onClick={handleScrollToAbout}
                className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] dark:hover:bg-[#E2CC58] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                Explore More
              </a>
              <a
                href="/?page=contact"
                onClick={handleGoToContact}
                className="inline-flex items-center gap-2.5 bg-[#EFEFED] dark:bg-[#1E1E1E] text-[#111111] dark:text-white hover:bg-[#E3E3E0] dark:hover:bg-[#2A2A2A] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Hero Visual Frame with Subtle Parallax */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={heroFrameRef}
          className="relative h-[420px] sm:h-[500px] lg:h-[580px] w-full overflow-hidden bg-[#141414] border-t border-x border-black/10 dark:border-white/10"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_fBVxmSbwcZrvjplWkBg0H67846rO3LifniLmxJeS-yaxKxwef9Z0WLlzEUQ-xVjrF4FbSfPHpqlFMMZD6bWY4A6w2VZ4qF-GSUJIUSf5TIRgrd9vq9fC3tvw3xVDQ7wcBvPIdDwJrB9pz8sBM33NI5WxBus_p6sFKsPhRK82E4itoRhQmgwRaCAsAzcr6yVc4of367JZrwiMYZk8AXXfqt617phrH2i_3j2gUm3P4NobfpXnIBiDqRdDAF2Zp-xWgINqec5GmN_M"
            alt="Molten Gold refining process at Pearl Gold Hub"
            style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.07)` }}
            className="w-full h-full object-cover object-center will-change-transform"
            fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/15 to-transparent" />
          <CornerMarks tone="dark" />

          {/* Bottom Architectural Strip inside Hero Visual: Preserved Social Links & Scroll Trigger */}
          <div className="absolute bottom-0 inset-x-0 px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-black/35 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/75 hover:text-[#D5BE47] transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={handleScrollToAbout}
              className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/80 hover:text-[#D5BE47] transition-colors cursor-pointer"
            >
              Scroll
              <i className="ph ph-arrow-down text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;