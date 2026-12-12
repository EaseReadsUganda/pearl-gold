import React, { useEffect, useRef, useState } from 'react';

interface CornerMarksProps {
  tone?: 'light' | 'dark';
  offset?: 'tight' | 'normal';
}

/**
 * Architectural registration dots placed in the four corners of cards and editorial frames,
 * reproducing the signature Swiss grid detailing of the reference design.
 */
export const CornerMarks: React.FC<CornerMarksProps> = ({ tone = 'dark', offset = 'normal' }) => {
  const color =
    tone === 'dark'
      ? 'bg-white/35'
      : 'bg-black/25 dark:bg-white/30';

  const topLeft = offset === 'tight' ? 'top-2.5 left-2.5' : 'top-3.5 left-3.5';
  const topRight = offset === 'tight' ? 'top-2.5 right-2.5' : 'top-3.5 right-3.5';
  const bottomLeft = offset === 'tight' ? 'bottom-2.5 left-2.5' : 'bottom-3.5 left-3.5';
  const bottomRight = offset === 'tight' ? 'bottom-2.5 right-2.5' : 'bottom-3.5 right-3.5';

  return (
    <>
      <span aria-hidden="true" className={`pointer-events-none absolute ${topLeft} w-[3px] h-[3px] ${color}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute ${topRight} w-[3px] h-[3px] ${color}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute ${bottomLeft} w-[3px] h-[3px] ${color}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute ${bottomRight} w-[3px] h-[3px] ${color}`} />
    </>
  );
};

interface SectionKickerProps {
  label: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export const SectionKicker: React.FC<SectionKickerProps> = ({
  label,
  tone = 'light',
  className = '',
}) => {
  const textColor =
    tone === 'dark'
      ? 'text-white/65'
      : 'text-[#5C5C59] dark:text-[#A1A19B]';
  const dotColor =
    tone === 'dark'
      ? 'bg-[#D5BE47]'
      : 'bg-[#111111] dark:bg-[#D5BE47]';

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden="true" className={`w-1 h-1 shrink-0 ${dotColor}`} />
      <span className={`font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] ${textColor}`}>
        {label}
      </span>
    </div>
  );
};

interface BrandMarkProps {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Bespoke Pearl Gold Hub geometric emblem: chamfered bullion assay stamp framing
 * a precision-cut gold "P" ingot vault and luminous pearl core.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ inverted = false, size = 'md' }) => {
  const dimensions =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';

  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${dimensions}`} aria-hidden="true">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M8 2H32L38 8V32L32 38H8L2 32V8L8 2Z"
          className={
            inverted
              ? 'fill-[#161616] stroke-[#D5BE47]/65'
              : 'fill-[#111111] dark:fill-[#1A1A1A] stroke-[#111111] dark:stroke-[#D5BE47]/70'
          }
          strokeWidth="1.5"
        />
        <path
          d="M9.5 5H30.5L35 9.5V30.5L30.5 35H9.5L5 30.5V9.5L9.5 5Z"
          stroke="#D5BE47"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
        <rect x="11" y="10" width="4.5" height="20" fill="#FFFFFF" />
        <path
          d="M15.5 10H25.5L29.5 14V19.5L25.5 23.5H15.5V19H23.5L25 17.5V16L23.5 14.5H15.5V10Z"
          fill="#D5BE47"
        />
        <path
          d="M15.5 10H25.5L29.5 14H24.2L22.2 12H15.5V10Z"
          fill="#EFE08B"
        />
        <circle cx="25.25" cy="27.25" r="2.75" fill="#FFFFFF" />
      </svg>
    </span>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Subtle compositor-only scroll reveal (opacity + translate3d) with reduced-motion bypass
 * and IntersectionObserver so below-the-fold sections settle smoothly as the user scrolls.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setVisible(true);
      return;
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transition-[opacity,transform] duration-500 will-change-[opacity,transform] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Lightweight GPU-composited image parallax hook using requestAnimationFrame.
 * Automatically disables when prefers-reduced-motion is enabled.
 */
export const useParallax = (
  containerRef: React.RefObject<HTMLElement | null>,
  maxShiftPx = 28
): number => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight || 1;
      // Normalized progress from -1 (below viewport) to 1 (above viewport)
      const centerProgress = ((viewH / 2) - (rect.top + rect.height / 2)) / viewH;
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setOffset(clamped * maxShiftPx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef, maxShiftPx]);

  return offset;
};
