import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { BrandMark } from './ArchitecturalPrimitives';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, page: Page, id?: string) => {
    e.preventDefault();
    onNavigate(page);
    setIsMobileMenuOpen(false);

    if (page === 'home' && id) {
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getHref = (page: Page) => (page === 'home' ? '/' : `/?page=${page}`);

  const navItems: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About Us' },
    { page: 'services', label: 'Services' },
    { page: 'projects', label: 'Projects' },
    { page: 'contact', label: 'Contact Us' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#0D0D0D]/95 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.08]'
          : 'bg-white/90 dark:bg-[#0D0D0D]/90 backdrop-blur-sm border-b border-black/[0.05] dark:border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-8 h-[72px]">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5BE47]"
          >
            <BrandMark size="md" />
            <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#111111] dark:text-white whitespace-nowrap shrink-0">
              Pearl Gold Hub
            </span>
          </a>

          {/* Zone 2: Centered Rectangular Architectural Navigation Strip */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.05] dark:border-white/[0.08] p-1"
          >
            {navItems.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={getHref(item.page)}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'bg-white dark:bg-[#2A2A2A] text-[#111111] dark:text-white font-medium'
                      : 'text-[#5C5C59] dark:text-[#A1A19B] hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Theme Toggle */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 flex items-center justify-center bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] text-[#111111] dark:text-white hover:border-[#D5BE47] transition-colors duration-200"
              aria-label="Toggle Dark Mode"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <i className="ph ph-sun text-base"></i>
              ) : (
                <i className="ph ph-moon text-base"></i>
              )}
            </button>
            <a
              href={getHref('contact')}
              onClick={(e) => handleNavClick(e, 'contact')}
              className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] dark:hover:bg-[#E2CC58] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-current shrink-0"></span>
              Get In Touch
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 flex items-center justify-center bg-[#F4F4F2] dark:bg-[#191919] text-[#111111] dark:text-white"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <i className="ph ph-sun text-lg"></i> : <i className="ph ph-moon text-lg"></i>}
            </button>
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <i className={`ph ${isMobileMenuOpen ? 'ph-x' : 'ph-list'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0D0D0D] border-b border-black/10 dark:border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 py-6 space-y-1">
            {navItems.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={getHref(item.page)}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={`block px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'bg-[#F4F4F2] dark:bg-[#1A1A1A] text-[#111111] dark:text-[#D5BE47] font-semibold'
                      : 'text-[#5C5C59] dark:text-[#A1A19B] hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-4 mt-4 border-t border-black/10 dark:border-white/10">
              <a
                href={getHref('contact')}
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex w-full items-center justify-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em]"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;