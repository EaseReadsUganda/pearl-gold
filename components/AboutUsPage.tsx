import React, { useState } from 'react';
import { CornerMarks, SectionKicker } from './ArchitecturalPrimitives';

const AboutUsPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const timeline = [
    {
      year: '2018',
      title: 'The Inception',
      desc: 'Founded in Kampala with a mission to organize the fragmented artisanal mining sector and provide fair market access.',
    },
    {
      year: '2020',
      title: 'Strategic Alliances',
      desc: 'Formed key alliances with ISO-certified refineries in the region to ensure 99.99% purity standards.',
    },
    {
      year: '2022',
      title: 'Global Expansion',
      desc: 'Opened our international trading desk in DMCC, facilitating direct access to Asian and European markets.',
    },
    {
      year: '2024',
      title: 'Digital Tracking',
      desc: 'Launched our proprietary tracking system, offering clients transparency on the provenance of gold.',
    },
  ];

  const expertise = [
    {
      index: '01',
      icon: 'ph-shield-check',
      title: 'Guaranteed Security',
      desc: 'State-of-the-art security measures for storage and transport of all assets.',
    },
    {
      index: '02',
      icon: 'ph-globe',
      title: 'Global Logistics',
      desc: 'Seamless export documentation and international delivery partnerships.',
    },
    {
      index: '03',
      icon: 'ph-handshake',
      title: 'Transparent Pricing',
      desc: 'Real-time market rates with no hidden fees or ambiguous charges.',
    },
  ];

  const faqs = [
    {
      q: 'How does Pearl Gold Hub ensure ethical sourcing?',
      a: 'We maintain a strict chain of custody from mine to market. Our compliance team conducts rigorous due diligence on all artisanal and small-scale mining partners to ensure no child labor, conflict financing, or environmental negligence is involved. Every shipment is accompanied by full provenance documentation.',
    },
    {
      q: 'What is the minimum quantity for gold purchase?',
      a: 'We primarily serve institutional investors, jewelers, and refineries. Our standard minimum order quantity (MOQ) for international export starts at 1 kilogram. However, we can discuss tailored solutions for long-term partners and specific investment requirements.',
    },
    {
      q: 'Do you handle logistics and customs clearance?',
      a: 'Absolutely. We offer a full-service logistics solution. Our team manages export documentation, taxes, insurance (CIT), and secure air freight via reputable carriers like Brinks or G4S to your designated destination or refinery.',
    },
    {
      q: 'Can verified investors visit the mining sites?',
      a: 'Yes, we believe in transparency. We welcome serious investors to visit our operational hubs and partner mines in East Africa. These visits must be scheduled in advance and are subject to security clearance protocols to ensure the safety of all parties.',
    },
    {
      q: 'What are your payment terms?',
      a: 'To comply with international Anti-Money Laundering (AML) laws, we only accept payments via bank wire transfers (SWIFT). We do not accept cash. Letters of Credit (LC) and SBLC may be considered for large-scale, recurring contracts.',
    },
  ];

  return (
    <>
      {/* Editorial Light Header + Framed Visual Banner */}
      <header className="bg-white dark:bg-[#121212] pt-28 lg:pt-36 pb-0 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 lg:pb-14">
            <div className="lg:col-span-7">
              <SectionKicker label="Our Story & Values" tone="light" className="mb-5" />
              <h1 className="font-display font-normal text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.035em] text-[#111111] dark:text-white text-balance">
                About Pearl Gold Hub
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                We are dedicated to revolutionizing the gold industry through transparency, ethical sourcing, and operational excellence across Africa and the globe.
              </p>
            </div>
          </div>

          <div className="relative h-[340px] sm:h-[420px] lg:h-[480px] w-full overflow-hidden bg-[#141414] border-t border-x border-black/10 dark:border-white/10">
            <img
              alt="Molten gold processing at Pearl Gold Hub refinery"
              className="w-full h-full object-cover object-center"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0Fy4gJXrNbhJt2skWGbafW_KGP3IIOcIHWsQ6cht-uw-mtCun2RFMZ7f9xt9rR22JWV-YlX5zOtedSZPJMVVIf8IX-8TWCAnZ1eQp3ZWlc7hrw3xwPO50H0rJhXUo-ATSlfvKhVdiBSvofETuPiqFOoqkK-jyvOugbg8e-qmHdDFILcGmQX6-Iqb6G9hDM-1FC_63JZbmujy0DMydL7sgh4Hrhdlg9uiFxdqzKJ4IrhCrOm_xc0fgO66xcmbvMmxuC8QQFlXcrEGg"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-transparent to-transparent" />
            <CornerMarks tone="dark" />
          </div>
        </div>
      </header>

      {/* Dark Obsidian About Limited + Who We Are Band */}
      <section id="about" className="bg-[#0D0D0D] text-white py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative overflow-hidden border border-white/10 bg-[#161616] aspect-[4/5]">
                <img
                  alt="Gold mining professional inspecting site"
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyNTGtY4jb-Rh9zXVfnWZa1Mgn9sa9chOLde8r3p6LNtpSUGcwIUIqtFSzg35aXaRjsI8zJpZ_Cn_EyIdTvd7y04yyim0wkSC0iQ-kuaZsXFwptYM1Uwu9KNwFTsP6tAb0UFCZXk2M8eTRLTkXtinTc0GBXdrSGdKsXQu8W_Fo4FJjnqFP2nnzTRLrOPOJEpTS5gxDkgdJAEarar1-JrOwS-N4fgDTCrU1U9IdXO0C-u7CF3Zv8YQpr-c4MNGl2acX_DfdyIBLD04x"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <CornerMarks tone="dark" />

                <div className="absolute bottom-5 left-5 right-5 bg-black/65 backdrop-blur-md border border-white/15 p-5">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-display text-3xl font-normal text-[#D5BE47] tabular-nums">#1</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      Gold Trading Hub
                    </span>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.04em] leading-relaxed text-white/70">
                    Recognized for excellence in supply chain management and ethical sourcing.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-12">
              <div>
                <SectionKicker label="About Pearl Gold Hub Limited" tone="dark" className="mb-4" />
                <h2 className="font-display font-normal text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.12] tracking-[-0.028em] text-white mb-6 text-balance">
                  Setting the standard for excellence in the African gold sector.
                </h2>
                <p className="font-body text-base leading-[1.8] text-white/75">
                  Pearl Gold Hub Limited stands at the forefront of the gold industry, dedicated to redefining the standards of trading and mining. As a fully licensed and compliant entity, we operate with a mandate to streamline the gold supply chain, ensuring that every ounce of gold we handle is sourced with integrity and delivered with efficiency. Our operations are rooted in a deep understanding of the geological and economic landscapes of East Africa, allowing us to navigate complex markets with precision.
                </p>
              </div>

              <div className="pt-10 border-t border-white/10">
                <h3 className="font-display font-normal text-2xl sm:text-3xl tracking-[-0.02em] text-white mb-4">
                  Who We Are
                </h3>
                <p className="font-body text-base leading-[1.8] text-white/75">
                  We are more than just traders; we are strategic partners in wealth creation. Our team comprises industry veterans, geologists, and logistics experts who share a common goal: to empower mining communities while providing international investors with secure, high-value assets. By combining traditional mining wisdom with modern technology, we have established a robust ecosystem that supports sustainable growth and ethical practices across the board.
                </p>
              </div>

              {/* 3 Architectural Metric Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-[#161616] border border-white/10 p-6">
                  <div className="font-display text-4xl font-normal text-white tabular-nums mb-1.5">
                    25<span className="text-[#D5BE47]">+</span>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                    Global Partners
                  </div>
                </div>
                <div className="bg-[#D5BE47] text-[#111111] p-6">
                  <div className="font-display text-4xl font-normal tabular-nums mb-1.5">
                    100%
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]/80 font-medium">
                    Ethically Sourced
                  </div>
                </div>
                <div className="bg-[#161616] border border-white/10 p-6">
                  <div className="font-display text-4xl font-normal text-white tabular-nums mb-1.5">
                    24/7
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                    Client Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Strategic Direction Band */}
      <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white py-20 lg:py-28 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14">
            <SectionKicker label="Our Core Principles" tone="light" className="mb-4" />
            <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white">
              Our Strategic Direction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="relative bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-10">
              <CornerMarks tone="light" offset="tight" />
              <span className="block font-mono text-xs text-[#8A8A85] mb-5">[01]</span>
              <h3 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
                Our Purpose
              </h3>
              <p className="font-body text-sm sm:text-[15px] leading-[1.8] text-[#5C5C59] dark:text-[#A1A19B]">
                Our purpose is to create a transparent and equitable gold market. We strive to eliminate the opaque practices that have historically plagued the industry, replacing them with verifiable processes and fair trade principles. We believe that gold should be a catalyst for development, not conflict, and every transaction we facilitate is a step towards a more responsible global market.
              </p>
            </div>

            <div className="relative bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-10">
              <CornerMarks tone="light" offset="tight" />
              <span className="block font-mono text-xs text-[#8A8A85] mb-5">[02]</span>
              <h3 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
                Our Long-Term Vision
              </h3>
              <p className="font-body text-sm sm:text-[15px] leading-[1.8] text-[#5C5C59] dark:text-[#A1A19B]">
                We envision a future where African gold is synonymous with world-class quality and ethical provenance. Our long-term vision involves expanding our footprint to include refining capabilities and downstream jewelry manufacturing, creating a vertically integrated powerhouse that retains value within the continent while serving the global elite.
              </p>
            </div>
          </div>

          <div className="relative bg-[#0D0D0D] text-white border border-white/10 p-8 sm:p-12">
            <CornerMarks tone="dark" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#D5BE47] mb-3">
                  [03] · Shared Value
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.025em] leading-tight">
                  Commitment to <br /> Partnerships
                </h3>
              </div>
              <div className="lg:col-span-8">
                <p className="font-body text-base leading-[1.8] text-white/75">
                  Partnership is the cornerstone of our success. We view every stakeholder—from the artisanal miner in the field to the institutional buyer in Dubai—as a vital member of our community. We are committed to fostering long-term relationships built on mutual respect, shared value, and unwavering reliability. Our collaborative approach ensures that we grow together, navigating market fluctuations with the strength of unity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Timeline Band ("A Golden Journey") */}
      <section id="timeline" className="bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-6">
              <SectionKicker label="Our History" tone="dark" className="mb-4" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-white">
                A Golden Journey
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65 max-w-lg">
                From a local initiative to a global trading powerhouse, our path has been paved with integrity and innovation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {timeline.map((item, idx) => (
              <div
                key={item.year}
                className="relative bg-[#161616] border border-white/[0.08] p-7 flex flex-col justify-between min-h-[250px] hover:border-[#D5BE47]/50 transition-colors"
              >
                <CornerMarks tone="dark" offset="tight" />
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display text-3xl font-normal text-[#D5BE47] tabular-nums">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] text-white/40 tabular-nums">
                    [0{idx + 1}]
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-normal text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[11px] leading-[1.75] tracking-[0.03em] uppercase text-white/65">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Light Expertise Split Band */}
      <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white py-20 lg:py-28 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="mb-10">
                <SectionKicker label="Our Expertise" tone="light" className="mb-4" />
                <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-5 text-balance">
                  We define the standard <br /> for Gold Trading.
                </h2>
                <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B] max-w-lg">
                  At Pearl Gold Hub, we don&apos;t just trade gold; we curate trust. Our rigorous verification processes and deep market knowledge ensure that our clients receive only the best.
                </p>
              </div>

              <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
                {expertise.map((item) => (
                  <div key={item.index} className="py-6 grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-2 font-mono text-xs text-[#8A8A85] pt-1 tabular-nums">
                      [{item.index}]
                    </div>
                    <div className="col-span-10">
                      <h4 className="font-display text-lg font-medium text-[#111111] dark:text-white mb-1.5">
                        {item.title}
                      </h4>
                      <p className="font-mono text-[11px] leading-[1.7] tracking-[0.03em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[420px] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10">
              <img
                alt="Worker holding raw gold sample"
                className="w-full h-full object-cover object-center"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG6ZyGQ3sG-tzO40GKjycOxL3ZoybG_9KGaYLRHxj2WBwQU8KcrVozZwUcjBh501dDm5IF4VOK_hkGSlSgAoEMvVd_0icnvKLA4_jw2GcufI2T3UF7VyKo3s2VfiBW204xyuL8EevgqTW94hbATlfPBvw35WJtZ_IO9TqsyXhScp6mt_SIiDHXhmpg9f3OF8da9rOLs801u79M6VyvfPIrM-bT-QGkfVSLLATLSplSx-gcD7s4UAZn0g-RxjBgIFZIz3vYTHVPyzHg"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <CornerMarks tone="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* Dark FAQ Band */}
      <section className="bg-[#0D0D0D] text-white py-20 lg:py-28 border-t border-white/[0.08]">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14">
            <SectionKicker label="Common Questions" tone="dark" className="mb-4" />
            <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65">
              Everything you need to know about our operations, compliance, and trading procedures.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#D5BE47] tabular-nums">
                        [0{idx + 1}]
                      </span>
                      <span className="font-display text-lg sm:text-xl font-normal text-white group-hover:text-[#D5BE47] transition-colors">
                        {faq.q}
                      </span>
                    </div>
                    <span className="w-8 h-8 shrink-0 bg-[#181818] border border-white/10 flex items-center justify-center text-white group-hover:bg-[#D5BE47] group-hover:text-[#111111] transition-colors">
                      <i className={`ph ${isOpen ? 'ph-minus' : 'ph-plus'} text-sm`}></i>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pl-11 pr-6 pt-4">
                      <p className="font-body text-sm sm:text-[15px] leading-[1.8] text-white/70">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUsPage;