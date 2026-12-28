import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects.js';
import {
  BurgundyBrush,
  DustyRoseBrush,
  TanBrush,
} from './PaintBrushes.jsx';
import PaintedText from './PaintedText.jsx';
import ProjectMockup from './ProjectMockup.jsx';

export default function ProjectsList({ reducedMotion = false }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const gridRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.filterGroup === activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (filter) => {
    if (filter === activeFilter) return;
    hasInteractedRef.current = true;
    setActiveFilter(filter);
  };

  // Smooth transition when changing categories
  useEffect(() => {
    if (!hasInteractedRef.current || !gridRef.current || reducedMotion) return;

    const cards = gridRef.current.querySelectorAll('.project-card-item');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.38,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
      gsap.set(
        [
          '[data-paint-reveal="project-title"]',
          '[data-paint-reveal="project-desc"]',
        ],
        { clearProps: 'clipPath' },
        gridRef.current
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter, reducedMotion]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="projects-section relative scroll-mt-8 overflow-hidden rounded-2xl px-4 py-12 sm:rounded-3xl sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {/* Progressive burgundy background painted across the section (z-0) */}
      <div
        aria-hidden="true"
        className="projects-bg-wash pointer-events-none absolute inset-0 z-0 bg-[#790B13]"
      />

      {/* Large burgundy & dusty-rose SVG paint stroke sweeping across the section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 160"
        fill="none"
        className="pointer-events-none absolute top-4 left-0 z-0 w-full opacity-25"
      >
        <path
          className="projects-sweep-path"
          d="M-20 82C190 24 410 126 640 72C870 18 1040 112 1220 56"
          stroke="#52070D"
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          className="projects-sweep-accent"
          d="M60 114C280 86 520 132 780 94C960 68 1090 102 1180 80"
          stroke="#C9A27A"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle floating decorative paintbrush illustrations */}
      <div
        aria-hidden="true"
        className="paint-brush-actor projects-brush projects-brush-1 pointer-events-none absolute top-8 right-8 z-20 hidden w-28 sm:block lg:w-36"
      >
        <TanBrush />
      </div>
      <div
        aria-hidden="true"
        className="paint-brush-actor projects-brush projects-brush-2 pointer-events-none absolute bottom-12 left-8 z-20 hidden w-24 sm:block lg:w-32"
      >
        <DustyRoseBrush />
      </div>
      <div
        aria-hidden="true"
        className="paint-brush-actor projects-brush projects-brush-3 pointer-events-none absolute top-1/2 right-4 z-20 hidden w-24 opacity-0 lg:block"
      >
        <BurgundyBrush />
      </div>

      {/* Section Introduction */}
      <div className="relative z-10 mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#F4E1C7]/85">
            01 / SELECTED PROJECTS
          </p>

          <PaintedText
            text="WORK THAT I BUILD WITH PASSION."
            as="h2"
            id="projects-heading"
            paintGroup="section-projects"
            color="#FFF0DC"
            accentLastCharColor="#C9A27A"
            letterSpacing={2.0}
            brushes={['tan', 'dusty-rose', 'dark-burgundy']}
            svgClassName="h-auto max-h-[2.3rem] w-full sm:max-h-none sm:h-[2.9rem] sm:w-auto lg:h-[2.75rem] xl:h-[3.2rem]"
          />
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 lg:justify-end"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                aria-pressed={isActive}
                className={`min-h-[40px] cursor-pointer rounded-full border px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-all duration-200 sm:px-4 sm:text-[0.74rem] sm:tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC] ${
                  isActive
                    ? 'border-[#FFF0DC] bg-[#FFF0DC] text-[#790B13] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.3)]'
                    : 'border-[#FFF0DC]/30 bg-transparent text-[#FFF0DC]/85 hover:border-[#FFF0DC]/70 hover:bg-[#FFF0DC]/10 hover:text-[#FFF0DC]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Project Grid */}
      <ul
        ref={gridRef}
        className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project) => (
          <li key={project.id} className="project-card-item h-full">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Live Project: ${project.name} (${project.category}) — opens in a new tab`}
              className="group flex h-full flex-col justify-between gap-5 rounded-2xl border border-[#2B1416]/12 bg-[#FFF0DC] p-5 text-[#2B1416] shadow-[0_14px_34px_-16px_rgba(24,5,7,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_46px_-18px_rgba(24,5,7,0.58)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0DC] sm:p-6"
            >
              <div className="space-y-4">
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#790B13]">
                    PROJECT {project.id}
                  </span>
                  <span className="rounded-full border border-[#790B13]/25 bg-[#790B13]/[0.06] px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-[#790B13]">
                    {project.category}
                  </span>
                </div>

                {/* Abstract Category Interface Mockup */}
                <ProjectMockup type={project.mockupType} title={project.name} />

                {/* Title & Description */}
                <div className="space-y-2 pt-1">
                  <h3
                    data-paint-reveal="project-title"
                    className="font-display text-3xl leading-[0.98] tracking-[0.03em] text-[#790B13] transition-colors duration-200 group-hover:text-[#5C080E]"
                  >
                    {project.name}
                  </h3>
                  <p
                    data-paint-reveal="project-desc"
                    className="text-[0.88rem] leading-relaxed text-[#2B1416]/80"
                  >
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="flex items-center justify-between border-t border-[#2B1416]/12 pt-4">
                <span className="text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#790B13]">
                  View Live Project
                </span>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#790B13]/30 bg-[#790B13] text-[#FFF0DC] transition-all duration-300 group-hover:bg-[#5C080E]">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {/* Bottom of Section: MORE PROJECTS COMING SOON + VIEW GITHUB */}
      <div className="relative z-10 mt-12 flex flex-col items-start justify-between gap-5 border-t border-[#FFF0DC]/20 pt-8 sm:flex-row sm:items-center">
        <p className="font-display text-2xl tracking-[0.06em] text-[#FFF0DC] sm:text-3xl">
          MORE PROJECTS COMING SOON.
        </p>

        <a
          href="https://github.com/RUBENDRAN469"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View GitHub profile — opens in a new tab"
          className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FFF0DC] px-6 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-[#790B13] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4E1C7] active:scale-[0.98] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0DC]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
          <span>VIEW GITHUB</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
