import {
  Code2,
  Database,
  Layout,
  Palette,
  Server,
  Wrench,
} from 'lucide-react';
import PaintedText from './PaintedText.jsx';

const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: Layout,
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    icon: Server,
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'DATABASE',
    icon: Database,
    items: ['MongoDB', 'SQL'],
  },
  {
    id: 'programming',
    title: 'PROGRAMMING',
    icon: Code2,
    items: ['Java', 'Python'],
  },
  {
    id: 'tools',
    title: 'DEVELOPMENT TOOLS',
    icon: Wrench,
    items: ['Git', 'GitHub', 'Vercel'],
  },
  {
    id: 'design',
    title: 'DESIGN',
    icon: Palette,
    items: ['Figma', 'Stitch'],
  },
];

const ABOUT_PARAGRAPHS = [
  "I'm Rubendran P, a Full Stack Developer passionate about building modern web applications, AI-powered solutions and meaningful digital experiences.",
  'I enjoy transforming ideas into practical, beautiful and user-friendly applications.',
  'My focus is combining full-stack development, creative UI/UX and emerging AI technologies to create useful digital products.',
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-section scroll-mt-8 overflow-x-clip border-b border-[#2B1416]/12 py-14 sm:py-18 lg:py-20"
    >
      {/* SECTION 1: ABOUT ME */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left column: Label, Painted Heading & Line-by-line Intro */}
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#790B13]">
              02 / ABOUT ME
            </p>
            <PaintedText
              text="MORE THAN JUST CODE."
              as="h2"
              id="about-heading"
              paintGroup="section-about"
              color="#2B1416"
              accentLastCharColor="#790B13"
              letterSpacing={2.1}
              brushes={['burgundy', 'tan', 'dark-burgundy']}
              svgClassName="h-auto max-h-[2.2rem] w-full sm:max-h-none sm:h-[2.95rem] sm:w-auto lg:h-[3.35rem]"
            />
          </div>

          <div className="space-y-5 pt-2">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="about-line-reveal max-w-[60ch] text-[1rem] leading-[1.72] text-[#2B1416]/88 sm:text-[1.06rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Right column: Smaller editorial-style photograph frame with burgundy paint stroke */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Subtle burgundy decorative paint stroke behind the photograph */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 360"
            fill="none"
            className="about-photo-stroke pointer-events-none absolute top-1/2 left-1/2 z-0 w-[300px] -translate-x-1/2 -translate-y-1/2 opacity-25 sm:w-[350px]"
          >
            <path
              className="about-stroke-path"
              d="M28 190C82 94 218 62 326 116C250 158 142 204 42 268C144 252 248 228 334 264"
              stroke="#790B13"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <figure className="about-photo-frame relative z-10 w-full max-w-[260px] sm:max-w-[295px]">
            <div className="rounded-[4px] border border-[#2B1416]/12 bg-[#FBF3E5] p-3 pb-10 shadow-[0_18px_40px_-16px_rgba(43,20,22,0.28)]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-[#2B1416]/10">
                <picture className="block h-full w-full">
                  <source srcSet="/images/rubendran-portrait.webp" type="image/webp" />
                  <img
                    src="/images/rubendran-portrait.png"
                    alt="Editorial portrait of Rubendran P., Full Stack Developer"
                    width="900"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1">
                <span className="font-display text-sm tracking-[0.12em] text-[#2B1416]/85">
                  RUBENDRAN P.
                </span>
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#790B13]">
                  FULL STACK DEV
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* SECTION 2: TECHNICAL SKILLS */}
      <div className="skills-block mt-20 pt-4 sm:mt-24">
        <div className="mb-10 space-y-3">
          <p className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-[#6E5552]">
            TECHNICAL CAPABILITIES
          </p>
          <PaintedText
            text="TOOLS OF MY CRAFT."
            as="h3"
            paintGroup="section-skills"
            color="#2B1416"
            accentLastCharColor="#790B13"
            letterSpacing={2.1}
            brushes={['dark-burgundy', 'dusty-rose', 'tan']}
            svgClassName="h-auto max-h-[2.1rem] w-full sm:max-h-none sm:h-[2.7rem] sm:w-auto lg:h-[3.1rem]"
          />
        </div>

        <ul className="skills-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <li key={group.id} className="skill-card-item h-full">
                <div className="group flex h-full flex-col justify-between gap-5 rounded-2xl border border-[#2B1416]/12 bg-[#FBF3E5]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#790B13]/40 hover:bg-[#FFF0DC] hover:shadow-[0_16px_34px_-18px_rgba(121,11,19,0.28)]">
                  <div className="flex items-center justify-between gap-3 border-b border-[#2B1416]/10 pb-4">
                    <h4 className="font-display text-2xl tracking-[0.06em] text-[#790B13]">
                      {group.title}
                    </h4>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#790B13]/25 bg-[#FFF0DC] text-[#790B13] transition-colors duration-300 group-hover:bg-[#790B13] group-hover:text-[#FFF0DC]"
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[#2B1416]/14 bg-[#FFF0DC] px-3.5 py-1.5 text-[0.8rem] font-medium tracking-[0.02em] text-[#2B1416] transition-colors duration-200 group-hover:border-[#790B13]/30"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
