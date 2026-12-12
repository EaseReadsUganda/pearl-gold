import React from 'react';
import { Page } from '../types';
import { CornerMarks, Reveal, SectionKicker } from './ArchitecturalPrimitives';
import goldBarsTopdown from '../src/assets/images/gold_bars_topdown_1796999887394.jpg';

interface SustainabilityProps {
  onNavigate?: (page: Page) => void;
}

const Sustainability: React.FC<SustainabilityProps> = ({ onNavigate }) => {
  const pillars = [
    {
      index: '01',
      title: 'Environmental Care',
      description:
        'Minimizing our ecological footprint through land rehabilitation, water conservation, and renewable energy adoption in our mining operations.',
    },
    {
      index: '02',
      title: 'Community Development',
      description:
        'Empowering local communities by investing in education, healthcare infrastructure, and creating sustainable livelihood opportunities.',
    },
    {
      index: '03',
      title: 'Ethical Governance',
      description:
        'Adhering to strict international standards for transparency and conflict-free sourcing, ensuring trust in every ounce of gold we trade.',
    },
  ];

  const handleNav = (e: React.MouseEvent, page: Page) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white transition-colors duration-200 overflow-x-clip">
      {/* PART 1: ELIOS 3-Column Stepped Architectural Stat Mosaic with Top-Down Cutout Visual */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-stretch">
          {/* Left Column: Intro, Dual Buttons & Supported Pillars */}
          <Reveal className="lg:col-span-4 flex flex-col justify-between gap-12">
            <div>
              <SectionKicker label="Sustainability & CSR" tone="light" className="mb-4" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-6 text-balance">
                Commitment to Responsible Mining
              </h2>
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B] mb-8">
                We believe that gold mining can be a catalyst for positive change. Pearl Gold Hub prioritizes environmental stewardship, social responsibility, and ethical governance.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/?page=contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                  Get In Touch
                </a>
                <a
                  href="/?page=about"
                  onClick={(e) => handleNav(e, 'about')}
                  className="inline-flex items-center gap-2.5 bg-[#EFEFED] dark:bg-[#1E1E1E] text-[#111111] dark:text-white hover:bg-[#E2E2DF] dark:hover:bg-[#2A2A2A] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  About Us
                </a>
              </div>
            </div>

            {/* Bottom 2x2 Supported Highlights Grid */}
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5C59] dark:text-[#A1A19B] mb-3">
                Core Standards
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { icon: 'ph-leaf', label: 'Eco Rehab' },
                  { icon: 'ph-hand-heart', label: 'Community' },
                  { icon: 'ph-scales', label: 'Conflict-Free' },
                  { icon: 'ph-shield-check', label: 'OECD Aligned' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.05] dark:border-white/[0.06] px-4 py-4 flex items-center gap-2.5"
                  >
                    <i className={`ph-fill ${item.icon} text-base text-[#111111] dark:text-[#D5BE47]`}></i>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#111111] dark:text-white">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Center Column: Top-Down Vertical Studio Cutout on Seamless Pure White (ELIOS Ship Centerpiece) */}
          <Reveal
            delayMs={80}
            className="lg:col-span-4 relative flex items-center justify-center min-h-[440px] lg:min-h-[580px] bg-white dark:bg-white overflow-hidden dark:border dark:border-white/10"
          >
            <img
              src={goldBarsTopdown}
              alt="Top-down view of 999.9 fine gold bullion bars and armored transit modules"
              className="w-full h-full max-h-[600px] object-contain object-center py-2 select-none transition-transform duration-500 hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </Reveal>

          {/* Right Column: Stepped 3-Block Architectural Metric Mosaic (Light / Overlapping Black / Gold) */}
          <Reveal
            delayMs={140}
            className="lg:col-span-4 flex flex-col justify-between gap-4 lg:gap-0 relative"
          >
            {/* Block 1: Light Surface Top-Right */}
            <div className="bg-[#F4F4F2] dark:bg-[#1B1B1B] border border-black/[0.05] dark:border-white/[0.08] p-8 lg:p-10 lg:ml-10 min-h-[185px] flex flex-col justify-center">
              <div className="font-display font-normal text-5xl sm:text-6xl tabular-nums tracking-[-0.03em] text-[#111111] dark:text-white leading-none mb-3">
                25<span className="text-3xl align-top ml-0.5">+</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5C59] dark:text-[#A1A19B]">
                Global Partners
              </div>
            </div>

            {/* Block 2: Deep Obsidian Middle-Left Overlapping Center Column */}
            <div className="bg-[#0D0D0D] text-white border border-white/10 p-8 lg:p-10 lg:-ml-20 lg:mr-14 lg:-my-4 relative z-10 min-h-[190px] flex flex-col justify-center">
              <div className="font-display font-normal text-5xl sm:text-6xl tabular-nums tracking-[-0.03em] text-white leading-none mb-3">
                28<span className="text-3xl align-top ml-0.5 text-[#D5BE47]">+</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                Year&apos;s of Experience
              </div>
            </div>

            {/* Block 3: Signature Gold Accent Bottom-Right */}
            <div className="bg-[#D5BE47] text-[#111111] p-8 lg:p-10 lg:ml-10 min-h-[185px] flex flex-col justify-center">
              <div className="font-display font-normal text-5xl sm:text-6xl tabular-nums tracking-[-0.03em] text-[#111111] leading-none mb-3">
                100<span className="text-3xl align-top ml-0.5">%</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]/80 font-medium">
                Ethically Sourced
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* PART 2: ELIOS "WHY ELIOS" Numbered 3-Pillar Section + Framed Photo with Dual Glass Stat Tiles */}
      <div className="border-t border-black/[0.08] dark:border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: Numbered 01 / 02 / 03 Sustainability Pillars */}
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div className="mb-12">
                <SectionKicker label="Why Pearl Gold Hub" tone="light" className="mb-4" />
                <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-5 text-balance">
                  Built on ethics. <br /> Driven by transparency.
                </h2>
                <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B] max-w-lg">
                  Pearl Gold Hub prioritizes environmental stewardship, social responsibility, and ethical governance across every stage of African gold sourcing.
                </p>
              </div>

              <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-t border-black/[0.08] dark:border-white/[0.08]">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-6 grid grid-cols-12 gap-4 items-start group"
                  >
                    <div className="col-span-2 font-mono text-xs tracking-[0.12em] text-[#8A8A85] group-hover:text-[#111111] dark:group-hover:text-[#D5BE47] transition-colors pt-1 tabular-nums">
                      [{pillar.index}]
                    </div>
                    <div className="col-span-10">
                      <h3 className="font-display text-lg sm:text-xl font-normal text-[#111111] dark:text-white mb-2">
                        {pillar.title}
                      </h3>
                      <p className="font-mono text-[11px] leading-[1.75] tracking-[0.03em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right Column: Tall Framed Photo + Dual Frosted Stat Tiles */}
            <Reveal
              delayMs={100}
              className="lg:col-span-6 relative min-h-[440px] lg:min-h-[560px] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXZ_Kx7CJxrSz8mS5wcew_8ZNZ-ecwQ0lvWDR7vpuElGTV8L3crzvamTFj6XqTOXe_BHxBJvQb9Atet1pjkNAP4npaaELg-iEGii63IGYahN5h8UfkKM8nWI3p215cmgt_NUIlwivepJg3LSCNMfW2AY87EEqKFLNN8wyhrW8grGUIjTGvbk9uqdMGxZ7ZmaXnNKKyWu6hSxSorIWQX-h9j40KFC9jGcpdWeU_1OZdG37bkrD11_cuAbjCRQgeZD03aqAJxj2CHlO0"
                alt="Responsible gold sourcing operations"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <CornerMarks tone="dark" />

              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3">
                <div className="relative bg-black/50 backdrop-blur-md border border-white/15 p-5 sm:p-6">
                  <CornerMarks tone="dark" offset="tight" />
                  <div className="font-display font-normal text-3xl sm:text-4xl tabular-nums text-white leading-none mb-2">
                    100<span className="text-xl text-[#D5BE47] ml-0.5">%</span>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                    Ethically Sourced
                  </div>
                </div>
                <div className="relative bg-black/50 backdrop-blur-md border border-white/15 p-5 sm:p-6">
                  <CornerMarks tone="dark" offset="tight" />
                  <div className="font-display font-normal text-3xl sm:text-4xl tabular-nums text-white leading-none mb-2">
                    24/7
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                    Client Support
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
