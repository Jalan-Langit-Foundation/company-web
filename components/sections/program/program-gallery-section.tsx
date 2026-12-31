"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramGallerySectionProps {
  program: ProgramDetailContent;
}

export function ProgramGallerySection({ program }: ProgramGallerySectionProps) {
  const photos = program.gallery.photos;
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const marqueeList = React.useMemo(() => {
    const validPhotos = photos.filter((photo) => photo.src);
    return [...validPhotos, ...validPhotos];
  }, [photos]);

  const closeModal = React.useCallback(() => setActiveIndex(null), []);

  const showPrev = React.useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = React.useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  React.useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  if (photos.length === 0) return null;

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      aria-label={`Dokumentasi ${program.name}`}
      className="w-full bg-white py-10 sm:py-14 border-b border-slate-200/80 overflow-hidden"
    >
      <Container size="xl">
        <SectionHeader
          eyebrow={program.gallery.eyebrow}
          headline={{
            prefix: "Dokumentasi",
            highlight: program.name,
          }}
          className="mb-5 sm:mb-7"
        />

        <div className="group/marquee w-full overflow-hidden py-1">
          <div className="flex items-center gap-3 sm:gap-4 animate-marquee-horizontal group-hover/marquee:[animation-play-state:paused] w-max">
            {marqueeList.map((photo, idx) => {
              const originalIndex = idx % photos.length;
              return (
                <button
                  key={`gallery-${photo.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(originalIndex)}
                  aria-label={`Perbesar foto: ${photo.alt}`}
                  className="group relative w-[260px] sm:w-[320px] lg:w-[360px] aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8] cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={idx < 2}
                  />
                  {photo.caption && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-white font-['Lato',sans-serif] line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {photo.caption}
                      </p>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Container>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex flex-col items-center"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup pratinjau foto"
              className="self-end mb-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold font-['Poppins',sans-serif] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              Tutup
            </button>

            <div className="relative w-full aspect-[16/10] max-h-[72vh] rounded-2xl overflow-hidden bg-slate-950 border border-white/15">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 text-center text-white/90 text-xs sm:text-sm font-['Lato',sans-serif]">
              <span>{activePhoto.caption || activePhoto.alt}</span>
              <span className="ml-2 text-white/60">
                ({activeIndex + 1} / {photos.length})
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}