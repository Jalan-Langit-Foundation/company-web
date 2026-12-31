"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Handshake, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { useAutoPlay } from "@/hooks";
import { cn } from "@/lib/utils";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramHeroSectionProps {
  program: ProgramDetailContent;
}

interface HeroSlide {
  src: string;
  alt: string;
}

export function ProgramHeroSection({ program }: ProgramHeroSectionProps) {
  const words = program.hero.headline.trim().split(" ");
  const highlight = words.slice(-4).join(" ");
  const prefix = words.slice(0, -4).join(" ");

  const slides: HeroSlide[] = React.useMemo(() => {
    const focusSlides = program.focus.items
      .filter((item): item is typeof item & { image: string } =>
        Boolean(item.image)
      )
      .map((item) => ({
        src: item.image,
        alt: `${item.title} — ${program.name} Jalan Langit Foundation`,
      }));

    if (focusSlides.length > 0) {
      return focusSlides;
    }

    return [
      {
        src: program.hero.image,
        alt: program.hero.imageAlt,
      },
    ];
  }, [program]);

  const { currentIndex: currentSlideIndex } = useAutoPlay({
    totalItems: slides.length,
    intervalMs: 3000,
  });

  const [prevSlideIndex, setPrevSlideIndex] = React.useState(0);
  const lastIndexRef = React.useRef(0);

  React.useEffect(() => {
    if (lastIndexRef.current !== currentSlideIndex) {
      setPrevSlideIndex(lastIndexRef.current);
      lastIndexRef.current = currentSlideIndex;
    }
  }, [currentSlideIndex]);

  return (
    <section
      aria-label={`Hero ${program.name}`}
      className="w-full bg-[#FAFCFE] py-8 sm:py-10 lg:py-12 border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle Background Lighting Accent */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="relative z-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Reveal direction="up" delay={0}>
              <div className="relative">
                <div className="relative flex items-center gap-3 xl:block">
                  <Link
                    href="/program"
                    aria-label="Kembali ke Semua Program"
                    className="hidden xl:inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[#3C95C8] text-[#3C95C8] bg-white/80 hover:bg-[#EAF5FB] transition-colors shrink-0 z-10 xl:absolute xl:-left-16 xl:top-1/2 xl:-translate-y-1/2"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[2.25]" />
                  </Link>

                  <div className="relative h-16 sm:h-20 w-60 sm:w-80 overflow-visible -ml-3 sm:-ml-5">
                    <Image
                      src="/images/programs/langit-box/logo-lb-utama.webp"
                      alt={`Logo ${program.name}`}
                      fill
                      sizes="(max-width: 640px) 240px, 320px"
                      className="object-contain object-left scale-[2.2] origin-left pointer-events-none"
                      priority
                    />
                  </div>
                </div>

                <h1 className="relative z-10 -mt-4 sm:-mt-5 text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#2C2C2C] font-['Poppins',sans-serif] leading-tight tracking-tight">
                  {prefix} <span className="text-[#3C95C8]">{highlight}</span>
                </h1>
              </div>
            </Reveal>

            <Reveal direction="up" delay={140}>
              <p className="text-sm sm:text-base text-[#555555] font-['Lato',sans-serif] leading-relaxed max-w-xl">
                {program.hero.description}
              </p>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  href={program.hero.primaryCtaUrl}
                  external
                  leftIcon={<Heart className="w-4 h-4 fill-white" />}
                  className="w-full sm:w-auto px-6"
                >
                  {program.hero.primaryCtaLabel}
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  href={program.hero.secondaryCtaUrl}
                  leftIcon={<Handshake className="w-4 h-4 text-[#3C95C8]" />}
                  className="w-full sm:w-auto px-6"
                >
                  {program.hero.secondaryCtaLabel}
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="up" delay={180}>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm">
                {slides.map((slide, index) => {
                  const isActive = index === currentSlideIndex;
                  const isPrev =
                    index === prevSlideIndex && prevSlideIndex !== currentSlideIndex;

                  return (
                    <div
                      key={`${slide.src}-${index}`}
                      aria-hidden={!isActive}
                      className={cn(
                        "absolute inset-0",
                        isActive
                          ? "opacity-100 z-10 transition-opacity duration-700 ease-in-out"
                          : isPrev
                            ? "opacity-100 z-0"
                            : "opacity-0 -z-10 pointer-events-none"
                      )}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center"
                      />
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}