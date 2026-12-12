import React, { useState } from 'react';
import { Page } from '../types';
import { CornerMarks, Reveal, SectionKicker } from './ArchitecturalPrimitives';

interface FAQProps {
  onNavigate: (page: Page) => void;
}

const FAQ: React.FC<FAQProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const questions = [
    {
      index: '01',
      question: 'What Is Your Business Plan?',
      answer:
        'Pearl Gold Hub is a specialized gold trading and mining company, delivering reliable services and connecting global buyers with responsibly sourced African gold.',
    },
    {
      index: '02',
      question: 'How To Get Your Projects Success?',
      answer:
        'We ensure project success through rigorous planning, expert execution, and maintaining high standards of quality control and risk management throughout the supply chain.',
    },
    {
      index: '03',
      question: 'Meet Our Professionals?',
      answer:
        'Our team consists of industry veterans with decades of experience in geology, mining engineering, international trade finance, and logistics.',
    },
  ];

  return (
    <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white border-t border-black/[0.08] dark:border-white/[0.08] py-20 lg:py-28 transition-colors duration-200">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Framed Assay Lab Image */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[500px] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10 order-2 lg:order-1">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6WlfkCLHVqj7TAV2Mr8QrHXoZ_EQy9fhY2HtrXfpApOr8yIH_W_kdqKmJooprHqjKP0tEw_XCncUupRS7iLRd6fRzrI5mLiqvV7JsSD7UDDcci7_WqGXaYvaNdz48MBYYVG28OK4zN2KYb8R_esIXGZJQhlqQ_QyukR39nH2RdE82CCwc1QBkXbiFa019gr621Ho6Ius7LNZBGY9MAaMnGYizTJ8X-y7Lew3OiEw77p2wxgzAy50ogs5kaJGCDPA_tG3adkqfyyEA"
              alt="Lab Scale for gold weighing and testing"
              className="w-full h-full object-cover object-center"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <CornerMarks tone="dark" />
          </div>

          {/* Right Column: Editorial Numbered Accordion */}
          <div className="lg:col-span-7 flex flex-col justify-between order-1 lg:order-2">
            <div>
              <SectionKicker label="Asked Questions" tone="light" className="mb-4" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-10 text-balance">
                Building for <br /> the best.
              </h2>

              <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
                {questions.map((item, index) => {
                  const isOpen = activeIndex === index;
                  return (
                    <div key={item.index} className="py-6">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs tracking-[0.12em] text-[#8A8A85] group-hover:text-[#111111] dark:group-hover:text-[#D5BE47] tabular-nums">
                            [{item.index}]
                          </span>
                          <span className="font-display text-lg sm:text-xl font-normal text-[#111111] dark:text-white group-hover:text-[#BCA632] transition-colors">
                            {item.question}
                          </span>
                        </div>
                        <span className="w-8 h-8 shrink-0 bg-[#F4F4F2] dark:bg-[#1E1E1E] flex items-center justify-center text-[#111111] dark:text-white group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-[#D5BE47] dark:group-hover:text-[#111111] transition-colors">
                          <i className={`ph ${isOpen ? 'ph-minus' : 'ph-plus'} text-sm`}></i>
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pl-11 pr-6 pt-4">
                          <p className="font-mono text-xs leading-[1.85] tracking-[0.03em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-10">
              <a
                href="/?page=services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                View All Services
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FAQ;