import { User } from 'lucide-react';

/**
 * Tilted cream Polaroid portrait frame for the hero section.
 *
 * Layering:
 *   - Base layer: `[data-portrait-layer="photo"]` (unfiltered full-color portrait)
 *   - Sketch layer: `[data-portrait-layer="sketch"]` (grayscale ink-sketch treatment
 *     that wipes away via clip-path during the paintbrush reveal)
 */
export default function PolaroidPortrait({
  src = null,
  alt = 'Official portrait of Rubendran P.',
}) {
  return (
    <figure className="hero-polaroid relative mx-auto w-full max-w-[255px] sm:max-w-[320px] md:max-w-[305px] lg:max-w-[290px] xl:max-w-[325px] 2xl:max-w-[365px]">
      {/* Realistic beige masking tape at the top */}
      <div
        aria-hidden="true"
        className="polaroid-tape pointer-events-none absolute -top-4 left-1/2 z-20 h-9 w-28 -translate-x-1/2 sm:-top-[1.15rem] sm:h-10 sm:w-32"
      />

      {/* Premium cream Polaroid frame */}
      <div className="polaroid-card relative z-10 rounded-[3px] p-3 pb-12 sm:p-3.5 sm:pb-14">
        {/* Stage container for sketch-to-color paintbrush transition */}
        <div
          data-portrait-stage="true"
          className="portrait-placeholder-surface relative aspect-[4/5] w-full overflow-hidden rounded-[1px] border border-[#2B1416]/12 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)]"
        >
          {src ? (
            <>
              {/* Sketch overlay (starts visible, wiped away to reveal full-color photo) */}
              <picture className="pointer-events-none absolute inset-0 z-10 block h-full w-full">
                <source srcSet="/images/rubendran-portrait.webp" type="image/webp" />
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  width="900"
                  height="900"
                  data-portrait-layer="sketch"
                  draggable={false}
                  className="portrait-sketch-layer block h-full w-full select-none object-cover object-top"
                />
              </picture>

              {/* Full-color photograph */}
              <picture className="relative z-20 block h-full w-full">
                <source srcSet="/images/rubendran-portrait.webp" type="image/webp" />
                <img
                  src={src}
                  alt={alt}
                  width="900"
                  height="900"
                  fetchPriority="high"
                  data-portrait-layer="photo"
                  draggable={false}
                  className="portrait-color-layer block h-full w-full select-none object-cover object-top"
                />
              </picture>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-between px-6 py-8 text-center">
              <div className="flex w-full items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#6E5552]/80">
                <span>Portrait</span>
                <span>01 / 01</span>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#790B13]/40 bg-[#FFF0DC]/60 sm:h-28 sm:w-28">
                  <User
                    className="h-11 w-11 text-[#790B13]/55 sm:h-12 sm:w-12"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-2xl tracking-[0.08em] text-[#2B1416]/85">
                    RP
                  </p>
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6E5552]">
                    Portrait Slot
                  </p>
                </div>
              </div>

              <div className="h-px w-12 bg-[#790B13]/30" aria-hidden="true" />
            </div>
          )}

          {/* Subtle archival corner ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 z-30 h-2.5 w-2.5 border-t border-l border-[#FFF0DC]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 z-30 h-2.5 w-2.5 border-r border-b border-[#FFF0DC]/45"
          />
        </div>

        {/* Classic Polaroid caption chin */}
        <figcaption className="mt-3 flex items-center justify-between px-1 sm:mt-4">
          <span className="font-display text-base tracking-[0.1em] text-[#2B1416]/85 sm:text-lg">
            RUBENDRAN P.
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#6E5552]">
            2026
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
