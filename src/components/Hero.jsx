import { ArrowDownRight, Code2, FolderGit2, Trophy, Users } from 'lucide-react';
import PolaroidPortrait from './PolaroidPortrait.jsx';
import AchievementStat from './AchievementStat.jsx';
import HeroPaintStage from './HeroPaintStage.jsx';
import PaintedText from './PaintedText.jsx';

const ACHIEVEMENTS = [
  {
    id: 'projects-built',
    icon: FolderGit2,
    count: 10,
    suffix: '+',
    label: 'PROJECTS BUILT',
  },
  {
    id: 'clients-served',
    icon: Users,
    count: 5,
    suffix: '+',
    label: 'CLIENTS SERVED',
  },
  {
    id: 'experience',
    icon: Code2,
    count: 3,
    suffix: '+',
    label: 'YEARS DEVELOPMENT EXPERIENCE',
  },
  {
    id: 'hackathon',
    icon: Trophy,
    headline: '1ST',
    label: 'SUNSTONE HACKATHON WINNER',
  },
];

export default function Hero({
  onNavigate,
  portraitSrc = '/images/rubendran-portrait.png',
}) {
  const handleSeeProjects = (event) => {
    event.preventDefault();
    if (onNavigate) {
      onNavigate('#projects');
    } else {
      document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      aria-label="Hero introduction"
      className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-5 pb-12 sm:px-8 sm:pt-8 md:px-10 lg:px-10 lg:pt-4 lg:pb-10 xl:px-12 xl:pt-6 xl:pb-12"
    >
      {/* Floating 5-brush SVG stage */}
      <HeroPaintStage />

      {/* Giant editorial PORTFOLIO wordmark (letter-by-letter painted) */}
      <div className="relative z-10 w-full text-center">
        <PaintedText
          text="PORTFOLIO"
          as="h1"
          paintGroup="hero-portfolio"
          color="#790B13"
          letterSpacing={1.8}
          brushes={['burgundy', 'dusty-rose']}
          preserveAspectRatio="xMidYMid meet"
          className="hero-wordmark block w-full"
          svgClassName="w-full max-h-[170px] lg:max-h-[195px] xl:max-h-[225px] 2xl:max-h-[260px]"
        />
      </div>

      {/* Main composition beneath / overlapping the giant wordmark */}
      <div className="relative z-20 mt-6 grid grid-cols-1 items-center gap-8 sm:mt-8 sm:gap-10 md:mt-6 md:grid-cols-2 md:items-end md:gap-10 lg:-mt-8 lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-8 xl:-mt-12 xl:gap-12">
        {/* Left column: Role, Name, Education, Hackathon Badge, CTA */}
        <div className="hero-left order-2 flex flex-col items-start md:order-1 lg:pb-4">
          <div data-paint-reveal="role" className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#790B13]" aria-hidden="true" />
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-[#6E5552] sm:text-[0.82rem]">
              FULL STACK DEVELOPER
            </p>
          </div>

          <PaintedText
            text="RUBENDRAN P."
            as="p"
            paintGroup="hero-name"
            color="#2B1416"
            accentLastCharColor="#790B13"
            letterSpacing={2.2}
            brushes={['dark-burgundy', 'tan']}
            className="block w-full"
            svgClassName="h-auto max-h-[2.85rem] w-full max-w-[270px] sm:max-h-none sm:h-[3.75rem] sm:w-auto sm:max-w-none xl:h-[4.4rem]"
          />

          <p
            data-paint-reveal="education"
            className="mt-2 text-[0.84rem] font-medium tracking-[0.02em] text-[#6E5552] sm:text-[0.86rem]"
          >
            MCA, Rathinam Technical Campus
          </p>

          {/* Subtle burgundy & cream hackathon achievement badge */}
          <div
            data-paint-reveal="badge"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#790B13]/25 bg-[#790B13]/[0.06] px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-[#790B13] shadow-[0_2px_10px_-4px_rgba(121,11,19,0.2)] sm:px-3.5 sm:text-[0.7rem] sm:tracking-[0.14em]"
          >
            <span aria-hidden="true">🏆</span>
            <span>SUNSTONE HACKATHON WINNER</span>
          </div>

          <a
            href="#projects"
            onClick={handleSeeProjects}
            data-paint-reveal="cta"
            className="group mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-[#790B13] px-7 py-3.5 text-[0.88rem] font-semibold tracking-[0.04em] text-[#FFF0DC] shadow-[0_10px_24px_-10px_rgba(121,11,19,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5C080E] hover:shadow-[0_14px_28px_-10px_rgba(121,11,19,0.65)] active:scale-[0.98] sm:mt-7 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
          >
            <span>See Projects</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Center column: Tilted cream Polaroid portrait with parallax + subtle float wrapper */}
        <div className="order-1 flex justify-center md:order-2 md:row-span-2 md:self-center lg:order-2 lg:row-span-1 lg:self-end lg:px-2">
          <div className="hero-polaroid-parallax w-full">
            <div className="hero-polaroid-float w-full">
              <PolaroidPortrait src={portraitSrc} />
            </div>
          </div>
        </div>

        {/* Right column: Four professional achievement indicators */}
        <div className="hero-right order-3 flex w-full flex-col gap-3 md:order-3 lg:ml-auto lg:max-w-[275px] lg:gap-3 lg:pb-4 xl:max-w-[290px]">
          {ACHIEVEMENTS.map((item) => (
            <AchievementStat
              key={item.id}
              icon={item.icon}
              count={item.count ?? null}
              suffix={item.suffix}
              headline={item.headline ?? null}
              label={item.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
