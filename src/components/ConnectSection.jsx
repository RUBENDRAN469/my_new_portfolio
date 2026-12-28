import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import PaintedText from './PaintedText.jsx';
import { DustyRoseBrush } from './PaintBrushes.jsx';

const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'rubendranp469@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=rubendranp469@gmail.com',
    external: true,
    ariaLabel: 'Compose email in Gmail to rubendranp469@gmail.com — opens in a new tab',
    icon: 'mail',
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: '+91 90439 31694',
    href: 'tel:+919043931694',
    external: false,
    ariaLabel: 'Call +91 90439 31694',
    icon: 'phone',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'rubendran-p-337821367',
    href: 'https://www.linkedin.com/in/rubendran-p-337821367/',
    external: true,
    ariaLabel: 'Open LinkedIn profile — opens in a new tab',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: '@r2l_ruben_469',
    href: 'https://www.instagram.com/r2l_ruben_469/',
    external: true,
    ariaLabel: 'Open Instagram profile — opens in a new tab',
    icon: 'instagram',
  },
];

function ContactIcon({ type }) {
  if (type === 'mail') {
    return <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />;
  }
  if (type === 'phone') {
    return <Phone className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />;
  }
  if (type === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ConnectSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-section relative scroll-mt-8 overflow-x-clip border-b border-[#2B1416]/12 py-14 sm:py-18 lg:py-20"
    >
      {/* Subtle decorative paintbrush & stroke accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 120"
        fill="none"
        className="pointer-events-none absolute top-10 right-0 z-0 w-72 opacity-12 sm:w-96"
      >
        <path
          d="M20 74C160 28 360 98 580 42"
          stroke="#790B13"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M80 96C220 70 400 108 550 74"
          stroke="#C48B86"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      <div
        aria-hidden="true"
        className="paint-brush-actor pointer-events-none absolute top-8 right-6 z-0 hidden w-24 opacity-75 lg:block"
      >
        <DustyRoseBrush />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-14">
        {/* Left Column: Heading, Subtitle & Prominent GET IN TOUCH CTA */}
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#790B13]">
              04 / CONTACT
            </p>
            <PaintedText
              text="LET'S CONNECT."
              as="h2"
              id="contact-heading"
              paintGroup="section-contact"
              color="#2B1416"
              accentLastCharColor="#790B13"
              letterSpacing={2.2}
              brushes={['burgundy', 'dusty-rose', 'dark-ink']}
              svgClassName="h-auto max-h-[2.2rem] w-full sm:max-h-none sm:h-[2.95rem] sm:w-auto lg:h-[3.35rem]"
            />
          </div>

          <p className="max-w-[46ch] text-[1rem] leading-[1.72] text-[#6E5552] sm:text-[1.08rem]">
            Have an idea, opportunity, or project in mind? Let&apos;s build
            something meaningful together.
          </p>

          <div className="pt-2">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rubendranp469@gmail.com&su=Project%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get in touch via Gmail at rubendranp469@gmail.com — opens in a new tab"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#790B13] px-8 py-4 text-[0.86rem] font-semibold uppercase tracking-[0.12em] text-[#FFF0DC] shadow-[0_12px_28px_-10px_rgba(121,11,19,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5C080E] hover:shadow-[0_16px_34px_-10px_rgba(121,11,19,0.65)] active:scale-[0.98] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>GET IN TOUCH</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right Column: Functional Contact Action Cards */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CONTACT_CHANNELS.map((item) => (
            <li key={item.id} className="contact-card-item">
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.ariaLabel}
                className="group flex h-full min-h-[112px] flex-col justify-between gap-4 rounded-2xl border border-[#2B1416]/12 bg-[#FBF3E5]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#790B13]/45 hover:bg-[#FFF0DC] hover:shadow-[0_14px_30px_-16px_rgba(121,11,19,0.28)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#790B13]/25 bg-[#FFF0DC] text-[#790B13] transition-colors duration-300 group-hover:bg-[#790B13] group-hover:text-[#FFF0DC]">
                    <ContactIcon type={item.icon} />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#790B13]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#790B13]"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 space-y-0.5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#790B13]">
                    {item.label}
                  </p>
                  <p className="truncate text-[0.92rem] font-semibold text-[#2B1416] transition-colors group-hover:text-[#790B13]">
                    {item.value}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
