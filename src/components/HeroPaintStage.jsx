import {
  BurgundyBrush,
  DarkBurgundyBrush,
  DarkInkBrush,
  DustyRoseBrush,
  TanBrush,
} from './PaintBrushes.jsx';

/**
 * Floating SVG paintbrushes & subtle organic brush-stroke trails
 * for the Hero section painting sequence.
 *
 * Desktop/Tablet: all 5 brushes participate.
 * Mobile (<640px): 3 brushes active (2 hidden via `hidden sm:block`)
 * to keep the viewport clean and unobstructed.
 */
export default function HeroPaintStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {/* Subtle organic SVG paint stroke behind PORTFOLIO wordmark */}
      <svg
        viewBox="0 0 1200 180"
        fill="none"
        className="hero-stroke-svg absolute top-6 left-1/2 w-[94%] max-w-[1280px] -translate-x-1/2 opacity-20 sm:top-8"
      >
        <path
          className="hero-paint-path"
          d="M36 94C210 56 420 122 612 88C804 54 986 116 1164 78"
          stroke="#790B13"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          className="hero-paint-path-accent"
          d="M110 124C310 102 520 138 760 112C940 94 1060 118 1130 102"
          stroke="#C48B86"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      {/* Brush 1: Burgundy — primary wordmark & portrait color reveal */}
      <div className="paint-brush-actor hero-brush hero-brush-1 absolute top-12 left-4 w-28 sm:top-16 sm:left-10 sm:w-36 lg:w-44">
        <BurgundyBrush />
      </div>

      {/* Brush 2: Dark Burgundy — sweeps name & role */}
      <div className="paint-brush-actor hero-brush hero-brush-2 absolute top-28 right-4 w-24 sm:top-32 sm:right-14 sm:w-32 lg:w-40">
        <DarkBurgundyBrush />
      </div>

      {/* Brush 3: Dusty Rose — sweeps accent & badge (hidden on narrow mobile) */}
      <div className="paint-brush-actor hero-brush hero-brush-3 hidden absolute top-44 left-1/3 w-28 sm:block sm:w-32 lg:w-36">
        <DustyRoseBrush />
      </div>

      {/* Brush 4: Tan — sweeps Polaroid & cream highlights */}
      <div className="paint-brush-actor hero-brush hero-brush-4 absolute bottom-28 left-6 w-24 sm:bottom-36 sm:left-16 sm:w-32 lg:w-36">
        <TanBrush />
      </div>

      {/* Brush 5: Dark Ink — sweeps achievement stats (hidden on narrow mobile) */}
      <div className="paint-brush-actor hero-brush hero-brush-5 hidden absolute bottom-24 right-8 w-28 sm:block sm:bottom-32 sm:right-16 sm:w-32 lg:w-40">
        <DarkInkBrush />
      </div>
    </div>
  );
}
