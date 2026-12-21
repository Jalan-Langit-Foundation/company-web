import * as React from "react";
import Image from "next/image";
import { ArrowLeft, Handshake, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramHeroSectionProps {
  program: ProgramDetailContent;
}

export function ProgramHeroSection({ program }: ProgramHeroSectionProps) {
  const words = program.hero.headline.trim().split(" ");
  const highlight = words.slice(-2).join(" ");
  const prefix = words.slice(0, -2).join(" ");

  return (
    <section
      aria-label={`Hero ${program.name}`}
      className="w-full bg-[#FAFCFE] pt-6 pb-10 sm:pt-8 sm:pb-14 border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle Background Lighting Accent */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="relative z-10">
        <div className="mb-5 sm:mb-6">
          <Button
            variant="ghost"
            size="sm"
            href="/program"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            className="px-3 text-[#3C95C8] hover:bg-[#EAF5FB]"
          >
            Kembali ke Semua Program
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {program.hero.logo && (
                <div className="w-9 h-9 rounded-full bg-white border border-slate-200/90 p-1.5 flex items-center justify-center shadow-2xs shrink-0">
                  <Image
                    src={program.hero.logo}
                    alt={`Logo ${program.name}`}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
              )}
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5FB] text-[#3C95C8] text-xs font-semibold font-['Poppins',sans-serif]">
                {program.badge}
              </span>
              <span className="text-xs font-semibold text-[#3C95C8] font-['Poppins',sans-serif]">
                {program.hashtag}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#2C2C2C] font-['Poppins',sans-serif] leading-tight tracking-tight">
              {prefix} <span className="text-[#3C95C8]">{highlight}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#555555] font-['Lato',sans-serif] leading-relaxed max-w-xl">
              {program.hero.description}
            </p>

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
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm">
              <Image
                src={program.hero.image}
                alt={program.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-md bg-[#3C95C8] text-white text-xs font-semibold font-['Poppins',sans-serif] shadow-xs">
                {program.name}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}