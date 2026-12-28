import { Award, Briefcase, GraduationCap, Trophy } from 'lucide-react';
import PaintedText from './PaintedText.jsx';

const EXPERIENCE_DETAILS = [
  'Completed a six-month MERN stack internship.',
  'Gained practical exposure to frontend development.',
  'Worked with backend application components.',
  'Learned full-stack development workflows.',
];

const EDUCATION_TIMELINE = [
  {
    id: 'mca',
    degree: 'MCA',
    institution: 'Rathinam Technical Campus',
    duration: '2026 – Present',
    detail: null,
    score: null,
  },
  {
    id: 'bsc',
    degree: 'B.Sc. Computer Science',
    institution: 'Yadava Arts and Science College',
    duration: '2023 – 2026',
    detail: null,
    score: '87%',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary',
    institution: 'Velammal Matriculation Higher Secondary School',
    duration: '2022 – 2023',
    detail: 'Computer Science and Mathematics',
    score: '74%',
  },
];

export default function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="journey-section scroll-mt-8 overflow-x-clip border-b border-[#2B1416]/12 py-14 sm:py-18 lg:py-20"
    >
      <p className="mb-10 text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#790B13]">
        03 / EXPERIENCE &amp; EDUCATION
      </p>

      {/* Two-column editorial layout on desktop, stacked on tablet/mobile */}
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-14">
        {/* SECTION 3: PROFESSIONAL EXPERIENCE */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#6E5552]">
              PROFESSIONAL EXPERIENCE
            </p>
            <PaintedText
              text="WHERE I'VE GROWN."
              as="h2"
              id="journey-heading"
              paintGroup="section-journey"
              color="#2B1416"
              accentLastCharColor="#790B13"
              letterSpacing={2.1}
              brushes={['dark-burgundy', 'dusty-rose', 'tan']}
              svgClassName="h-auto max-h-[2.1rem] w-full sm:max-h-none sm:h-[2.65rem] sm:w-auto"
            />
          </div>

          {/* Experience Timeline */}
          <div className="relative border-l-2 border-[#790B13]/25 pl-5 sm:pl-8">
            <article className="timeline-item relative rounded-2xl border border-[#2B1416]/12 bg-[#FBF3E5]/90 p-5 shadow-[0_12px_30px_-18px_rgba(43,20,22,0.22)] sm:p-6">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[29px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#790B13] bg-[#FFF0DC] sm:-left-[41px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#790B13]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#2B1416]/10 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#790B13]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[0.74rem] font-semibold uppercase tracking-[0.14em]">
                      March 2026 – August 2026
                    </span>
                  </div>
                  <h3 className="font-display text-3xl tracking-[0.04em] text-[#2B1416]">
                    MERN Stack Developer Intern
                  </h3>
                  <p className="text-[0.95rem] font-semibold text-[#790B13]">
                    Lunoware Pvt. Ltd.
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {EXPERIENCE_DETAILS.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-[#2B1416]/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#790B13]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* SECTION 4: EDUCATION VERTICAL TIMELINE */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#6E5552]">
              EDUCATION
            </p>
            <PaintedText
              text="MY LEARNING JOURNEY."
              as="h2"
              paintGroup="section-education"
              color="#2B1416"
              accentLastCharColor="#790B13"
              letterSpacing={2.1}
              brushes={['burgundy', 'tan', 'dark-ink']}
              svgClassName="h-auto max-h-[2.1rem] w-full sm:max-h-none sm:h-[2.65rem] sm:w-auto"
            />
          </div>

          <ol className="relative space-y-6 border-l-2 border-[#790B13]/25 pl-5 sm:pl-8">
            {EDUCATION_TIMELINE.map((edu) => (
              <li
                key={edu.id}
                className="timeline-item relative rounded-2xl border border-[#2B1416]/12 bg-[#FBF3E5]/90 p-5 transition-all duration-300 hover:border-[#790B13]/35 hover:bg-[#FFF0DC] sm:p-6"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[29px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#790B13] bg-[#FFF0DC] sm:-left-[41px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#790B13]" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[#790B13]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em]">
                        {edu.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl tracking-[0.04em] text-[#2B1416] sm:text-3xl">
                      {edu.degree}
                    </h3>
                    <p className="text-[0.92rem] font-medium text-[#6E5552]">
                      {edu.institution}
                    </p>
                    {edu.detail && (
                      <p className="text-[0.84rem] text-[#6E5552]">
                        {edu.detail}
                      </p>
                    )}
                  </div>

                  {edu.score && (
                    <span className="rounded-full border border-[#790B13]/25 bg-[#790B13]/[0.07] px-3 py-1 font-display text-xl tracking-[0.06em] text-[#790B13]">
                      {edu.score}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* SECTION 5: ACHIEVEMENTS & RECOGNITION */}
      <div className="mt-12 space-y-6 border-t border-[#2B1416]/12 pt-10 lg:mt-14 lg:pt-12">
        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-[#790B13]">
          ACHIEVEMENTS &amp; RECOGNITION
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Achievement 1: Sunstone Hackathon Winner */}
          <article className="achievement-card group relative overflow-hidden rounded-2xl border border-[#790B13]/25 bg-[#790B13] p-6 text-[#FFF0DC] shadow-[0_18px_38px_-18px_rgba(121,11,19,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 140"
              fill="none"
              className="pointer-events-none absolute -right-6 -bottom-4 w-72 opacity-30"
            >
              <path
                d="M14 96C110 42 230 112 396 34"
                stroke="#C48B86"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M48 120C160 88 280 124 404 72"
                stroke="#C9A27A"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFF0DC]/25 bg-[#FFF0DC]/12 text-[#FFF0DC] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
              >
                <Trophy className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.6} />
              </div>

              <div className="space-y-1.5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#F4E1C7]/85">
                  HACKATHON RECOGNITION
                </p>
                <h3
                  data-paint-reveal="achievement-title"
                  className="font-display text-2xl leading-[0.98] tracking-[0.05em] text-[#FFF0DC] sm:text-3xl lg:text-4xl"
                >
                  SUNSTONE HACKATHON WINNER
                </h3>
              </div>
            </div>
          </article>

          {/* Achievement 2: Synaltica – Prompt Battle Runner */}
          <article className="achievement-card group relative overflow-hidden rounded-2xl border border-[#790B13]/30 bg-[#FFF0DC] p-6 text-[#2B1416] shadow-[0_18px_38px_-18px_rgba(43,20,22,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#790B13]/60 sm:p-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 140"
              fill="none"
              className="pointer-events-none absolute -right-6 -bottom-4 w-72 opacity-18"
            >
              <path
                d="M14 96C110 42 230 112 396 34"
                stroke="#790B13"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M48 120C160 88 280 124 404 72"
                stroke="#C48B86"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#790B13]/25 bg-[#790B13] text-[#FFF0DC] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
              >
                <Award className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.6} />
              </div>

              <div className="space-y-1.5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#790B13]">
                  PROMPT ENGINEERING / COMPETITION
                </p>
                <h3
                  data-paint-reveal="achievement-title"
                  className="font-display text-2xl leading-[0.98] tracking-[0.04em] text-[#2B1416] sm:text-3xl lg:text-4xl"
                >
                  SYNALTICA – PROMPT BATTLE RUNNER
                </h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
