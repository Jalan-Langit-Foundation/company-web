import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PROGRAMS_SECTION_DATA } from "@/content/homepage";
import { getProgramDetailBySlug } from "@/content/program-details";

const EXTERNAL_PROGRAM_LINKS: Record<string, string> = {
  qurma: "https://qurma.jalanlangitfoundation.id/",
  brb: "https://brb.jalanlangitfoundation.id/",
};

export function ProgramsSection() {
  return (
    <section
      id="program"
      aria-label="Program Kebaikan Jalan Langit Foundation"
      className="w-full bg-[#FAFCFE] py-12 sm:py-20 lg:py-24 border-b border-slate-200/80 relative overflow-hidden scroll-mt-16"
    >
      {/* Subtle Background Lighting Accent */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#EAF5FB]/60 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#EAF5FB]/60 rounded-full blur-3xl pointer-events-none -z-0" />

      <Container size="xl" className="relative z-10">
        {/* 1. SECTION HEADER */}
        <SectionHeader
          headline={PROGRAMS_SECTION_DATA.headline}
          description={PROGRAMS_SECTION_DATA.supportingCopy}
          multiline
          className="mb-8 sm:mb-12"
        />

        {/* =========================================================
2. RESPONSIVE PROGRAM CARDS GRID (semua program tampil)
- Mobile (< 640px): 1 kartu per baris
  - Tablet (640px - 1023px): 2 kartu per baris
  - Desktop (>= 1024px): 3 kartu per baris
               Tinggi kartu seragam dalam satu baris (items-stretch).
            ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {PROGRAMS_SECTION_DATA.programs.map((program) => {
            const hasDetailPage = Boolean(getProgramDetailBySlug(program.slug));
            const lowerSlug = program.slug.toLowerCase();
            const externalHref =
              EXTERNAL_PROGRAM_LINKS[lowerSlug] ||
              (lowerSlug.includes("qurma")
                ? EXTERNAL_PROGRAM_LINKS.qurma
                : lowerSlug.includes("brb")
                  ? EXTERNAL_PROGRAM_LINKS.brb
                  : undefined);
            const hasActionLink = hasDetailPage || Boolean(externalHref);
            const detailHref = `/program/${program.slug}`;
            const isLogoCard = lowerSlug === "brb" || lowerSlug.includes("brb");

            const cardBody = (
              <>
                {/* 16:9 Aspect Ratio Thumbnail Image */}
                <div className="relative w-full aspect-video overflow-hidden bg-slate-900 shrink-0">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      isLogoCard
                        ? "object-contain p-2 scale-125 bg-white transition-transform duration-500 group-hover:scale-[1.3]"
                        : "object-cover transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                  {!isLogoCard && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  )}

                  {/* Kategori Badge di Sudut Kiri Atas */}
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#3C95C8] text-white text-[11px] font-semibold font-['Poppins',sans-serif] shadow-xs z-[2]">
                    {program.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-1 bg-white">
                  <div className="space-y-2 flex-1 pb-4">
                    <h3 className="text-base font-bold text-[#2C2C2C] group-hover:text-[#3C95C8] font-['Poppins',sans-serif] leading-snug transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] font-['Lato',sans-serif] leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  {/* Hashtag & Link Detail di Bagian Bawah */}
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-[#3C95C8] font-semibold font-['Poppins',sans-serif]">
                    <span>{program.hashtag}</span>
                    {hasActionLink && (
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Detail
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            if (externalHref) {
              return (
                <a
                  key={program.id}
                  href={externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#3C95C8]/50 shadow-none hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1"
                >
                  {cardBody}
                </a>
              );
            }

            if (hasDetailPage) {
              return (
                <Link
                  key={program.id}
                  href={detailHref}
                  className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#3C95C8]/50 shadow-none hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1"
                >
                  {cardBody}
                </Link>
              );
            }

            return (
              <div
                key={program.id}
                className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-slate-300/90 shadow-none hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1"
              >
                {cardBody}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}