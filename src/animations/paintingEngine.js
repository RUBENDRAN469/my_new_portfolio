import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CLIP_HIDDEN =
  'polygon(0% 0%, 0% 0%, 0% 25%, 0% 50%, 0% 75%, 0% 100%, 0% 100%)';
const CLIP_REVEALED =
  'polygon(0% 0%, 108% 0%, 104% 25%, 109% 50%, 103% 75%, 107% 100%, 0% 100%)';

const CLIP_SKETCH_ONLY =
  'polygon(0% 0%, 0% 0%, 0% 33%, 0% 66%, 0% 100%, 0% 100%)';
const CLIP_FULL_COLOR =
  'polygon(0% 0%, 112% 0%, 105% 33%, 110% 66%, 104% 100%, 0% 100%)';

export const TOTAL_PAINT_LAYERS = 24;

function prepStrokePath(selector, scope) {
  const elements = gsap.utils.toArray(selector, scope);
  elements.forEach((path) => {
    if (typeof path.getTotalLength === 'function') {
      const len = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });
    }
  });
  return elements;
}

/**
 * Prepares a `PaintedText` container's letter strokes and clean fills
 * in their hidden pre-paint state so zero text flashes before animation.
 */
function prepPaintedText(paintGroup, rootEl) {
  const container = rootEl.querySelector(`[data-painted-text="${paintGroup}"]`);
  if (!container) return null;

  const strokes = gsap.utils.toArray('.letter-mask-stroke', container);
  strokes.forEach((path) => {
    if (typeof path.getTotalLength === 'function') {
      const len = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });
    }
  });

  gsap.set('.letter-clean-fill', { opacity: 0 }, container);
  gsap.set(`[data-text-brush="${paintGroup}"]`, { opacity: 0, x: -32 });

  return container;
}

/**
 * Builds a synchronized letter-by-letter SVG stroke + moving brush timeline
 * for a given `PaintedText` group.
 */
function animatePaintedText(
  paintGroup,
  rootEl,
  { perLetterDuration = 0.14, letterStagger = 0.06, onComplete } = {}
) {
  const container = rootEl.querySelector(`[data-painted-text="${paintGroup}"]`);
  if (!container) return gsap.timeline();

  const tl = gsap.timeline({ onComplete });
  const letterGroups = gsap.utils.toArray('.painted-letter-group', container);
  const brushes = gsap.utils.toArray(
    `[data-text-brush="${paintGroup}"]`,
    container
  );

  const letterCount = letterGroups.length;
  const totalDrawTime =
    Math.max(0, letterCount - 1) * letterStagger + perLetterDuration;

  // Animate each letter's centerline mask strokes left-to-right, then reveal clean fill
  letterGroups.forEach((group, idx) => {
    const startAt = idx * letterStagger;
    const maskStrokes = container.querySelectorAll(
      `.letter-mask-stroke[data-letter-idx="${group.dataset.letterIdx}"]`
    );
    const cleanFill = group.querySelector('.letter-clean-fill');

    if (maskStrokes.length > 0) {
      tl.to(
        maskStrokes,
        {
          strokeDashoffset: 0,
          duration: perLetterDuration,
          ease: 'power2.inOut',
          stagger: 0.025,
        },
        startAt
      );
    }

    if (cleanFill) {
      tl.to(
        cleanFill,
        {
          opacity: 1,
          duration: 0.16,
          ease: 'power1.out',
        },
        startAt + perLetterDuration * 0.72
      );
    }
  });

  // Synchronize 1–3 brushes sweeping left-to-right without colliding
  const boxWidth = Math.max(140, container.getBoundingClientRect().width);
  const boxHeight = Math.max(36, container.getBoundingClientRect().height);

  brushes.forEach((brush, bIdx) => {
    const yLane =
      brushes.length === 1
        ? 0
        : (bIdx - (brushes.length - 1) / 2) * Math.min(28, boxHeight * 0.28);
    const startX = -Math.min(48, boxWidth * 0.12) + bIdx * 18;
    const endX = Math.max(40, boxWidth - 72 - bIdx * 16);
    const tiltStart = bIdx % 2 === 0 ? -12 : 8;
    const tiltEnd = bIdx % 2 === 0 ? 6 : -9;

    tl.fromTo(
      brush,
      {
        x: startX,
        y: yLane,
        rotation: tiltStart,
        opacity: 0,
      },
      {
        opacity: 0.95,
        duration: 0.18,
        ease: 'power1.out',
      },
      bIdx * 0.06
    )
      .to(
        brush,
        {
          x: endX,
          y: yLane + (bIdx % 2 === 0 ? -6 : 6),
          rotation: tiltEnd,
          duration: Math.max(0.45, totalDrawTime),
          ease: 'power1.inOut',
        },
        bIdx * 0.06
      )
      .to(
        brush,
        {
          opacity: 0,
          y: yLane + 14,
          duration: 0.24,
          ease: 'power1.in',
        },
        Math.max(0.3, totalDrawTime - 0.05)
      );
  });

  return tl;
}

/**
 * Creates and runs the Milestone 4 GSAP painting engine inside `rootEl`.
 */
export function createPaintingEngine(rootEl, { onProgress, reducedMotion }) {
  let ctx = null;
  let heroTl = null;
  let projectsTl = null;
  let floatTween = null;
  let completedSet = new Set();
  let heroActive = false;
  let projectsActive = false;
  let sectionsActive = 0;

  const isMobileViewport = () => window.innerWidth < 640;
  const getBrushCount = () => (isMobileViewport() ? 3 : 5);

  const emitProgress = () => {
    const activeBrushes =
      (heroActive ? getBrushCount() : 0) +
      (projectsActive ? (isMobileViewport() ? 2 : 3) : 0) +
      sectionsActive;

    onProgress({
      activeBrushes,
      completedLayers: completedSet.size,
      totalLayers: TOTAL_PAINT_LAYERS,
    });
  };

  const markLayer = (layerId) => {
    if (!completedSet.has(layerId)) {
      completedSet.add(layerId);
      emitProgress();
    }
  };

  const resetInstantReducedMotion = () => {
    completedSet = new Set(
      Array.from({ length: TOTAL_PAINT_LAYERS }, (_, i) => `layer-${i + 1}`)
    );
    heroActive = false;
    projectsActive = false;
    sectionsActive = 0;

    ctx = gsap.context(() => {
      gsap.set(
        [
          '.hero-nav',
          '[data-paint-reveal]',
          '.hero-info-item',
          '.hero-polaroid',
          '.portrait-color-layer',
          '.projects-bg-wash',
          '.project-card-item',
          '.about-line-reveal',
          '.about-photo-frame',
          '.skill-card-item',
          '.timeline-item',
          '.achievement-card',
          '.contact-card-item',
          '.footer-reveal-item',
          '.letter-clean-fill',
        ],
        {
          clearProps: 'clipPath,transform,opacity',
        }
      );
      gsap.set('.letter-clean-fill', { opacity: 1 });
      gsap.set(['.hero-brush', '.projects-brush', '[data-text-brush]'], {
        opacity: 0,
      });
      gsap.utils.toArray('.stat-count', rootEl).forEach((el) => {
        el.textContent = el.dataset.countTarget || '0';
      });
    }, rootEl);

    emitProgress();
  };

  const buildAnimations = () => {
    completedSet.clear();
    heroActive = false;
    projectsActive = false;
    sectionsActive = 0;
    emitProgress();

    if (reducedMotion) {
      resetInstantReducedMotion();
      return;
    }

    ctx = gsap.context(() => {
      const mobile = isMobileViewport();
      const spreadX = mobile ? 45 : 140;

      // Prevent FOUC before painting begins
      gsap.set('.hero-nav', { y: -12, opacity: 0 });
      gsap.set(
        [
          '[data-paint-reveal="role"]',
          '[data-paint-reveal="education"]',
          '[data-paint-reveal="badge"]',
          '[data-paint-reveal="cta"]',
          '[data-paint-reveal="project-title"]',
          '[data-paint-reveal="project-desc"]',
          '[data-paint-reveal="achievement-title"]',
          '.projects-bg-wash',
        ],
        { clipPath: CLIP_HIDDEN }
      );

      // Prep all letter-by-letter PaintedText headings
      [
        'hero-portfolio',
        'hero-name',
        'section-projects',
        'section-about',
        'section-skills',
        'section-journey',
        'section-education',
        'section-contact',
      ].forEach((group) => prepPaintedText(group, rootEl));

      gsap.set('.portrait-color-layer', { clipPath: CLIP_SKETCH_ONLY });
      gsap.set('.hero-polaroid', { y: -38, opacity: 0, scale: 1.04 });
      gsap.set('.hero-info-item', { y: 18, opacity: 0 });
      gsap.set('.project-card-item', { y: 24, opacity: 0 });
      gsap.set('.about-line-reveal', { y: 18, opacity: 0 });
      gsap.set('.about-photo-frame', { y: 22, opacity: 0 });
      gsap.set('.skill-card-item', { y: 22, opacity: 0 });
      gsap.set('.timeline-item', { y: 22, opacity: 0 });
      gsap.set('.achievement-card', { y: 22, opacity: 0 });
      gsap.set('.contact-card-item', { y: 20, opacity: 0 });
      gsap.set('.footer-reveal-item', { y: 24, opacity: 0 });

      prepStrokePath('.hero-paint-path, .hero-paint-path-accent', rootEl);
      prepStrokePath('.projects-sweep-path, .projects-sweep-accent', rootEl);
      prepStrokePath('.about-stroke-path', rootEl);

      gsap.utils.toArray('.stat-count', rootEl).forEach((el) => {
        el.textContent = '0';
      });

      gsap.set('.hero-brush-1', { x: -spreadX, y: -40, rotation: -18, opacity: 0 });
      gsap.set('.hero-brush-2', { x: spreadX, y: -24, rotation: 162, opacity: 0 });
      gsap.set('.hero-brush-3', { x: -30, y: -90, rotation: 24, opacity: 0 });
      gsap.set('.hero-brush-4', { x: -spreadX, y: 60, rotation: -12, opacity: 0 });
      gsap.set('.hero-brush-5', { x: spreadX, y: 70, rotation: 170, opacity: 0 });

      gsap.set('.projects-brush-1', { x: -120, y: -20, rotation: -14, opacity: 0 });
      gsap.set('.projects-brush-2', { x: 120, y: 20, rotation: 168, opacity: 0 });
      gsap.set('.projects-brush-3', { x: 60, y: -30, rotation: 155, opacity: 0 });

      // ============================================================
      // HERO PAINTING TIMELINE (WITH LETTER-BY-LETTER PORTFOLIO & NAME)
      // ============================================================
      heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onStart: () => {
          heroActive = true;
          emitProgress();
        },
        onComplete: () => {
          heroActive = false;
          emitProgress();
        },
      });

      // 1. Background & Nav appear
      heroTl
        .to('.hero-nav', {
          y: 0,
          opacity: 1,
          duration: 0.4,
          onComplete: () => markLayer('hero-bg'),
        })

        // 2. Ambient hero brushes enter
        .to(
          '.hero-brush',
          { opacity: 0.9, duration: 0.3, stagger: 0.04 },
          '-=0.15'
        )
        .to(
          '.hero-paint-path, .hero-paint-path-accent',
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: 'power2.inOut',
            stagger: 0.1,
          },
          '<'
        )

        // 3. PORTFOLIO: dramatic letter-by-letter painting
        .add(
          animatePaintedText('hero-portfolio', rootEl, {
            perLetterDuration: 0.17,
            letterStagger: 0.085,
            onComplete: () => markLayer('hero-wordmark'),
          }),
          '<'
        )

        // 4. RUBENDRAN P.: slightly quicker letter-by-letter painting
        .add(
          animatePaintedText('hero-name', rootEl, {
            perLetterDuration: 0.12,
            letterStagger: 0.055,
            onComplete: () => markLayer('hero-name'),
          }),
          '-=0.45'
        )

        // 5. Role, Education, Badge & See Projects CTA
        .to(
          '[data-paint-reveal="role"]',
          {
            clipPath: CLIP_REVEALED,
            duration: 0.45,
            onComplete: () => markLayer('hero-role'),
          },
          '-=0.4'
        )
        .to(
          [
            '[data-paint-reveal="education"]',
            '[data-paint-reveal="badge"]',
            '[data-paint-reveal="cta"]',
          ],
          {
            clipPath: CLIP_REVEALED,
            duration: 0.48,
            stagger: 0.07,
            onComplete: () => markLayer('hero-badge-cta'),
          },
          '-=0.25'
        )

        // 6. Achievement statistics + count-up
        .to(
          '.hero-info-item',
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.08,
            onStart: () => {
              gsap.utils.toArray('.stat-count', rootEl).forEach((el, idx) => {
                const target = Number(el.dataset.countTarget || 0);
                const counter = { value: 0 };
                gsap.to(counter, {
                  value: target,
                  duration: 1.0,
                  delay: idx * 0.08,
                  ease: 'power2.out',
                  onUpdate: () => {
                    el.textContent = Math.round(counter.value);
                  },
                });
              });
            },
            onComplete: () => markLayer('hero-stats'),
          },
          '-=0.35'
        )

        // 7. Polaroid drops into position (sketch visible first)
        .to(
          '.hero-polaroid',
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.25)',
            onComplete: () => {
              markLayer('hero-polaroid');
              floatTween = gsap.to('.hero-polaroid-float', {
                y: -7,
                duration: 3.2,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
              });
            },
          },
          '-=0.3'
        )

        // 8. Portrait sketch transitions into full-color photograph
        .to(
          '.hero-brush-1',
          {
            x: mobile ? 140 : 280,
            y: mobile ? 170 : 180,
            rotation: -14,
            duration: 0.4,
          },
          '-=0.15'
        )
        .to(
          '.portrait-color-layer',
          {
            clipPath: CLIP_FULL_COLOR,
            duration: 0.9,
            ease: 'power2.inOut',
            onComplete: () => markLayer('hero-color-reveal'),
          },
          '-=0.15'
        )
        .to(
          '.hero-brush-1',
          {
            x: mobile ? 240 : 460,
            y: mobile ? 260 : 290,
            rotation: 10,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(
          '.hero-brush',
          {
            opacity: 0,
            y: '+=22',
            duration: 0.4,
            stagger: 0.04,
          },
          '-=0.15'
        );

      // ============================================================
      // PROJECTS SECTION SCROLLTRIGGER (~80% viewport)
      // ============================================================
      projectsTl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onStart: () => {
          projectsActive = true;
          emitProgress();
        },
        onComplete: () => {
          projectsActive = false;
          emitProgress();
        },
      });

      projectsTl
        .to('.projects-brush', {
          opacity: 0.9,
          duration: 0.3,
          stagger: 0.06,
        })
        .to('.projects-brush-1', { x: -180, y: 18, rotation: -6, duration: 0.7 }, '<')
        .to('.projects-brush-2', { x: 180, y: -18, rotation: 176, duration: 0.7 }, '<')
        .to('.projects-brush-3', { x: -40, y: 24, rotation: 170, duration: 0.7 }, '<')
        .to(
          '.projects-sweep-path, .projects-sweep-accent',
          {
            strokeDashoffset: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: 0.1,
          },
          '<'
        )
        .to(
          '.projects-bg-wash',
          {
            clipPath: CLIP_REVEALED,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => markLayer('projects-bg'),
          },
          '<'
        )
        .add(
          animatePaintedText('section-projects', rootEl, {
            perLetterDuration: 0.09,
            letterStagger: 0.035,
            onComplete: () => markLayer('projects-heading'),
          }),
          '-=0.45'
        )
        .to(
          '.project-card-item',
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: {
              each: 0.1,
              onStart: function () {
                const card = this.targets()[0];
                const idx = Array.from(
                  rootEl.querySelectorAll('.project-card-item')
                ).indexOf(card);
                markLayer(`project-card-${idx + 1}`);
              },
            },
          },
          '-=0.35'
        )
        .to(
          '[data-paint-reveal="project-title"]',
          {
            clipPath: CLIP_REVEALED,
            duration: 0.45,
            stagger: 0.09,
          },
          '<+0.06'
        )
        .to(
          '[data-paint-reveal="project-desc"]',
          {
            clipPath: CLIP_REVEALED,
            duration: 0.4,
            stagger: 0.09,
          },
          '<+0.1'
        )
        .to(
          '.projects-brush',
          {
            opacity: 0,
            duration: 0.35,
            stagger: 0.05,
          },
          '-=0.15'
        );

      ScrollTrigger.create({
        trigger: '.projects-section',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          projectsTl?.play();
        },
      });

      const footerSection = rootEl.querySelector('.signature-footer');
      if (footerSection) {
        ScrollTrigger.create({
          trigger: footerSection,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            gsap.to('.footer-reveal-item', {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.12,
              ease: 'power3.out',
            });
          },
        });
      }

      // Subtle Hero & About scroll-linked parallax on tablet/desktop (disabled on small mobile)
      if (!mobile) {
        gsap.to('.hero-polaroid-parallax', {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        gsap.to('.hero-stroke-svg', {
          y: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        gsap.to('.about-photo-stroke', {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      }

      // ============================================================
      // ABOUT ME, TECHNICAL SKILLS, JOURNEY & CONTACT SCROLLTRIGGERS
      // ============================================================
      const aboutSection = rootEl.querySelector('.about-section');
      if (aboutSection) {
        ScrollTrigger.create({
          trigger: aboutSection,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            sectionsActive += isMobileViewport() ? 2 : 3;
            emitProgress();

            const aboutTl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () => {
                sectionsActive = Math.max(
                  0,
                  sectionsActive - (isMobileViewport() ? 2 : 3)
                );
                emitProgress();
              },
            });

            aboutTl
              .add(
                animatePaintedText('section-about', rootEl, {
                  perLetterDuration: 0.085,
                  letterStagger: 0.032,
                  onComplete: () => markLayer('section-about'),
                })
              )
              .to(
                '.about-line-reveal',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  stagger: 0.14,
                  onComplete: () => markLayer('about-intro'),
                },
                '-=0.35'
              )
              .to(
                '.about-stroke-path',
                {
                  strokeDashoffset: 0,
                  duration: 0.9,
                  ease: 'power2.inOut',
                },
                '<'
              )
              .to(
                '.about-photo-frame',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  onComplete: () => markLayer('about-photo'),
                },
                '-=0.55'
              );
          },
        });
      }

      const skillsBlock = rootEl.querySelector('.skills-block');
      if (skillsBlock) {
        ScrollTrigger.create({
          trigger: skillsBlock,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            sectionsActive += isMobileViewport() ? 2 : 3;
            emitProgress();

            const skillsTl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () => {
                sectionsActive = Math.max(
                  0,
                  sectionsActive - (isMobileViewport() ? 2 : 3)
                );
                emitProgress();
              },
            });

            skillsTl
              .add(
                animatePaintedText('section-skills', rootEl, {
                  perLetterDuration: 0.085,
                  letterStagger: 0.032,
                  onComplete: () => markLayer('section-skills'),
                })
              )
              .to(
                '.skill-card-item',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.45,
                  stagger: 0.08,
                  onComplete: () => markLayer('skills-cards'),
                },
                '-=0.3'
              );
          },
        });
      }

      const journeySection = rootEl.querySelector('.journey-section');
      if (journeySection) {
        ScrollTrigger.create({
          trigger: journeySection,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            sectionsActive += isMobileViewport() ? 2 : 3;
            emitProgress();

            const journeyTl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () => {
                sectionsActive = Math.max(
                  0,
                  sectionsActive - (isMobileViewport() ? 2 : 3)
                );
                emitProgress();
              },
            });

            journeyTl
              .add(
                animatePaintedText('section-journey', rootEl, {
                  perLetterDuration: 0.085,
                  letterStagger: 0.032,
                  onComplete: () => markLayer('section-journey'),
                })
              )
              .add(
                animatePaintedText('section-education', rootEl, {
                  perLetterDuration: 0.085,
                  letterStagger: 0.032,
                  onComplete: () => markLayer('section-education'),
                }),
                '<+0.15'
              )
              .to(
                '.timeline-item',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.12,
                  onComplete: () => markLayer('journey-timelines'),
                },
                '-=0.45'
              )
              .to(
                '.achievement-card',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  stagger: 0.14,
                  onComplete: () => markLayer('journey-achievement'),
                },
                '-=0.25'
              )
              .to(
                '[data-paint-reveal="achievement-title"]',
                {
                  clipPath: CLIP_REVEALED,
                  duration: 0.55,
                  stagger: 0.14,
                  ease: 'power2.out',
                },
                '<+0.1'
              );
          },
        });
      }

      const contactSection = rootEl.querySelector('.contact-section');
      if (contactSection) {
        ScrollTrigger.create({
          trigger: contactSection,
          start: 'top 84%',
          once: true,
          onEnter: () => {
            sectionsActive += isMobileViewport() ? 2 : 3;
            emitProgress();

            const contactTl = gsap.timeline({
              defaults: { ease: 'power3.out' },
              onComplete: () => {
                sectionsActive = Math.max(
                  0,
                  sectionsActive - (isMobileViewport() ? 2 : 3)
                );
                emitProgress();
              },
            });

            contactTl
              .add(
                animatePaintedText('section-contact', rootEl, {
                  perLetterDuration: 0.09,
                  letterStagger: 0.036,
                  onComplete: () => markLayer('section-contact'),
                })
              )
              .to(
                '.contact-card-item',
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.45,
                  stagger: 0.09,
                },
                '-=0.3'
              );
          },
        });
      }
    }, rootEl);
  };

  buildAnimations();

  let resizeTimer = null;
  const handleResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
  };
  window.addEventListener('resize', handleResize);

  const destroy = () => {
    clearTimeout(resizeTimer);
    window.removeEventListener('resize', handleResize);
    if (floatTween) {
      floatTween.kill();
      floatTween = null;
    }
    if (heroTl) {
      heroTl.kill();
      heroTl = null;
    }
    if (projectsTl) {
      projectsTl.kill();
      projectsTl = null;
    }
    if (ctx) {
      ctx.revert();
      ctx = null;
    }
  };

  const replay = () => {
    destroy();
    window.addEventListener('resize', handleResize);
    buildAnimations();
    ScrollTrigger.refresh();
  };

  return {
    destroy,
    replay,
  };
}
