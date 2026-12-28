import { useId, useMemo } from 'react';
import strokeData from '../data/bebasStrokes.json';
import {
  BurgundyBrush,
  DarkBurgundyBrush,
  DarkInkBrush,
  DustyRoseBrush,
  TanBrush,
} from './PaintBrushes.jsx';

const BRUSH_MAP = {
  burgundy: BurgundyBrush,
  'dark-burgundy': DarkBurgundyBrush,
  'dusty-rose': DustyRoseBrush,
  tan: TanBrush,
  'dark-ink': DarkInkBrush,
};

/**
 * Renders Bebas Neue typography as individual SVG letters backed by
 * extracted centerline strokes (`bebasStrokes.json`), an SVG mask reveal,
 * clean vector fill finalization, semantic `sr-only` text, and synchronized
 * miniature SVG paintbrushes.
 */
export default function PaintedText({
  text,
  as: Tag = 'h2',
  id = undefined,
  paintGroup,
  color = '#2B1416',
  accentLastCharColor = null,
  letterSpacing = 2.6,
  brushes = ['burgundy'],
  className = '',
  svgClassName = '',
  preserveAspectRatio = 'xMinYMid meet',
}) {
  const uid = useId().replace(/:/g, '');

  const layout = useMemo(() => {
    const upper = text.toUpperCase();
    const glyphs = strokeData.glyphs;
    let cursorX = 0;
    const items = [];

    for (let i = 0; i < upper.length; i += 1) {
      const ch = upper[i];
      const g = glyphs[ch];
      if (!g) continue;

      const isLast = i === upper.length - 1;
      const charColor =
        isLast && accentLastCharColor ? accentLastCharColor : color;

      items.push({
        char: ch,
        index: i,
        x: cursorX,
        width: g.width,
        height: g.height,
        outlinePath: g.outlinePath,
        strokes: g.strokes,
        color: charColor,
        centerX: cursorX + g.width * 0.5,
      });

      cursorX += g.width + (ch === ' ' ? 0 : letterSpacing);
    }

    const totalWidth = Math.max(10, cursorX - letterSpacing);
    return { items, totalWidth, height: strokeData.viewBoxHeight };
  }, [text, color, accentLastCharColor, letterSpacing]);

  return (
    <Tag
      id={id}
      data-painted-text={paintGroup}
      className={`relative inline-block max-w-full ${className}`}
    >
      {/* Semantic HTML text for screen readers & accessibility */}
      <span className="sr-only">{text}</span>

      {/* Vector letter-by-letter SVG stage */}
      <svg
        viewBox={`0 0 ${layout.totalWidth} ${layout.height}`}
        preserveAspectRatio={preserveAspectRatio}
        fill="none"
        aria-hidden="true"
        className={`block h-auto max-w-full overflow-visible ${svgClassName}`}
      >
        <defs>
          {layout.items.map((item) => {
            if (!item.outlinePath) return null;
            const maskId = `mask-${uid}-${item.index}`;
            return (
              <mask
                key={maskId}
                id={maskId}
                maskUnits="userSpaceOnUse"
                x={item.x - 12}
                y={-12}
                width={item.width + 24}
                height={item.height + 24}
              >
                <rect
                  x={item.x - 12}
                  y={-12}
                  width={item.width + 24}
                  height={item.height + 24}
                  fill="black"
                />
                <g transform={`translate(${item.x}, 0)`}>
                  {item.strokes.map((stroke, sIdx) => (
                    <path
                      key={sIdx}
                      d={stroke.d}
                      className="letter-mask-stroke"
                      data-letter-idx={item.index}
                      stroke="white"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  ))}
                </g>
              </mask>
            );
          })}
        </defs>

        {layout.items.map((item) => {
          if (!item.outlinePath) return null;
          const maskId = `mask-${uid}-${item.index}`;
          return (
            <g
              key={item.index}
              transform={`translate(${item.x}, 0)`}
              className="painted-letter-group"
              data-letter-idx={item.index}
              data-center-x={item.centerX}
              data-total-width={layout.totalWidth}
            >
              {/* Progressive brush-masked glyph reveal */}
              <path
                d={item.outlinePath}
                fill={item.color}
                mask={`url(#${maskId})`}
                className="letter-masked-fill"
              />

              {/* Crisp final vector glyph after painting completes */}
              <path
                d={item.outlinePath}
                fill={item.color}
                className="letter-clean-fill"
              />
            </g>
          );
        })}
      </svg>

      {/* Local synchronized SVG paintbrushes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 overflow-visible"
      >
        {brushes.map((variant, idx) => {
          const BrushComp = BRUSH_MAP[variant] || BurgundyBrush;
          return (
            <div
              key={`${variant}-${idx}`}
              data-text-brush={paintGroup}
              data-brush-idx={idx}
              className={`paint-brush-actor absolute top-1/2 left-0 w-20 -translate-y-1/2 sm:w-28 lg:w-32 ${
                idx >= 2 ? 'hidden sm:block' : ''
              }`}
            >
              <BrushComp />
            </div>
          );
        })}
      </div>
    </Tag>
  );
}
