/**
 * Five realistic miniature artist paintbrush SVG components.
 * Each brush features:
 *  - Turned wooden handle with highlight/grain
 *  - Brushed metallic ferrule with crimped bands
 *  - Detailed tapered bristles with individual hair strokes & paint-dipped tip
 *  - Unique paint color: Burgundy, Dark Burgundy, Dusty Rose, Tan, Dark Ink
 */

export const BRUSH_PALETTE = [
  {
    id: 'burgundy',
    name: 'Burgundy',
    paint: '#790B13',
    paintHighlight: '#A31B25',
    paintShadow: '#4E060B',
    handleBase: '#6B3E26',
    handleLight: '#8E583B',
    handleDark: '#472716',
  },
  {
    id: 'dark-burgundy',
    name: 'Dark Burgundy',
    paint: '#52070D',
    paintHighlight: '#790B13',
    paintShadow: '#330307',
    handleBase: '#56311F',
    handleLight: '#76462F',
    handleDark: '#3A1F12',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    paint: '#C48B86',
    paintHighlight: '#DCABA7',
    paintShadow: '#9A635E',
    handleBase: '#7D4E32',
    handleLight: '#9F6949',
    handleDark: '#55321E',
  },
  {
    id: 'tan',
    name: 'Tan',
    paint: '#C9A27A',
    paintHighlight: '#E0BE9B',
    paintShadow: '#9E7853',
    handleBase: '#70442B',
    handleLight: '#925D3F',
    handleDark: '#4C2B19',
  },
  {
    id: 'dark-ink',
    name: 'Dark Ink',
    paint: '#2B1416',
    paintHighlight: '#4E2A2D',
    paintShadow: '#16090A',
    handleBase: '#4A2C21',
    handleLight: '#6B4334',
    handleDark: '#2E1A13',
  },
];

export function PaintBrushSVG({
  variant = 'burgundy',
  className = '',
  style = undefined,
}) {
  const palette =
    BRUSH_PALETTE.find((item) => item.id === variant) || BRUSH_PALETTE[0];
  const uid = `brush-${palette.id}`;

  return (
    <svg
      viewBox="0 0 180 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible drop-shadow-[0_8px_14px_rgba(43,20,22,0.22)] ${className}`}
      style={style}
      aria-hidden="true"
    >
      <defs>
        {/* Wooden handle cylindrical shading */}
        <linearGradient id={`${uid}-wood`} x1="0" y1="12" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.handleLight} />
          <stop offset="35%" stopColor={palette.handleBase} />
          <stop offset="100%" stopColor={palette.handleDark} />
        </linearGradient>

        {/* Metallic ferrule shading */}
        <linearGradient id={`${uid}-ferrule`} x1="0" y1="13" x2="0" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5EFE6" />
          <stop offset="28%" stopColor="#C9BFA9" />
          <stop offset="68%" stopColor="#8E8473" />
          <stop offset="100%" stopColor="#5D5549" />
        </linearGradient>

        {/* Natural bristle base */}
        <linearGradient id={`${uid}-bristle`} x1="126" y1="22" x2="176" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6BFA2" />
          <stop offset="46%" stopColor="#E6D2B7" />
          <stop offset="62%" stopColor={palette.paint} />
          <stop offset="100%" stopColor={palette.paintShadow} />
        </linearGradient>
      </defs>

      {/* Turned wooden handle (left to right) */}
      <path
        d="M6 22C6 18.2 14 16.5 28 16.5C52 16.5 82 14.2 104 14.4L104 29.6C82 29.8 52 27.5 28 27.5C14 27.5 6 25.8 6 22Z"
        fill={`url(#${uid}-wood)`}
      />
      {/* Subtle wood specular highlight */}
      <path
        d="M14 19.3C36 18.6 74 16.8 102 16.9"
        stroke="rgba(255,240,220,0.28)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* End cap ring */}
      <ellipse cx="7.5" cy="22" rx="2.4" ry="3.8" fill={palette.handleDark} />

      {/* Metallic ferrule */}
      <path
        d="M103 14.1L132 13.3C133.2 13.3 134 14.2 134 15.4V28.6C134 29.8 133.2 30.7 132 30.7L103 29.9V14.1Z"
        fill={`url(#${uid}-ferrule)`}
      />
      {/* Ferrule crimp ridges */}
      <line x1="108" y1="14.2" x2="108" y2="29.8" stroke="#5D5549" strokeWidth="1" opacity="0.55" />
      <line x1="112" y1="14.1" x2="112" y2="29.9" stroke="#FFF9EE" strokeWidth="0.9" opacity="0.65" />
      <line x1="127" y1="13.5" x2="127" y2="30.5" stroke="#5D5549" strokeWidth="1" opacity="0.55" />

      {/* Detailed tapered bristles */}
      <path
        d="M134 13.8C144 13.2 156 14.6 168 18.8C173.5 20.7 177.2 21.6 178 22C177.2 22.5 173.5 23.4 168 25.2C156 29.4 144 30.8 134 30.2V13.8Z"
        fill={`url(#${uid}-bristle)`}
      />

      {/* Individual bristle hair lines for realism */}
      <path
        d="M135 16.5C146 16.2 157 17.5 169 20.2"
        stroke="rgba(43,20,22,0.22)"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M135 19.5C147 19.3 159 20 172 21.4"
        stroke="rgba(43,20,22,0.18)"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
      <path
        d="M135 22.2C148 22.1 160 22.2 174 22.1"
        stroke="rgba(43,20,22,0.2)"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
      <path
        d="M135 25.1C147 25.1 159 24.4 171 23.1"
        stroke="rgba(43,20,22,0.22)"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
      <path
        d="M135 27.8C146 27.9 156 26.8 167 24.2"
        stroke="rgba(43,20,22,0.2)"
        strokeWidth="0.8"
        strokeLinecap="round"
      />

      {/* Rich paint-loaded tip */}
      <path
        d="M153 15.2C160.5 16.4 166.8 18.4 171.8 20.1C175.4 21.3 177.8 21.8 178.4 22C177.8 22.3 175.4 22.8 171.8 24C166.8 25.7 160.5 27.6 153 28.8C155.4 25.4 155.4 18.6 153 15.2Z"
        fill={palette.paint}
      />
      {/* Wet paint sheen on bristle tip */}
      <path
        d="M158 18.2C164 19.2 169 20.3 174 21.5"
        stroke={palette.paintHighlight}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function BurgundyBrush(props) {
  return <PaintBrushSVG variant="burgundy" {...props} />;
}

export function DarkBurgundyBrush(props) {
  return <PaintBrushSVG variant="dark-burgundy" {...props} />;
}

export function DustyRoseBrush(props) {
  return <PaintBrushSVG variant="dusty-rose" {...props} />;
}

export function TanBrush(props) {
  return <PaintBrushSVG variant="tan" {...props} />;
}

export function DarkInkBrush(props) {
  return <PaintBrushSVG variant="dark-ink" {...props} />;
}
