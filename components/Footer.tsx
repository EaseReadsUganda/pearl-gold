import React from 'react';
import { Page } from '../types';
import { BrandMark, SectionKicker } from './ArchitecturalPrimitives';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (e: React.MouseEvent, page: Page, id?: string) => {
    e.preventDefault();
    onNavigate(page);
    if (page === 'home' && id) {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getHref = (page: Page) => (page === 'home' ? '/' : `/?page=${page}`);

  return (
    <footer id="contact" className="bg-[#0D0D0D] text-white pt-16 lg:pt-20 pb-8 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Corner Registration Ticks */}
        <div className="flex items-center justify-between mb-12" aria-hidden="true">
          <span className="w-1 h-1 bg-white/40" />
          <span className="w-1 h-1 bg-white/40" />
        </div>

        {/* Upper Architectural Split: Headline + CTA Left | Company Nav Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-6">
            <SectionKicker label="Pearl Gold Hub" tone="dark" className="mb-4" />
            <h2 className="font-display font-normal text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.1] tracking-[-0.03em] text-white mb-7 text-balance">
              Partner with trust. <br /> Trade with confidence.
            </h2>
            <a
              href={getHref('contact')}
              onClick={(e) => handleNavClick(e, 'contact')}
              className="inline-flex items-center gap-2.5 bg-[#191919] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/15 hover:border-[#D5BE47] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
              Contact Our Team
            </a>
          </div>

          <div className="lg:col-span-6 lg:pl-12 flex flex-col justify-between gap-10">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-4">
                Company
              </span>
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-3">
                {[
                  { page: 'home' as Page, label: 'Home' },
                  { page: 'about' as Page, label: 'About Us' },
                  { page: 'services' as Page, label: 'Services' },
                  { page: 'projects' as Page, label: 'Projects' },
                  { page: 'contact' as Page, label: 'Contact' },
                ].map((item) => (
                  <a
                    key={item.page}
                    href={getHref(item.page)}
                    onClick={(e) => handleNavClick(e, item.page)}
                    className="font-mono text-xs sm:text-sm uppercase tracking-[0.1em] text-white/90 hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.04em] leading-relaxed text-white/55 max-w-md">
              We offer all our products and services at international standards.
            </p>
          </div>
        </div>

        {/* Middle Directory & Direct Contact Grid (Exact ELIOS 3-Col Links + Email/Phone Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14">
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                <li>
                  <a
                    href={getHref('home')}
                    onClick={(e) => handleNavClick(e, 'home')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={getHref('about')}
                    onClick={(e) => handleNavClick(e, 'about')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href={getHref('services')}
                    onClick={(e) => handleNavClick(e, 'services')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-4">
                Social
              </h3>
              <ul className="space-y-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                <li>
                  <a
                    href="https://twitter.com/pearlgoldhub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D5BE47] transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/pearlgoldhub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D5BE47] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/256772653789?text=Hello%20Pearl%20Gold%20Hub%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D5BE47] transition-colors"
                  >
                    Chat With Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-4">
                Links
              </h3>
              <ul className="space-y-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                <li>
                  <a
                    href={getHref('projects')}
                    onClick={(e) => handleNavClick(e, 'projects')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href={getHref('contact')}
                    onClick={(e) => handleNavClick(e, 'contact')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href={getHref('privacy')}
                    onClick={(e) => handleNavClick(e, 'privacy')}
                    className="hover:text-[#D5BE47] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-12 space-y-6">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-1.5">
                Email
              </span>
              <a
                href="mailto:info@pearlgoldhub.com"
                className="font-mono text-base sm:text-lg text-white hover:text-[#D5BE47] transition-colors"
              >
                info@pearlgoldhub.com
              </a>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-1.5">
                Phone
              </span>
              <a
                href="tel:+256772653789"
                className="font-mono text-base sm:text-lg text-white hover:text-[#D5BE47] transition-colors tabular-nums"
              >
                +256 772 653 789
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Signature ELIOS Giant Brand Wordmark + Copyright */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="font-display font-normal uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.25rem,7.2vw,6.8rem)] text-white select-none">
              PEARL GOLD HUB
            </span>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0 pb-1">
            <div className="inline-flex items-center gap-2.5">
              <BrandMark inverted size="md" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/65">
                Kampala, Uganda
              </span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              © Copyright 2025 Pearl Gold Hub. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;