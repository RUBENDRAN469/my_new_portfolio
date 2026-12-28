/**
 * Editorial achievement indicator with a burgundy outline icon,
 * large Bebas Neue metric/headline, and crisp secondary label.
 * Supports GSAP count-up via `data-count-target` when `count` is provided.
 */
export default function AchievementStat({
  icon: Icon,
  count = null,
  suffix = '+',
  headline = null,
  label,
}) {
  return (
    <div className="hero-info-item group flex items-center gap-3.5 border-t border-[#2B1416]/14 pt-3.5 first:border-t-0 first:pt-0 lg:flex-row-reverse lg:border-t lg:first:border-t lg:pt-3.5">
      <div
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#790B13]/30 bg-[#FFF0DC]/70 text-[#790B13] transition-all duration-300 group-hover:border-[#790B13] group-hover:bg-[#790B13] group-hover:text-[#FFF0DC]"
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
      </div>

      <div className="min-w-0 flex-1 lg:text-right">
        <div className="font-display text-[2rem] leading-[0.9] tracking-[0.03em] text-[#2B1416] sm:text-[2.15rem]">
          {count !== null ? (
            <>
              <span
                className="stat-count text-[#790B13]"
                data-count-target={count}
              >
                {count}
              </span>
              <span className="text-[#790B13]">{suffix}</span>
            </>
          ) : (
            <span className="text-[#790B13]">{headline}</span>
          )}
        </div>
        <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#6E5552]">
          {label}
        </p>
      </div>
    </div>
  );
}
