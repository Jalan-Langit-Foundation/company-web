"use client";

import * as React from "react";

export interface DoodleArrowHintProps {
  isOpen?: boolean;
  isVisible?: boolean;
  closedLabel?: string;
  openLabel?: string;
  className?: string;
  onClick?: () => void;
}

const HANDWRITING_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-caveat), 'Caveat', cursive, sans-serif",
  textShadow: "0 1px 2px rgba(255,255,255,0.8)",
};

export function DoodleArrowHint({
  isOpen = false,
  isVisible = true,
  closedLabel = "Coba klik kotaknya",
  openLabel = "Klik untuk menutup",
  className = "",
  onClick,
}: DoodleArrowHintProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = React.useState(false);
  const [animCycle, setAnimCycle] = React.useState(0);

  const label = isOpen ? openLabel : closedLabel;

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setAnimCycle((c) => c + 1);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!isVisible || !isInView) return;
    const timer = setInterval(() => setAnimCycle((c) => c + 1), 6500);
    return () => clearInterval(timer);
  }, [isVisible, isInView]);

  const labelEl = (
    <div className={`animate-doodle-text flex items-center gap-1.5 ${isOpen ? "-mt-1 pl-1" : "pl-4 sm:pl-6"}`}>
      <span
        className="font-handwriting text-xl sm:text-2xl text-[#3C95C8] font-bold tracking-wide drop-shadow-xs whitespace-nowrap"
        style={HANDWRITING_STYLE}
      >
        {label}
      </span>
    </div>
  );

  const arrowEl = (
    <svg
      viewBox="0 0 120 75"
      fill="none"
      className={`w-24 sm:w-32 h-auto overflow-visible ${!isOpen ? "-mt-0.5 sm:-mt-1" : ""}`}
      aria-hidden="true"
    >
      <path
        d={
          isOpen
            ? "M 18 65 C 24 46, 32 35, 46 40 C 60 46, 62 64, 48 66 C 36 68, 34 48, 52 32 C 70 16, 88 15, 106 12"
            : "M 112 18 C 90 15, 46 25, 14 52"
        }
        stroke="#3C95C8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw-line"
      />
      <path
        d={
          isOpen
            ? "M 22 64 C 27 48, 35 40, 45 44"
            : "M 116 26 C 96 22, 64 30, 36 45"
        }
        stroke="#3C95C8"
        strokeWidth={isOpen ? "1.8" : "2"}
        strokeLinecap="round"
        opacity="0.55"
        className="animate-draw-line"
      />
      <path
        d={isOpen ? "M 88 12 L 106 12 L 98 28" : "M 14 36 L 14 53 L 30 52"}
        stroke="#3C95C8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw-head"
      />
    </svg>
  );

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      aria-label={label}
      role="note"
      className={`relative select-none pointer-events-auto cursor-pointer group/hint transition-all duration-300 ease-out ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
      } ${className}`}
    >
      <div
        key={`${isOpen}-${isVisible}-${animCycle}`}
        className="animate-doodle-float flex flex-col items-start transition-transform duration-300 group-hover/hint:scale-105"
      >
        {isOpen ? (
          <>
            {arrowEl}
            {labelEl}
          </>
        ) : (
          <>
            {labelEl}
            {arrowEl}
          </>
        )}
      </div>
    </div>
  );
}