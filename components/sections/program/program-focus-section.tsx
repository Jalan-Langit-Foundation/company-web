"use client";

import * as React from "react";
import {
  Utensils,
  Package,
  Apple,
  Sparkles,
  BookOpen,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { VectorMealBox } from "@/components/ui/vector-meal-box";
import { DoodleArrowHint } from "@/components/ui/doodle-arrow-hint";
import type {
  ProgramDetailContent,
  ProgramFocusItem,
} from "@/content/program-details";

interface ProgramFocusSectionProps {
  focus: ProgramDetailContent["focus"];
}

type AnimState =
  | "idle-open"
  | "sucking"
  | "idle-closed"
  | "popping"
  | "expanding-space";

interface CardVector {
  dx: number;
  dy: number;
  scaleX: number;
  scaleY: number;
}

const FALLBACK_VECTOR: CardVector = {
  dx: 0,
  dy: 300,
  scaleX: 0.45,
  scaleY: 0.36,
};

const TIMING = {
  hintFade: 280,
  boxSlide: 600,
  flapOpen: 250,
  popCard: 1250,
  suckHit: 780,
  bounce: 680,
};

const ICON_MAP: Record<ProgramFocusItem["iconName"], LucideIcon> = {
  utensils: Utensils,
  package: Package,
  apple: Apple,
  sparkles: Sparkles,
  book: BookOpen,
  heart: Heart,
};

function useMealBoxDistribution(totalCards: number) {
  const [isBoxOpen, setIsBoxOpen] = React.useState(false);
  const [animState, setAnimState] = React.useState<AnimState>("idle-closed");
  const [vectors, setVectors] = React.useState<CardVector[]>([]);
  const [isHintVisible, setIsHintVisible] = React.useState(true);
  const [isBoxBouncing, setIsBoxBouncing] = React.useState(false);

  const boxRef = React.useRef<HTMLDivElement | null>(null);
  const slotRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const isBusyRef = React.useRef(false);

  const updateVectors = React.useCallback(() => {
    const boxRect = boxRef.current?.getBoundingClientRect();
    if (!boxRect) return;

    const mouthX = boxRect.left + boxRect.width * 0.48;
    const mouthY = boxRect.top + boxRect.height * 0.411;
    const targetSide = (boxRect.width * (190 / 400) * 0.88) / Math.SQRT2;

    setVectors((prev) =>
      Array.from({ length: totalCards }, (_, idx) => {
        const rect = slotRefs.current[idx]?.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0)
          return prev[idx] ?? FALLBACK_VECTOR;

        return {
          dx: Math.round(mouthX - (rect.left + rect.width / 2)),
          dy: Math.round(mouthY - (rect.top + rect.height / 2)),
          scaleX: Math.round((targetSide / rect.width) * 10000) / 10000,
          scaleY: Math.round((targetSide / rect.height) * 10000) / 10000,
        };
      })
    );
  }, [totalCards]);

  React.useEffect(() => {
    const timer = setTimeout(updateVectors, 60);
    window.addEventListener("resize", updateVectors);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateVectors);
    };
  }, [updateVectors]);

  const toggleBox = React.useCallback(() => {
    if (isBusyRef.current) return;
    isBusyRef.current = true;
    setIsHintVisible(false);

    const schedule = (fn: () => void, ms: number) => setTimeout(fn, ms);

    if (isBoxOpen) {
      const tSuck = TIMING.hintFade;
      const tHit = tSuck + TIMING.suckHit;
      const tSettle = tHit + TIMING.bounce;
      const tSlideUp = tSettle + 100;

      schedule(() => {
        updateVectors();
        setAnimState("sucking");
      }, tSuck);
      schedule(() => {
        setIsBoxBouncing(true);
        setIsBoxOpen(false);
      }, tHit);
      schedule(() => setIsBoxBouncing(false), tSettle);
      schedule(() => setAnimState("idle-closed"), tSlideUp);
      schedule(() => {
        isBusyRef.current = false;
        setIsHintVisible(true);
      }, tSlideUp + TIMING.boxSlide);
    } else {
      const tExpand = TIMING.hintFade;
      const tOpen = tExpand + TIMING.boxSlide;
      const tPop = tOpen + TIMING.flapOpen;
      const tDone = tPop + TIMING.popCard;

      schedule(() => setAnimState("expanding-space"), tExpand);
      schedule(() => setIsBoxOpen(true), tOpen);
      schedule(() => {
        updateVectors();
        setAnimState("popping");
      }, tPop);
      schedule(() => {
        setAnimState("idle-open");
        isBusyRef.current = false;
        updateVectors();
        setIsHintVisible(true);
      }, tDone);
    }
  }, [isBoxOpen, updateVectors]);

  return {
    boxRef,
    slotRefs,
    isBoxOpen,
    animState,
    vectors,
    isHintVisible,
    isBoxBouncing,
    toggleBox,
  };
}

function FocusProgramCard({ item }: { item: ProgramFocusItem }) {
  const Icon = ICON_MAP[item.iconName] ?? Package;

  return (
    <div className="group relative w-full h-full flex flex-col items-center text-center px-5 py-7 sm:py-8 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F0F8FC] via-white to-[#EAF5FB]/70 border border-[#D8ECF7] hover:border-[#3C95C8]/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(60,149,200,0.08)]">
      {/* Siluet ikon tipis di background (tanpa huruf) */}
      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className="absolute -right-6 -bottom-6 w-36 h-36 text-[#3C95C8] opacity-[0.07] pointer-events-none select-none transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
      />

      {/* Ikon utama */}
      <div className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 border border-[#D8ECF7] text-[#3C95C8] shadow-xs transition-transform duration-300 group-hover:scale-105">
        <Icon className="w-7 h-7 stroke-[1.75]" />
      </div>

      {/* Konten teks */}
      <div className="relative z-10 flex-1 flex flex-col items-center space-y-2">
        <h3 className="text-base font-bold text-[#2C2C2C] font-['Poppins',sans-serif]">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#555555] font-['Lato',sans-serif] leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function ProgramFocusSection({ focus }: ProgramFocusSectionProps) {
  const totalCards = focus.items.length;
  const {
    boxRef,
    slotRefs,
    isBoxOpen,
    animState,
    vectors,
    isHintVisible,
    isBoxBouncing,
    toggleBox,
  } = useMealBoxDistribution(totalCards);

  const isCollapsed = animState === "idle-closed";
  const isClipped =
    animState === "idle-closed" || animState === "expanding-space";

  return (
    <section
      aria-label="Fokus Penyaluran Program"
      className="w-full bg-[#FAFCFE] py-10 sm:py-14 lg:py-16 border-b border-slate-200/80"
    >
      <Container size="xl">
        <SectionHeader
          eyebrow={focus.eyebrow}
          headline={{ prefix: "Apa yang Kami", highlight: "Salurkan?" }}
          align="center"
          className="mb-8 sm:mb-10"
        />

        <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center">
          <div
            className={`w-full grid transition-[grid-template-rows,opacity] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative z-20 grid-rows-[1fr] opacity-100 ${
              isCollapsed
                ? "lg:grid-rows-[0fr] lg:opacity-0 lg:pointer-events-none"
                : "lg:grid-rows-[1fr] lg:opacity-100"
            }`}
          >
            <div
              className={`min-h-0 ${
                isClipped
                  ? "overflow-visible lg:overflow-hidden"
                  : "overflow-visible"
              }`}
            >
              <div className="pb-2 sm:pb-4 lg:pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
                {focus.items.map((item, idx) => {
                  const vec = vectors[idx] ?? FALLBACK_VECTOR;
                  const reverseIdx = Math.max(0, totalCards - 1 - idx);
                  const isSucking = animState === "sucking";
                  const isPopping = animState === "popping";

                  const animClass = isSucking
                    ? "animate-card-stack-suck max-lg:!transform-none max-lg:!opacity-100"
                    : isPopping
                      ? "animate-card-stack-pop max-lg:!transform-none max-lg:!opacity-100"
                      : isClipped
                        ? "max-lg:!opacity-100 max-lg:!pointer-events-auto max-lg:!visible max-lg:!block lg:opacity-0 lg:pointer-events-none lg:invisible"
                        : "";

                  const animStyle = {
                    "--dx": `${vec.dx}px`,
                    "--dy": `${vec.dy}px`,
                    "--scale-x": `${vec.scaleX}`,
                    "--scale-y": `${vec.scaleY}`,
                    "--stack-y": `${reverseIdx * -5}px`,
                    "--stack-z": `${idx * 4}px`,
                    zIndex: isSucking || isPopping ? 20 + idx : undefined,
                    animationDelay: isSucking
                      ? `${idx * 35}ms`
                      : isPopping
                        ? `${reverseIdx * 40}ms`
                        : undefined,
                  } as React.CSSProperties;

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        slotRefs.current[idx] = el;
                      }}
                      className="w-full relative flex"
                    >
                      <div
                        style={animStyle}
                        className={`w-full h-full flex max-lg:!transform-none max-lg:!opacity-100 ${animClass}`}
                      >
                        <FocusProgramCard item={item} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            ref={boxRef}
            onClick={toggleBox}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") &&
              (e.preventDefault(), toggleBox())
            }
            role="button"
            tabIndex={0}
            aria-label={
              isBoxOpen
                ? "Tutup box makanan Langit Box"
                : "Buka box makanan Langit Box"
            }
            className="hidden lg:flex relative flex-col items-center cursor-pointer group select-none"
          >
            <div className="relative w-[260px] sm:w-[300px]">
              <VectorMealBox
                isOpen={isBoxOpen}
                isBouncing={isBoxBouncing}
                layer="back"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 z-30 pointer-events-none">
                <VectorMealBox
                  isOpen={isBoxOpen}
                  isBouncing={isBoxBouncing}
                  layer="front"
                  className="w-full h-auto"
                />
              </div>

              <div
                className={`absolute z-40 animate-box-body-float transition-all duration-500 ease-out ${
                  isBoxOpen
                    ? "right-[72%] sm:right-full sm:mr-3 bottom-1 sm:bottom-4"
                    : "left-[75%] sm:left-full sm:ml-3 -top-2 sm:top-2"
                }`}
              >
                <DoodleArrowHint
                  isOpen={isBoxOpen}
                  isVisible={isHintVisible}
                  closedLabel="Coba klik box makanannya"
                  openLabel="Klik untuk menutup"
                  onClick={toggleBox}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}