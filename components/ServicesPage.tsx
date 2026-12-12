import React from 'react';
import { Page } from '../types';
import { CornerMarks, SectionKicker } from './ArchitecturalPrimitives';

interface ServicesPageProps {
  onNavigate: (page: Page) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const overviewCards = [
    {
      index: '01',
      icon: 'ph-handshake',
      title: 'Gold Trading',
      desc: 'Facilitating secure, high-value transactions between artisanal sellers and international buyers with complete market transparency.',
    },
    {
      index: '02',
      icon: 'ph-pickaxe',
      title: 'Mining Partnerships',
      desc: 'Empowering local mining communities with equipment, safety protocols, and fair trade practices to ensure sustainable output.',
    },
    {
      index: '03',
      icon: 'ph-shield-check',
      title: 'Consultancy & Audit',
      desc: 'Providing expert insights, supply chain auditing, and compliance verification for investors entering the precious metals market.',
    },
  ];

  const processSteps = [
    {
      step: 'Step 01',
      index: '01',
      title: 'Responsible & Ethical Sourcing',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAXZ_Kx7CJxrSz8mS5wcew_8ZNZ-ecwQ0lvWDR7vpuElGTV8L3crzvamTFj6XqTOXe_BHxBJvQb9Atet1pjkNAP4npaaELg-iEGii63IGYahN5h8UfkKM8nWI3p215cmgt_NUIlwivepJg3LSCNMfW2AY87EEqKFLNN8wyhrW8grGUIjTGvbk9uqdMGxZ7ZmaXnNKKyWu6hSxSorIWQX-h9j40KFC9jGcpdWeU_1OZdG37bkrD11_cuAbjCRQgeZD03aqAJxj2CHlO0',
      alt: 'Gold Sourcing',
      icon: 'ph-globe-hemisphere-east',
      description:
        'Our foundation is built on ethical sourcing practices that prioritize human rights and environmental stewardship. We partner directly with artisanal and small-scale mining cooperatives across Africa to ensure that every ounce of gold we trade is conflict-free and responsibly extracted.',
      bullets: [
        'Direct partnerships with local mines to ensure fair trade wages.',
        'Strict adherence to environmental safety and rehabilitation standards.',
        'Full supply chain traceability from the mine to the refining facility.',
      ],
    },
    {
      step: 'Step 02',
      index: '02',
      title: 'Quality Assurance & Transparency',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6WlfkCLHVqj7TAV2Mr8QrHXoZ_EQy9fhY2HtrXfpApOr8yIH_W_kdqKmJooprHqjKP0tEw_XCncUupRS7iLRd6fRzrI5mLiqvV7JsSD7UDDcci7_WqGXaYvaNdz48MBYYVG28OK4zN2KYb8R_esIXGZJQhlqQ_QyukR39nH2RdE82CCwc1QBkXbiFa019gr621Ho6Ius7LNZBGY9MAaMnGYizTJ8X-y7Lew3OiEw77p2wxgzAy50ogs5kaJGCDPA_tG3adkqfyyEA',
      alt: 'Testing & Verification',
      icon: 'ph-flask',
      description:
        'Trust is verified, not assumed. We maintain the highest standards of quality assurance using state-of-the-art assaying technology to guarantee the purity and weight of our gold. Transparency is key to our process, providing clients with verifiable data at every stage.',
      bullets: [
        'Advanced XRF and fire assay testing methods for precise purity analysis.',
        'Certification by independent, internationally recognized laboratories.',
        'Complete transparency in reporting purity levels (up to 99.99%).',
      ],
    },
    {
      step: 'Step 03',
      index: '03',
      title: 'Trading & Documentation',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/bg2.jpg?resize=1536%2C778&ssl=1',
      alt: 'Trading & Documentation',
      icon: 'ph-files',
      description:
        'Navigating international gold trade requires expertise. We handle the complex landscape of export permits, customs clearance, and compliance. We pride ourselves on providing accurate documentation for every shipment, ensuring a seamless transaction process for buyers and sellers without administrative delays.',
      bullets: [
        'Full compliance with international trade laws and OECD guidelines.',
        'Comprehensive and accurate documentation packages for swift customs clearance.',
        'Secure financial transaction frameworks.',
      ],
    },
    {
      step: 'Step 04',
      index: '04',
      title: 'Global Logistics & Delivery',
      image:
        'https://i0.wp.com/panafricagoldhub.com/wp-content/uploads/2025/09/imgi_6_goooo-m5KL1R1L7BSQGEo1-1.jpg?w=750&ssl=1',
      alt: 'Secure Delivery',
      icon: 'ph-airplane-takeoff',
      description:
        'Your assets are precious, and their safety is our priority. We offer reliable and efficient global shipping services, utilizing top-tier secure logistics partners to deliver your gold to any major destination worldwide. Every shipment is fully insured and tracked in real-time.',
      bullets: [
        'Partnerships with Brinks, Malca-Amit, and other secure carriers.',
        'Reliable and efficient global shipping services with CIF options available.',
        'Real-time tracking and dedicated support until handover.',
      ],
    },
  ];

  const markets = [
    { icon: 'ph-buildings', region: 'Dubai, UAE', role: 'Major Trading Hub' },
    { icon: 'ph-bank', region: 'Europe', role: 'Refining & Sales' },
    { icon: 'ph-trend-up', region: 'Asia', role: 'Growing Market' },
    { icon: 'ph-map-pin', region: 'North America', role: 'Strategic Partners' },
  ];

  const philosophy = [
    {
      index: '01',
      title: 'Integrity First',
      desc: 'We believe in honest dealings, transparent pricing, and upholding our promises to both miners and buyers.',
    },
    {
      index: '02',
      title: 'Excellence in Compliance',
      desc: 'Navigating the complexities of the gold trade with rigorous adherence to international laws and ethical standards.',
    },
    {
      index: '03',
      title: 'Shared Prosperity',
      desc: 'Creating value that benefits the entire supply chain, from the local communities to global investors.',
    },
  ];

  return (
    <>
      {/* Light Editorial Hero */}
      <header className="bg-white dark:bg-[#121212] pt-28 lg:pt-36 pb-0 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 lg:pb-14">
            <div className="lg:col-span-7">
              <SectionKicker label="Our Expertise" tone="light" className="mb-5" />
              <h1 className="font-display font-normal text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.035em] text-[#111111] dark:text-white text-balance">
                Premium Gold <br /> Trading Services
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                Discover our comprehensive end-to-end solutions. From ethical sourcing to secure global delivery, Pearl Gold Hub ensures transparency and excellence at every step.
              </p>
            </div>
          </div>

          <div className="relative h-[340px] sm:h-[420px] lg:h-[480px] w-full overflow-hidden bg-[#141414] border-t border-x border-black/10 dark:border-white/10">
            <img
              alt="Molten gold being poured into ingots at refinery"
              className="w-full h-full object-cover object-center"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU7ondVvKrFGO6WYQaheewY_MwQiy-JRHbBJkFfea---FaJJehlQz3WF5ktj7GsjzidELvu_B5pUCMg2sLyFTIVb8KiuniRWyvVZQ32902LmKLBxu5KPnfqp1uCttmchSfJi46MMNiL-_Fudw_PaZADR_LB98bbTgQ7qxDU0qwoo-sBoPgfGq7k3MKFbimFSi7aL5X2j2qqM8IAZeXRqILaAA1NoHtBHcx-1iXrK62nATMcenm25zVWZw3o3H-az7wL5hyQx_Q1MyB"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
            <CornerMarks tone="dark" />
          </div>
        </div>
      </header>

      {/* Dark Overview Grid ("What We Do") */}
      <section className="bg-[#0D0D0D] text-white py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-6">
              <SectionKicker label="Overview" tone="dark" className="mb-4" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-white">
                What We Do
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65 max-w-lg">
                Pearl Gold Hub is a premier gold trading company connecting African mines to the global market through integrity, transparency, and world-class logistics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {overviewCards.map((card) => (
              <div
                key={card.index}
                className="relative bg-[#161616] border border-white/[0.08] p-8 flex flex-col justify-between min-h-[260px] hover:border-[#D5BE47]/50 transition-colors"
              >
                <CornerMarks tone="dark" offset="tight" />
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-white/55 tabular-nums">[{card.index}]</span>
                  <i className={`ph-fill ${card.icon} text-2xl text-[#D5BE47]`}></i>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-normal text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="font-mono text-[11px] leading-[1.75] tracking-[0.03em] uppercase text-white/65">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Light End-to-End 4-Step Breakdown */}
      <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white py-20 lg:py-28 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
          {processSteps.map((item, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <div
                key={item.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-20 lg:pb-24 border-b border-black/[0.08] dark:border-white/[0.08] last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 relative min-h-[360px] lg:min-h-[460px] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    alt={item.alt}
                    className="w-full h-full object-cover object-center"
                    src={item.image}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <CornerMarks tone="dark" />
                  <div className="absolute top-4 left-4 bg-[#0D0D0D]/80 backdrop-blur-sm border border-white/15 px-3 py-1.5 inline-flex items-center gap-2">
                    <i className={`ph-fill ${item.icon} text-sm text-[#D5BE47]`}></i>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      {item.step}
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <SectionKicker label={item.step} tone="light" className="mb-4" />
                  <h2 className="font-display font-normal text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.028em] text-[#111111] dark:text-white mb-5 text-balance">
                    {item.title}
                  </h2>
                  <p className="font-body text-base leading-[1.8] text-[#5C5C59] dark:text-[#A1A19B] mb-8">
                    {item.description}
                  </p>
                  <ul className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="py-3.5 flex items-start gap-3.5">
                        <span className="font-mono text-[10px] text-[#BCA632] pt-1 tabular-nums">
                          0{bIdx + 1}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.03em] leading-[1.65] text-[#111111] dark:text-white/85">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dark Global Market Reach & Trade Philosophy Band */}
      <section className="bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="mb-10">
                <SectionKicker label="Global Presence" tone="dark" className="mb-4" />
                <h3 className="font-display font-normal text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em] text-white mb-5">
                  Our Market Reach
                </h3>
                <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-white/65 max-w-lg">
                  Pearl Gold Hub has established a robust network connecting African mining regions with the world&apos;s leading gold hubs. Our logistics and trade capabilities allow us to seamlessly serve clients across key international markets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {markets.map((m) => (
                  <div
                    key={m.region}
                    className="bg-[#161616] border border-white/[0.08] p-5 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-[#1F1F1F] border border-white/10 flex items-center justify-center shrink-0">
                      <i className={`ph-fill ${m.icon} text-lg text-[#D5BE47]`}></i>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-medium text-white">{m.region}</h4>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                        {m.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative bg-[#161616] border border-white/[0.08] p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <CornerMarks tone="dark" />
              <div className="mb-8">
                <SectionKicker label="Our Values" tone="dark" className="mb-4" />
                <h3 className="font-display font-normal text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.028em] text-white">
                  Our Trade Philosophy
                </h3>
              </div>

              <div className="divide-y divide-white/10 border-t border-white/10">
                {philosophy.map((item) => (
                  <div key={item.index} className="py-5 grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-2 font-mono text-xs text-[#D5BE47] pt-0.5 tabular-nums">
                      [{item.index}]
                    </div>
                    <div className="col-span-10">
                      <h4 className="font-display text-lg font-normal text-white mb-1.5">
                        {item.title}
                      </h4>
                      <p className="font-mono text-[11px] leading-[1.7] tracking-[0.03em] uppercase text-white/60">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Conversion CTA Strip */}
      <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white py-20 lg:py-24 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <CornerMarks tone="light" />
            <div className="max-w-xl">
              <SectionKicker label="Start Trading" tone="light" className="mb-3" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-4">
                Ready to start trading?
              </h2>
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                Contact Pearl Gold Hub today to discuss your requirements. Our team of experts is ready to provide you with a customized quote and guide you through our process.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/?page=contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                Get a Quote
              </a>
              <a
                href="/?page=contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2.5 bg-white dark:bg-[#242424] text-[#111111] dark:text-white border border-black/15 dark:border-white/15 hover:border-[#111111] dark:hover:border-[#D5BE47] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;