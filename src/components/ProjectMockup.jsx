/**
 * Original abstract interface mockups representing each project's category.
 * Designed in the portfolio's editorial palette without inventing fake screenshots.
 */
export default function ProjectMockup({ type, title }) {
  return (
    <div
      aria-label={`Abstract interface preview for ${title}`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#2B1416]/12 bg-[#2B1416] p-3 text-[#FFF0DC]"
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
      {/* Minimal browser top bar */}
      <div className="mb-2.5 flex items-center justify-between border-b border-[#FFF0DC]/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#C48B86]/80" />
          <span className="h-2 w-2 rounded-full bg-[#C9A27A]/80" />
          <span className="h-2 w-2 rounded-full bg-[#FFF0DC]/35" />
        </div>
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-[#FFF0DC]/45">
          Interface Preview
        </span>
      </div>

      {/* Category-specific abstract UI */}
      {type === 'ai-interview' && (
        <div className="grid h-[calc(100%-1.75rem)] grid-cols-[1.15fr_0.85fr] gap-2.5">
          <div className="flex flex-col justify-between rounded-md border border-[#FFF0DC]/10 bg-[#3B1D20] p-2.5">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-[#790B13] ring-2 ring-[#C48B86]/40" />
              <div className="space-y-1">
                <div className="h-1.5 w-16 rounded-full bg-[#FFF0DC]/70" />
                <div className="h-1 w-10 rounded-full bg-[#C48B86]/60" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#FFF0DC]/25" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#FFF0DC]/20" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-12 rounded-full bg-[#790B13]" />
              <span className="h-4 w-8 rounded-full border border-[#FFF0DC]/20" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-md border border-[#FFF0DC]/10 bg-[#FFF0DC]/8 p-2.5">
            <div className="h-1.5 w-12 rounded-full bg-[#C9A27A]/80" />
            <div className="flex items-end gap-1.5 pt-2">
              <span className="h-7 w-full rounded-t bg-[#C48B86]/55" />
              <span className="h-11 w-full rounded-t bg-[#790B13]" />
              <span className="h-9 w-full rounded-t bg-[#C9A27A]/75" />
              <span className="h-12 w-full rounded-t bg-[#FFF0DC]/75" />
            </div>
          </div>
        </div>
      )}

      {type === 'food-brand' && (
        <div className="grid h-[calc(100%-1.75rem)] grid-cols-[1fr_1fr] gap-2.5">
          <div className="flex flex-col justify-between rounded-md bg-[#FFF0DC] p-2.5 text-[#2B1416]">
            <div className="h-1.5 w-10 rounded-full bg-[#790B13]" />
            <div className="space-y-1.5">
              <div className="h-3 w-4/5 rounded-sm bg-[#2B1416]/85" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#6E5552]/55" />
            </div>
            <div className="h-4 w-14 rounded-full bg-[#790B13]" />
          </div>
          <div className="flex flex-col items-center justify-center rounded-md border border-[#C9A27A]/25 bg-[#3C1E20] p-2.5">
            <div className="h-14 w-14 rounded-full border-2 border-dashed border-[#C9A27A]/60 bg-[#790B13]/60" />
            <div className="mt-2 h-1.5 w-14 rounded-full bg-[#FFF0DC]/40" />
          </div>
        </div>
      )}

      {type === 'lifestyle-brand' && (
        <div className="flex h-[calc(100%-1.75rem)] flex-col justify-between rounded-md bg-gradient-to-br from-[#F7E5CE] to-[#E6C7A3] p-3 text-[#2B1416]">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-[#2B1416]/80" />
            <span className="h-3 w-3 rounded-full bg-[#790B13]" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-12 rounded bg-[#FFF0DC]/80 p-1.5">
              <div className="h-full w-full rounded-sm bg-[#C9A27A]/45" />
            </div>
            <div className="h-12 rounded bg-[#790B13]/85 p-1.5">
              <div className="h-full w-full rounded-sm bg-[#FFF0DC]/25" />
            </div>
            <div className="h-12 rounded bg-[#FFF0DC]/80 p-1.5">
              <div className="h-full w-full rounded-sm bg-[#C48B86]/50" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-20 rounded-full bg-[#2B1416]/55" />
            <div className="h-3.5 w-12 rounded-full bg-[#2B1416]" />
          </div>
        </div>
      )}

      {type === 'ai-education' && (
        <div className="grid h-[calc(100%-1.75rem)] grid-cols-[0.35fr_1fr] gap-2.5">
          <div className="flex flex-col gap-2 rounded-md bg-[#3B1D20] p-2">
            <div className="h-2 w-full rounded-full bg-[#790B13]" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#FFF0DC]/30" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#FFF0DC]/20" />
            <div className="h-1.5 w-5/6 rounded-full bg-[#FFF0DC]/20" />
          </div>
          <div className="flex flex-col justify-between rounded-md border border-[#FFF0DC]/10 bg-[#FFF0DC]/10 p-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded-full bg-[#FFF0DC]/75" />
              <span className="h-4 w-8 rounded-full bg-[#C48B86]/70" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-9 rounded bg-[#FFF0DC]/12 p-1.5">
                <div className="h-1.5 w-8 rounded-full bg-[#C9A27A]" />
              </div>
              <div className="h-9 rounded bg-[#790B13]/65 p-1.5">
                <div className="h-1.5 w-10 rounded-full bg-[#FFF0DC]/80" />
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'dev-repo' && (
        <div className="flex h-[calc(100%-1.75rem)] flex-col justify-between rounded-md border border-[#FFF0DC]/10 bg-[#1B0C0E] p-2.5 font-mono">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#790B13]" />
            <div className="h-1.5 w-24 rounded-full bg-[#FFF0DC]/65" />
          </div>
          <div className="space-y-1.5">
            <div className="flex gap-2">
              <span className="h-1.5 w-8 rounded-full bg-[#C48B86]/80" />
              <span className="h-1.5 w-24 rounded-full bg-[#FFF0DC]/35" />
            </div>
            <div className="flex gap-2 pl-3">
              <span className="h-1.5 w-12 rounded-full bg-[#C9A27A]/80" />
              <span className="h-1.5 w-16 rounded-full bg-[#FFF0DC]/25" />
            </div>
            <div className="flex gap-2 pl-3">
              <span className="h-1.5 w-16 rounded-full bg-[#790B13]" />
              <span className="h-1.5 w-10 rounded-full bg-[#FFF0DC]/30" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#FFF0DC]/10 pt-1.5">
            <span className="h-1.5 w-14 rounded-full bg-[#FFF0DC]/35" />
            <span className="h-1.5 w-8 rounded-full bg-[#C9A27A]/65" />
          </div>
        </div>
      )}

      {type === 'ecommerce' && (
        <div className="grid h-[calc(100%-1.75rem)] grid-cols-[1fr_1fr] gap-2.5">
          <div className="flex flex-col justify-between rounded-md bg-[#FFF0DC] p-2.5 text-[#2B1416]">
            <span className="h-1.5 w-12 rounded-full bg-[#790B13]" />
            <div className="mx-auto flex h-12 w-10 flex-col items-center justify-center rounded-md border border-[#2B1416]/15 bg-[#C9A27A]/35">
              <div className="h-2 w-6 rounded-t bg-[#2B1416]/75" />
              <div className="h-7 w-7 rounded-sm bg-[#790B13]/85" />
            </div>
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-10 rounded-full bg-[#2B1416]/60" />
              <span className="h-3.5 w-10 rounded-full bg-[#790B13]" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-md border border-[#FFF0DC]/12 bg-[#3B1D20] p-2.5">
            <div className="space-y-1.5">
              <div className="h-2 w-16 rounded-full bg-[#FFF0DC]/75" />
              <div className="h-1.5 w-12 rounded-full bg-[#C48B86]/70" />
            </div>
            <div className="space-y-1.5">
              <div className="h-4 w-full rounded bg-[#FFF0DC]/10" />
              <div className="h-4 w-full rounded bg-[#790B13]" />
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
