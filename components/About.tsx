import React from 'react';
import { Page } from '../types';
import { CornerMarks, Reveal, SectionKicker } from './ArchitecturalPrimitives';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const highlights = [
    { index: '01', label: 'Experienced Workers' },
    { index: '02', label: 'Take Care Clients Satisfaction' },
    { index: '03', label: 'Globally Stable Partner' },
  ];

  return (
    <section id="about" className="bg-[#0D0D0D] text-white py-20 lg:py-32 relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Kicker top + Architectural Thumbnail Frame bottom (exact ELIOS About layout) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <SectionKicker label="About Pearl Gold Hub" tone="dark" />
            </div>

            <div className="max-w-sm">
              <div className="relative overflow-hidden border border-white/10 bg-[#161616] aspect-[4/3]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0Fy4gJXrNbhJt2skWGbafW_KGP3IIOcIHWsQ6cht-uw-mtCun2RFMZ7f9xt9rR22JWV-YlX5zOtedSZPJMVVIf8IX-8TWCAnZ1eQp3ZWlc7hrw3xwPO50H0rJhXUo-ATSlfvKhVdiBSvofETuPiqFOoqkK-jyvOugbg8e-qmHdDFILcGmQX6-Iqb6G9hDM-1FC_63JZbmujy0DMydL7sgh4Hrhdlg9uiFxdqzKJ4IrhCrOm_xc0fgO66xcmbvMmxuC8QQFlXcrEGg"
                  alt="Experienced gold mine worker at Pearl Gold Hub extraction site"
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <CornerMarks tone="dark" offset="tight" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-medium tabular-nums text-[#D5BE47]">
                    28+
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                    Year&apos;s of experience
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Large Editorial Statement + Mono Description + Pillars + Gold CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-normal text-[clamp(1.85rem,3.3vw,3rem)] leading-[1.14] tracking-[-0.028em] text-white mb-8 text-balance">
                Leaders in gold trading services. Welcome to Pearl Gold Hub, a premier gold trading platform with a strong legacy of trust and excellence.
              </h2>

              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-white/65 max-w-2xl mb-10">
                Pearl Gold Hub is a specialized gold trading company, connecting international buyers with responsibly sourced gold across Africa. Our commitment to transparency, reliability, and professionalism has positioned us as a trusted leader in the industry.
              </p>

              {/* Preserved 3 Pillars in Architectural Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 border-y border-white/10 mb-10">
                {highlights.map((item) => (
                  <div key={item.index} className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#D5BE47] tabular-nums">
                      [{item.index}]
                    </span>
                    <span className="font-display text-sm font-medium text-white/95">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <a
                href="/?page=about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
                More About Us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;