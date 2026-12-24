"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { useHorizontalScroll } from "@/hooks";
import { COLLABORATION_DATA } from "@/content/homepage";

// Foto tiap jenis kolaborasi (foto dan alt text sama dengan slideshow sebelumnya)
const COLLABORATION_PHOTOS: Record<string, { src: string; alt: string }> = {
  "mitra-brand": {
    src: "/images/programs/zakat/zakat-07.webp",
    alt: "Kolaborasi Kemitraan & CSR Jalan Langit Foundation",
  },
  komunitas: {
    src: "/images/programs/serasi/serasi-07.webp",
    alt: "Gerakan Kolaborasi Bersama Komunitas",
  },
  relawan: {
    src: "/images/programs/langit-box/langit-box-01.webp",
    alt: "Aksi Nyata Relawan Jalan Langit Foundation",
  },
  magang: {
    src: "/images/programs/langit-scholarship/langit-scholarship-01.webp",
    alt: "Program Magang Berdampak & Talenta Muda",
  },
};

// Mobile: 1 pasang panah outline biru sejajar tengah foto (top-0 + aspect-video)
const MOBILE_ARROW_WRAPPER_CLASS_NAME =
  "sm:hidden pointer-events-none absolute top-0 left-0 right-0 aspect-video z-10 flex items-center justify-between px-2";

const MOBILE_ARROW_BUTTON_CLASS_NAME =
  "pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3C95C8] border-2 border-[#3C95C8] shadow-xs transition-colors hover:bg-[#EAF5FB] active:bg-[#d5ecf8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8]";

// Tablet & desktop: tombol outline bulat konsisten dengan tombol navigasi ber-border biru
const DESKTOP_ARROW_CLASS_NAME =
  "hidden sm:flex absolute top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-[#3C95C8] border-2 border-[#3C95C8] shadow-xs transition-all hover:bg-[#EAF5FB] active:bg-[#d5ecf8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8] focus-visible:ring-offset-2";

const LOOP_COPIES = 3;

export function CollaborationSection() {
  // Status buka/tutup deskripsi per kartu di desktop (default: tertutup)
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const { scrollRef: sliderRef } = useHorizontalScroll();

  const loopItems = React.useMemo(
    () =>
      Array.from({ length: LOOP_COPIES }, (_, copyIndex) =>
        COLLABORATION_DATA.items.map((item) => ({
          ...item,
          loopKey: `${copyIndex}-${item.id}`,
          domId: copyIndex === 1 ? item.id : undefined,
        }))
      ).flat(),
    []
  );

  const getSegmentWidth = React.useCallback((el: HTMLDivElement) => {
    const cards = el.querySelectorAll<HTMLElement>("article");
    const baseCount = COLLABORATION_DATA.items.length;
    if (cards.length < baseCount * LOOP_COPIES) return 0;

    const firstOfMiddle = cards[baseCount];
    const firstOfLast = cards[baseCount * 2];
    if (!firstOfMiddle || !firstOfLast) return 0;

    return firstOfLast.offsetLeft - firstOfMiddle.offsetLeft;
  }, []);

  const jumpWithoutSnap = React.useCallback(
    (el: HTMLDivElement, targetLeft: number) => {
      const prevSnap = el.style.scrollSnapType;
      const prevBehavior = el.style.scrollBehavior;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      el.scrollLeft = targetLeft;
      void el.offsetWidth;
      el.style.scrollBehavior = prevBehavior;
      el.style.scrollSnapType = prevSnap;
    },
    []
  );

  React.useLayoutEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const segmentWidth = getSegmentWidth(el);
    if (segmentWidth > 0) {
      jumpWithoutSnap(el, segmentWidth);
    }
  }, [getSegmentWidth, jumpWithoutSnap, sliderRef]);

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleScroll = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;

    const segmentWidth = getSegmentWidth(el);
    if (segmentWidth <= 0) return;

    const firstCard = el.querySelector<HTMLElement>("article");
    const gap = parseFloat(getComputedStyle(el).columnGap || "16") || 16;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.8;

    const maxSafeLeft = segmentWidth * 2 - el.clientWidth - step;
    const minSafeLeft = step;

    if (direction === "right" && el.scrollLeft >= maxSafeLeft) {
      jumpWithoutSnap(el, el.scrollLeft - segmentWidth);
    } else if (direction === "left" && el.scrollLeft <= minSafeLeft) {
      jumpWithoutSnap(el, el.scrollLeft + segmentWidth);
    }

    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="kolaborasi"
      aria-label="Kolaborasi Kebaikan Jalan Langit Foundation"
      className="w-full bg-[#FAFCFE] py-12 sm:py-20 lg:py-24 border-b border-slate-200/80 relative overflow-hidden scroll-mt-16"
    >
      <Container size="xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* SISI KIRI */}
          <div className="lg:col-span-5 lg:self-center flex flex-col gap-6 min-w-0">
            <div className="lg:hidden">
              <SectionHeader
                headline={COLLABORATION_DATA.headline}
                description={COLLABORATION_DATA.supportingCopy}
                align="center"
                multiline
              />
            </div>

            <div className="hidden lg:block">
              <SectionHeader
                headline={COLLABORATION_DATA.headline}
                description={COLLABORATION_DATA.supportingCopy}
                multiline
              />
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button
                variant="outline"
                size="md"
                href={COLLABORATION_DATA.globalCtas.primary.href}
                external
                className="font-bold border-[#3C95C8] text-[#3C95C8] hover:bg-[#EAF5FB] px-6"
              >
                Ajak Kolaborasi
              </Button>

              <Button
                variant="outline"
                size="md"
                href={COLLABORATION_DATA.globalCtas.secondary.href}
                external
                className="font-bold border-[#3C95C8] text-[#3C95C8] hover:bg-[#EAF5FB] px-6"
              >
                Gabung Kebaikan
              </Button>
            </div>
          </div>

          {/* SISI KANAN: SLIDER */}
          <div className="lg:col-span-7 min-w-0 relative">
            {/* Panah mobile sejajar tengah foto */}
            <div className={MOBILE_ARROW_WRAPPER_CLASS_NAME}>
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Lihat kolaborasi sebelumnya"
                className={MOBILE_ARROW_BUTTON_CLASS_NAME}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Lihat kolaborasi berikutnya"
                className={MOBILE_ARROW_BUTTON_CLASS_NAME}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Panah desktop kiri */}
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Lihat kolaborasi sebelumnya"
              className={`${DESKTOP_ARROW_CLASS_NAME} -left-5`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              ref={sliderRef}
              className="w-full min-w-0 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 items-stretch"
            >
              {loopItems.map((item) => {
                const photo = COLLABORATION_PHOTOS[item.id];
                const isOpen = Boolean(expanded[item.id]);

                return (
                  <article
                    key={item.loopKey}
                    id={item.domId}
                    aria-labelledby={`${item.loopKey}-title`}
                    className="group scroll-mt-24 w-[85%] sm:w-[calc(50%-0.625rem)] shrink-0 snap-start min-w-0 flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-slate-300/90 shadow-none hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all duration-300"
                  >
                    {photo && (
                      <div className="relative w-full aspect-video overflow-hidden bg-slate-900 shrink-0">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 360px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="p-4 sm:p-5 flex flex-col items-center text-center flex-1 min-w-0">
                      <h3
                        id={`${item.loopKey}-title`}
                        className="text-sm sm:text-[15px] font-bold text-[#2C2C2C] font-['Poppins',sans-serif] leading-snug"
                      >
                        {item.title}
                      </h3>

                      {/* Mobile: langsung terbuka; Desktop: toggle Selengkapnya/Tutup */}
                      <div
                        id={`${item.loopKey}-desc`}
                        className={`w-full grid sm:transition-[grid-template-rows] sm:duration-300 sm:ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[1fr] sm:grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-1.5 text-[11px] sm:text-xs text-[#555555] font-['Lato',sans-serif] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpanded(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`${item.loopKey}-desc`}
                        className="mt-2 hidden sm:inline-flex w-fit items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold text-[#3C95C8] hover:text-[#25729D] font-['Poppins',sans-serif] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8] rounded-sm"
                      >
                        <span>{isOpen ? "Tutup" : "Selengkapnya"}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div className="mt-auto pt-4 w-full">
                        <Button
                          variant="outline"
                          size="md"
                          href={item.ctaHref}
                          external
                          className="w-full justify-center font-bold border-[#3C95C8] text-[#3C95C8] hover:bg-[#EAF5FB] px-4 text-xs"
                        >
                          {item.ctaText}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Panah desktop kanan */}
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Lihat kolaborasi berikutnya"
              className={`${DESKTOP_ARROW_CLASS_NAME} -right-5`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}