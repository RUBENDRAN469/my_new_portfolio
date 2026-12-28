import { Paintbrush, RotateCcw } from 'lucide-react';

/**
 * Floating editorial progress bar displaying active brushes,
 * completed/total painting layers, progress indicator, and Replay control.
 */
export default function PaintProgressBar({
  activeBrushes = 0,
  completedLayers = 0,
  totalLayers = 18,
  reducedMotion = false,
  onReplay,
}) {
  const safeTotal = Math.max(1, totalLayers);
  const ratio = Math.min(1, Math.max(0, completedLayers / safeTotal));
  const isPainting = activeBrushes > 0;

  return (
    <aside
      aria-label="Painting animation progress"
      className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2"
    >
      <div className="flex items-center gap-3 rounded-full border border-[#790B13]/25 bg-[#FFF0DC]/95 px-3.5 py-2 shadow-[0_12px_32px_-10px_rgba(43,20,22,0.28)] backdrop-blur-md sm:gap-4 sm:px-4">
        {/* Brush activity indicator */}
        <div className="flex items-center gap-2">
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              isPainting
                ? 'bg-[#790B13] text-[#FFF0DC]'
                : 'bg-[#790B13]/12 text-[#790B13]'
            } transition-colors duration-300`}
            aria-hidden="true"
          >
            <Paintbrush className="h-3.5 w-3.5" />
          </span>

          <div className="flex flex-col leading-tight">
            <span className="text-[0.68rem] font-semibold tracking-[0.04em] text-[#2B1416] sm:text-[0.72rem]">
              {reducedMotion
                ? 'Reduced motion'
                : isPainting
                  ? `${activeBrushes} ${activeBrushes === 1 ? 'brush' : 'brushes'} painting`
                  : 'Canvas painted'}
            </span>
            <span className="text-[0.62rem] font-medium tabular-nums tracking-[0.06em] text-[#6E5552]">
              {completedLayers} / {totalLayers} layers
            </span>
          </div>
        </div>

        {/* GPU-accelerated progress bar */}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalLayers}
          aria-valuenow={completedLayers}
          aria-label="Painted layers progress"
          className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#2B1416]/12 xs:block sm:block sm:w-28"
        >
          <div
            className="h-full w-full origin-left rounded-full bg-[#790B13] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>

        {/* Replay button */}
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#790B13]/30 bg-[#790B13] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#FFF0DC] transition-all duration-200 hover:bg-[#5C080E] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>
    </aside>
  );
}
