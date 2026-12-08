import { useId, type SVGProps } from "react";
import { MacronO } from "./kaiso-word";

export type Suit = "sakura" | "matsu" | "momiji" | "tsuki" | "nami" | "kiku";

/** Carimbo hanko com borda irregular (filtro de turbulência). */
export function Hanko({ className, label = ["こ", "い", "こ", "い"], ...rest }: { className?: string; label?: string[] } & SVGProps<SVGSVGElement>) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" {...rest}>
      <defs>
        <filter id={`rough-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="4.5" />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`}>
        <rect x="6" y="6" width="108" height="108" rx="10" fill="var(--shu)" />
        <rect x="14" y="14" width="92" height="92" rx="5" fill="none" stroke="var(--washi)" strokeWidth="3.5" />
        <g fill="var(--washi)" fontFamily="var(--font-display)" fontSize="34" textAnchor="middle">
          <text x="82" y="54">{label[0]}</text>
          <text x="82" y="94">{label[1]}</text>
          <text x="40" y="54">{label[2]}</text>
          <text x="40" y="94">{label[3]}</text>
        </g>
      </g>
    </svg>
  );
}

/** Ícone puro em código SVG: sol vermelhão nascendo atrás do pico curvo do Monte Fuji. */
export function KaisoPeak({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 180 68" className={className} aria-hidden="true">
      <defs>
        <mask id={`peak-${id}`}>
          <rect width="180" height="68" fill="#fff" />
          <path d="M 6 64 Q 64 52 90 22 Q 116 52 174 64 L 174 68 L 6 68 Z" fill="#000" />
        </mask>
      </defs>
      <circle cx="90" cy="24" r="22" fill="var(--shu)" mask={`url(#peak-${id})`} />
      <path
        d="M 8 60 C 44 54 71 42 90 19 C 109 42 136 54 172 60 C 174 60.5 174 62.5 171 62.6 C 134 58 107 47 90 25 C 73 47 46 58 9 62.6 C 6 62.5 6 60.5 8 60 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Emblema circular completo em código SVG (círculo ensō + sol + Monte Fuji + KAISŌ). */
export function KaisoMark({ className, showWord = false }: { className?: string; showWord?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <defs>
        <mask id={`enso-peak-${id}`}>
          <rect width="160" height="160" fill="#fff" />
          <path d="M 24 94 Q 62 84 80 60 Q 98 84 136 94 L 136 120 L 24 120 Z" fill="#000" />
        </mask>
      </defs>
      {/* Traço circular ensō orgânico */}
      <path
        d="M 82 14 C 122 14 148 44 146 84 C 144 123 114 149 75 147 C 37 145 12 114 15 76 C 18 42 43 18 76 15 C 48 21 24 45 22 77 C 20 111 44 138 77 140 C 111 142 138 117 140 83 C 142 48 118 20 82 14 Z"
        fill="currentColor"
      />
      <circle cx="34" cy="130" r="4.5" fill="currentColor" />
      <circle cx="26" cy="120" r="2" fill="currentColor" />
      <circle cx="106" cy="12" r="2.2" fill="currentColor" />

      {/* Sol vermelhão recortado atrás do pico */}
      <circle cx="80" cy="60" r="19" fill="var(--shu)" mask={`url(#enso-peak-${id})`} />
      {/* Pico curvo do Monte Fuji */}
      <path
        d="M 30 92 C 52 88 68 78 80 59 C 92 78 108 88 130 92 C 132 92.4 132 94.2 130 94.5 C 107 91 90 81 80 64 C 70 81 53 91 30 94.5 C 28 94.2 28 92.4 30 92 Z"
        fill="currentColor"
      />
      {showWord && (
        <g fill="currentColor">
          <text
            x="80"
            y="119"
            textAnchor="middle"
            fontFamily="var(--font-display), sans-serif"
            fontSize="19"
            letterSpacing="1"
          >
            KAISO
          </text>
          <rect x="100" y="99" width="12" height="2.6" rx="1.2" />
        </g>
      )}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ""}`}>
      <KaisoPeak className="logo-peak" />
      <span className="logo-type">KAIS<MacronO /></span>
    </span>
  );
}

/** Faixa de ondas seigaiha. */
export function Seigaiha({ className, color = "currentColor", bg = "transparent" }: { className?: string; color?: string; bg?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} aria-hidden="true" preserveAspectRatio="none" width="100%" height="100%">
      <defs>
        <pattern id={`sg-${id}`} width="56" height="28" patternUnits="userSpaceOnUse">
          <rect width="56" height="28" fill={bg} />
          {[[0, 0], [56, 0], [28, 14], [0, 28], [56, 28]].map(([cx, cy], i) => (
            <g key={i} fill={bg === "transparent" ? "var(--sg-fill, #15110F)" : bg} stroke={color} strokeWidth="2">
              {[27, 20, 13, 6].map((r) => <circle key={r} cx={cx} cy={cy} r={r} />)}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#sg-${id})`} />
    </svg>
  );
}

/** Desenho do naipe (flor/elemento) que estampa cada carta. */
export function SuitArt({ suit, className }: { suit: Suit; className?: string }) {
  switch (suit) {
    case "sakura":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          <path d="M-10 170 C40 150 70 120 120 118 S190 90 215 60" stroke="var(--sumi)" strokeWidth="9" fill="none" strokeLinecap="round" />
          {[[60, 120, 1], [125, 105, 1.25], [170, 70, 0.9], [95, 70, 0.8], [30, 80, 0.7]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              {[0, 72, 144, 216, 288].map((r) => (
                <path key={r} d="M0 0 C-12 -10 -12 -28 0 -34 C12 -28 12 -10 0 0Z" transform={`rotate(${r})`} fill="var(--sakura)" stroke="var(--shu)" strokeWidth="1.5" />
              ))}
              <circle r="5" fill="var(--kin)" />
            </g>
          ))}
        </svg>
      );
    case "matsu":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          <path d="M95 200 C100 160 85 130 110 95 C120 80 105 60 112 40" stroke="var(--sumi)" strokeWidth="12" fill="none" strokeLinecap="round" />
          {[[60, 130, 1.1], [140, 95, 1], [80, 70, 0.9], [130, 40, 0.75]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-50 10 C-50 -10 -30 -18 -18 -12 C-12 -28 12 -28 18 -12 C30 -18 50 -10 50 10 Z" fill="var(--matsu)" />
              <path d="M-38 4 C-20 -4 20 -4 38 4" stroke="var(--washi)" strokeWidth="2" fill="none" opacity=".5" />
            </g>
          ))}
        </svg>
      );
    case "momiji":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          {[[60, 70, 0.9, -20], [135, 120, 1.1, 15], [70, 150, 0.7, 40], [150, 45, 0.6, -40]].map(([x, y, s, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
              <path d="M0 -45 L8 -20 L30 -32 L22 -8 L45 -5 L25 8 L32 25 L8 18 L4 45 L0 45 L-4 45 L-8 18 L-32 25 L-25 8 L-45 -5 L-22 -8 L-30 -32 L-8 -20 Z" fill={i % 2 ? "var(--shu)" : "var(--kin)"} />
              <path d="M0 -30 L0 60" stroke="var(--sumi)" strokeWidth="3" />
            </g>
          ))}
        </svg>
      );
    case "tsuki":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          <circle cx="100" cy="78" r="58" fill="var(--washi)" stroke="var(--sumi)" strokeWidth="3" />
          <path d="M0 200 C30 140 60 130 100 128 C140 130 170 140 200 200 Z" fill="var(--sumi)" />
          {Array.from({ length: 11 }).map((_, i) => (
            <path key={i} d={`M${10 + i * 18} 200 Q${20 + i * 18} 150 ${4 + i * 19} ${120 + (i % 3) * 8}`} stroke="var(--sumi)" strokeWidth="3" fill="none" />
          ))}
        </svg>
      );
    case "nami":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(${row % 2 ? -25 : 0} ${80 + row * 32})`}>
              {[0, 50, 100, 150, 200, 250].map((x) => (
                <g key={x} fill="var(--ai)" stroke="var(--washi)" strokeWidth="2.5">
                  <circle cx={x} cy="30" r="30" /><circle cx={x} cy="30" r="21" /><circle cx={x} cy="30" r="12" />
                </g>
              ))}
            </g>
          ))}
          <circle cx="150" cy="45" r="22" fill="var(--shu)" />
        </svg>
      );
    case "kiku":
      return (
        <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
          {[[100, 95, 1], [45, 150, 0.6], [160, 160, 0.55]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              {Array.from({ length: 16 }).map((_, k) => (
                <ellipse key={k} cx="0" cy="-34" rx="9" ry="30" transform={`rotate(${k * 22.5})`} fill="var(--kin)" stroke="var(--shu)" strokeWidth="1.5" />
              ))}
              <circle r="16" fill="var(--shu)" />
            </g>
          ))}
        </svg>
      );
  }
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "icon"} aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className ?? "icon"} aria-hidden="true">
      <path d="M6 11h20l-2 16H8z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11 11c0-6 10-6 10 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="18.5" r="3" fill="currentColor" />
    </svg>
  );
}

export function CloseIcon() {
  return <svg viewBox="0 0 24 24" className="icon" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>;
}

export function PlusIcon() {
  return <svg viewBox="0 0 24 24" className="icon" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></svg>;
}

export function MinusIcon() {
  return <svg viewBox="0 0 24 24" className="icon" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></svg>;
}

export function FlipIcon() {
  return <svg viewBox="0 0 24 24" className="icon" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 4v4h-4M4 20v-4h4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** Pincelada orgânica usada como sublinhado. */
export function Brush({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 30" className={className} preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 18 C60 6 120 10 170 12 S260 20 296 8 L294 16 C250 26 200 22 150 20 S50 22 6 26 Z" fill="currentColor" />
    </svg>
  );
}
