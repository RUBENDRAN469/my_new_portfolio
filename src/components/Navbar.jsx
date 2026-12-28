import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate, activeSection = '' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile drawer on Escape for keyboard accessibility
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="hero-nav sticky top-0 z-40 w-full bg-[#FFF0DC]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8 sm:py-4 md:px-10 lg:px-12 lg:py-5">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
          aria-label="Rubendran P. Home"
        >
          <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[#790B13] ring-offset-2 ring-offset-[#FFF0DC] transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
            <picture className="block h-full w-full">
              <source srcSet="/images/rubendran-logo.webp" type="image/webp" />
              <img
                src="/images/rubendran-logo.png"
                alt="Rubendran P."
                width="40"
                height="40"
                className="h-full w-full object-cover object-top"
              />
            </picture>
          </span>
          <span className="font-display text-[1.45rem] leading-none tracking-[0.06em] text-[#2B1416]">
            RUBENDRAN<span className="text-[#790B13]">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          <ul className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-link text-[0.9rem] font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13] ${
                      isActive
                        ? 'nav-link-active text-[#790B13] font-semibold'
                        : 'text-[#2B1416] hover:text-[#790B13]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="group inline-flex items-center gap-2 rounded-full border border-[#790B13] bg-transparent px-5 py-2.5 text-[0.85rem] font-semibold tracking-[0.03em] text-[#790B13] transition-all duration-300 hover:bg-[#790B13] hover:text-[#FFF0DC] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2B1416]/20 text-[#2B1416] transition-colors hover:border-[#790B13] hover:text-[#790B13] active:scale-95 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle hairline divider */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="h-px w-full bg-[#2B1416]/12" />
      </div>

      {/* Polished Animated Mobile Drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 border-b border-[#2B1416]/15 bg-[#FFF0DC]/98 px-5 backdrop-blur-sm sm:px-8"
        >
          <div className="py-6">
            <ul className="flex flex-col gap-3.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`block py-2 font-display text-3xl tracking-[0.04em] transition-colors ${
                        isActive
                          ? 'text-[#790B13]'
                          : 'text-[#2B1416] hover:text-[#790B13]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#790B13] px-6 py-3 text-sm font-semibold tracking-[0.04em] text-[#FFF0DC] transition-all hover:bg-[#5C080E] active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
