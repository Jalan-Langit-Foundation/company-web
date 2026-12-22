"use client";

import * as React from "react";

export interface VectorMealBoxProps {
  isOpen?: boolean;
  animationDuration?: number;
  className?: string;
  showBrandBadge?: boolean;
  layer?: "all" | "back" | "front";
  strokeWidth?: number;
  isBouncing?: boolean;
  onClick?: () => void;
}

type Pt = [number, number];

const COS30 = Math.cos(Math.PI / 6);
const [X0, Y0, L, H, OVERHANG, RIM] = [200, 212, 128, 86, 5, 16];
const STROKE = "#0F172A";
const BLUE = "#3C95C8";

const iso = (x: number, y: number, z: number): Pt => [
  Math.round((X0 + (x - y) * COS30) * 10) / 10,
  Math.round((Y0 + (x + y) * 0.5 - z) * 10) / 10,
];

const pts = (...points: Pt[]) => points.map(([x, y]) => `${x},${y}`).join(" ");
const easeOutBack = (t: number) => 1 + 2.3 * Math.pow(t - 1, 3) + 1.3 * Math.pow(t - 1, 2);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useBoxProgress(isOpen: boolean, duration: number) {
  const [progress, setProgress] = React.useState(isOpen ? 1 : 0);
  const startVal = React.useRef(isOpen ? 1 : 0);

  React.useEffect(() => {
    let rafId = 0;
    let startTime: number | null = null;
    const target = isOpen ? 1 : 0;

    const tick = (now: number) => {
      startTime ??= now;
      const t = Math.min((now - startTime) / duration, 1);
      const eased = isOpen ? easeOutBack(t) : easeInOut(t);
      setProgress(startVal.current + (target - startVal.current) * eased);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(target);
        startVal.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, duration]);

  return Math.max(0, Math.min(1.12, progress));
}

function CateringBoxLid({ p, sw, showBrand }: { p: number; sw: number; showBrand: boolean }) {
  const angle = p * ((105 * Math.PI) / 180);
  const span = L + OVERHANG * 2;
  const xStart = -OVERHANG;
  const xEnd = L + OVERHANG;
  const yStart = -OVERHANG;

  const fy = yStart + span * Math.cos(angle);
  const fz = H + span * Math.sin(angle);
  const rdy = RIM * Math.sin(angle);
  const rdz = -RIM * Math.cos(angle);

  const [bR, bF, fR, fL] = [
    iso(xStart, yStart, H),
    iso(xEnd, yStart, H),
    iso(xStart, fy, fz),
    iso(xEnd, fy, fz),
  ];

  const [rbF, rfF, rfL] = [
    iso(xEnd, yStart + rdy, H + rdz),
    iso(xEnd, fy + rdy, fz + rdz),
    iso(xStart, fy + rdy, fz + rdz),
  ];

  const tabX1 = xStart + span * 0.28;
  const tabX2 = xStart + span * 0.72;
  const tabDip = RIM + 8;
  const tdy = tabDip * Math.sin(angle);
  const tdz = -tabDip * Math.cos(angle);

  const [tabTop1, tabTop2, tabBot2, tabBot1] = [
    iso(tabX1, fy + rdy, fz + rdz),
    iso(tabX2, fy + rdy, fz + rdz),
    iso(tabX2 - 4, fy + tdy, fz + tdz),
    iso(tabX1 + 4, fy + tdy, fz + tdz),
  ];

  const lidOpacity = Math.max(0, 1 - p * 2.2);

  return (
    <g stroke={STROKE} strokeLinejoin="round" strokeLinecap="round">
      <polygon points={pts(bR, bF, fL, fR)} fill={p > 0.15 ? "#F8FAFC" : "#FFF"} strokeWidth={sw} />

      {showBrand && lidOpacity > 0.02 && (
        <g opacity={lidOpacity} transform={`translate(${bR[0]}, ${bR[1]}) rotate(30) skewX(-30) scale(1, 0.866)`}>
          <image href="/images/brand/logo-bulat-biru.png" x="49" y="20" width="32" height="32" />
          <text
            x="65"
            y="67"
            textAnchor="middle"
            stroke="none"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="13.5"
            fontWeight="900"
            fill={BLUE}
            letterSpacing="0.8"
          >
            LANGIT BOX
          </text>
          <text
            x="65"
            y="79"
            textAnchor="middle"
            stroke="none"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="6.8"
            fontWeight="700"
            fill="#64748B"
            letterSpacing="1"
          >
            PANGAN &amp; NUTRISI
          </text>
        </g>
      )}

      <polygon points={pts(fR, fL, rfF, rfL)} fill="#FFF" strokeWidth={sw} />
      <polygon points={pts(tabTop1, tabTop2, tabBot2, tabBot1)} fill={BLUE} strokeWidth={3} />
      <polygon points={pts(bF, fL, rfF, rbF)} fill="#FFF" strokeWidth={sw} />
    </g>
  );
}

function FrontFoodIcons({ topLeft, topFront }: { topLeft: Pt; topFront: Pt }) {
  return (
    <g>
      <g transform={`matrix(0.866 0.5 0 1 ${topLeft[0]} ${topLeft[1]})`}>
        <circle cx="64" cy="54" r="16" fill="#EAF5FB" stroke={BLUE} strokeWidth="1.8" />
        <path
          d="M54,54 h20 c0,6 -4.5,10 -10,10 s-10,-4 -10,-10 Z M58,64 h12 M60,46 c0,-2 1.5,-2 1.5,-4 M64,45 c0,-2 1.5,-2 1.5,-4 M68,46 c0,-2 1.5,-2 1.5,-4"
          stroke={BLUE}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      <g transform={`matrix(0.866 -0.5 0 1 ${topFront[0]} ${topFront[1]})`}>
        <circle cx="64" cy="52" r="16" fill="#EAF5FB" stroke={BLUE} strokeWidth="1.8" />
        <path
          d="M58.5,43 v7 c0,1.6 1.2,2.6 2.5,2.6 v8.4 M56.5,43 v5 M60.5,43 v5 M68.5,43 c2.2,0 3.2,2.6 3.2,5.3 c0,2.1 -1.2,3.4 -3.2,3.4 v9.3 M68.5,43 v8.7"
          stroke={BLUE}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </g>
  );
}

export function VectorMealBox({
  isOpen = false,
  animationDuration = 550,
  className = "w-full max-w-[340px] h-auto",
  showBrandBadge = true,
  layer = "all",
  strokeWidth = 4.6,
  isBouncing = false,
  onClick,
}: VectorMealBoxProps) {
  const p = useBoxProgress(isOpen, animationDuration);

  const [tB, tR, tF, tL] = [iso(0, 0, H), iso(L, 0, H), iso(L, L, H), iso(0, L, H)];
  const [bB, bR, bF, bL] = [iso(0, 0, 0), iso(L, 0, 0), iso(L, L, 0), iso(0, L, 0)];

  const motionClass = `transition-transform duration-300 ease-out group-hover:-translate-y-2.5 ${
    isBouncing ? "animate-box-heavy-impact" : "animate-box-body-float"
  }`;

  return (
    <div onClick={onClick} className={`group/box relative select-none cursor-pointer aspect-[400/370] ${className}`}>
      {(layer === "all" || layer === "back") && (
        <svg viewBox="0 0 400 370" fill="none" className="w-full h-full absolute inset-0 z-10 overflow-visible" role="img" aria-label="Box Makanan Langit Box">
          <ellipse
            cx="200"
            cy="325"
            rx={116 + p * 12}
            ry={16 + p * 3}
            fill="#0F172A"
            opacity="0.14"
            className={`blur-md origin-[200px_325px] transition-all duration-300 group-hover:scale-90 ${
              isBouncing ? "animate-shadow-heavy-impact" : "animate-box-shadow-float"
            }`}
          />
          <g className={motionClass}>
            {p > 0.12 && <CateringBoxLid p={p} sw={strokeWidth} showBrand={showBrandBadge} />}
            {p > 0.02 && (
              <g stroke={STROKE} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round">
                <polygon points={pts(tB, tL, bL, bB)} fill="#F1F5F9" stroke="none" />
                <polygon points={pts(tB, tR, bR, bB)} fill="#E2E8F0" stroke="none" />
                <polygon points={pts(bB, bL, bF, bR)} fill="#CBD5E1" stroke="none" />
                <line x1={tB[0]} y1={tB[1]} x2={bB[0]} y2={bB[1]} />
                <polyline points={pts(tL, tB, tR)} fill="none" />
              </g>
            )}
          </g>
        </svg>
      )}

      {(layer === "all" || layer === "front") && (
        <svg viewBox="0 0 400 370" fill="none" className="w-full h-auto overflow-visible absolute inset-0 z-30 pointer-events-none" aria-hidden="true">
          <g className={motionClass}>
            <polygon points={pts(tL, tF, bF, bL)} fill="#FFF" />
            <polygon points={pts(tF, tR, bR, bF)} fill="#FFF" />
            {showBrandBadge && <FrontFoodIcons topLeft={tL} topFront={tF} />}
            <g stroke={STROKE} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" fill="none">
              <line x1={bL[0]} y1={bL[1]} x2={tL[0]} y2={tL[1]} />
              <line x1={bR[0]} y1={bR[1]} x2={tR[0]} y2={tR[1]} />
              <polyline points={pts(bL, bF, bR)} />
              <line x1={tF[0]} y1={tF[1]} x2={bF[0]} y2={bF[1]} />
              <polyline points={pts(tL, tF, tR)} />
            </g>
            {p <= 0.12 && <CateringBoxLid p={p} sw={strokeWidth} showBrand={showBrandBadge} />}
          </g>
        </svg>
      )}
    </div>
  );
}