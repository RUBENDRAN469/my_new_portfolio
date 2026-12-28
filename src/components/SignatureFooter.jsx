import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BurgundyBrush } from './PaintBrushes.jsx';

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rubendran-p-337821367/',
    ariaLabel: 'LinkedIn profile — opens in a new tab',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/r2l_ruben_469/',
    ariaLabel: 'Instagram profile — opens in a new tab',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/RUBENDRAN469',
    ariaLabel: 'GitHub profile — opens in a new tab',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: 'https://leetcode.com/u/rubendranp',
    ariaLabel: 'LeetCode profile — opens in a new tab',
  },
];

function SocialIcon({ id }) {
  if (id === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }
  /* LeetCode emblem */
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M13.5 4.5 6 12l7.5 7.5" />
      <path d="M10.5 15.5c1.8 1.8 4.8 1.8 6.6 0l1.4-1.4" />
      <path d="M11 12h8" />
    </svg>
  );
}

export default function SignatureFooter() {
  return (
    <footer className="signature-footer relative overflow-x-clip border-t border-[#2B1416]/15 bg-[#790B13]/[0.035] pt-14 pb-20 sm:pt-18 sm:pb-16 lg:pt-20">
      {/* Subtle burgundy decorative paint stroke */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        fill="none"
        className="pointer-events-none absolute top-6 left-1/2 z-0 w-[96%] max-w-[1320px] -translate-x-1/2 opacity-12"
      >
        <path
          d="M24 112C240 42 520 148 820 76C980 38 1100 94 1176 62"
          stroke="#790B13"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M120 138C360 102 640 154 960 106"
          stroke="#C48B86"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 md:px-10 lg:px-12">
        {/* Available badge */}
        <div className="footer-reveal-item mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#790B13]/25 bg-[#FFF0DC] px-4 py-1.5 shadow-[0_4px_14px_-6px_rgba(121,11,19,0.2)]">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#790B13] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#790B13]" />
          </span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#790B13]">
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* Oversized Signature Heading + CTA + Social Row */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div className="footer-reveal-item space-y-5">
            <h2 className="font-display text-[3.3rem] leading-[0.87] tracking-[0.015em] text-[#2B1416] sm:text-[5.2rem] md:text-[6rem] lg:text-[5.4rem] xl:text-[6.2rem] 2xl:text-[7.4rem]">
              <span className="block">LET&apos;S BUILD</span>
              <span className="block text-[#790B13]">SOMETHING</span>
              <span className="block">
                EXTRAORDINARY<span className="text-[#790B13]">.</span>
              </span>
            </h2>

            <p className="max-w-[44ch] text-[1rem] leading-relaxed text-[#6E5552] sm:text-[1.1rem]">
              Have an idea? Let&apos;s turn it into something real.
            </p>
          </div>

          <div className="footer-reveal-item flex flex-col items-start gap-8 lg:items-end">
            {/* Prominent START A PROJECT CTA opening Gmail compose */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rubendranp469@gmail.com&su=Project%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start a project via Gmail at rubendranp469@gmail.com — opens in a new tab"
              className="group relative inline-flex min-h-[54px] w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#790B13] bg-[#790B13] px-8 py-4 text-[0.9rem] font-semibold uppercase tracking-[0.14em] text-[#FFF0DC] shadow-[0_16px_36px_-12px_rgba(121,11,19,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(121,11,19,0.65)] active:scale-[0.98] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-[#5C080E] transition-transform duration-500 ease-out group-hover:translate-x-0"
              />
              <span className="relative z-10">START A PROJECT</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {/* Horizontal Social Connections */}
            <nav aria-label="Social media links" className="w-full lg:w-auto">
              <ul className="flex flex-wrap items-center gap-2.5 sm:gap-3 lg:justify-end">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2B1416]/15 bg-[#FFF0DC] px-4 py-2 text-[0.78rem] font-semibold tracking-[0.04em] text-[#2B1416] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#790B13] hover:bg-[#790B13] hover:text-[#FFF0DC] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
                    >
                      <SocialIcon id={social.id} />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Thin Divider & Refined 3-Column Bottom Bar */}
        <div className="footer-reveal-item mt-14 border-t border-[#2B1416]/15 pt-7">
          <div className="flex flex-col items-start justify-between gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#6E5552] lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5 text-[#2B1416]">
              <Sparkles className="h-3.5 w-3.5 text-[#790B13]" aria-hidden="true" />
              <span>DESIGNED &amp; BUILT BY RUBENDRAN P</span>
            </div>

            <p className="text-[#6E5552] lg:text-center">
              AI APPLICATIONS &middot; FULL STACK DEVELOPMENT &middot; CREATIVE BUILDING
            </p>

            <div className="flex items-center gap-3">
              <span>&copy; 2026 RUBENDRAN P. ALL RIGHTS RESERVED.</span>
              <span aria-hidden="true" className="hidden w-14 opacity-70 sm:inline-block">
                <BurgundyBrush />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
