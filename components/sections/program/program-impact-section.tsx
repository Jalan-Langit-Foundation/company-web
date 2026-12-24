import * as React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramImpactSectionProps {
  program: ProgramDetailContent;
}

export function ProgramImpactSection({ program }: ProgramImpactSectionProps) {
  const stats = program.impactStats?.stats ?? [];
  const { impactStory } = program;

  return (
    <>
      {stats.length > 0 && program.impactStats && (
        <section
          aria-label={`Capaian Dampak ${program.name}`}
          className="w-full bg-[#3C95C8] text-white py-10 sm:py-14"
        >
          <Container size="xl">
            <Reveal direction="up" delay={0}>
              <div className="max-w-2xl mb-6 sm:mb-8 space-y-1.5">
                <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white/85 font-['Poppins',sans-serif]">
                  {program.impactStats.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-['Poppins',sans-serif] leading-tight">
                  {program.impactStats.title}
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {stats.map((stat, idx) => (
                <Reveal key={idx} direction="up" delay={idx * 120}>
                  <div className="h-full rounded-2xl bg-white/12 border border-white/20 p-4 sm:p-6">
                    <div className="text-2xl sm:text-4xl font-extrabold font-['Poppins',sans-serif]">
                      {stat.value}
                      {stat.suffix && (
                        <span className="text-lg sm:text-xl ml-1 font-semibold">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/90 font-['Lato',sans-serif]">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section
        aria-label={`Kisah Dampak ${program.name}`}
        className="w-full bg-white py-10 sm:py-14 border-b border-slate-200/80"
      >
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal direction="up" delay={0} className="space-y-4">
                <div className="space-y-1.5">
                  {impactStory.eyebrow && (
                    <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#3C95C8] font-['Poppins',sans-serif]">
                      {impactStory.eyebrow}
                    </p>
                  )}
                  <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#2C2C2C] font-['Poppins',sans-serif] leading-tight tracking-tight">
                    Manfaat {program.name}
                    <span className="block text-[#3C95C8]">
                      bagi Pondok Pesantren
                    </span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#555555] font-['Lato',sans-serif] leading-relaxed">
                  {impactStory.paragraphs.join(" ")}
                </p>

                {impactStory.partnerTags && impactStory.partnerTags.length > 0 && (
                  <div className="pt-1">
                    <p className="text-xs font-semibold text-slate-500 font-['Poppins',sans-serif] mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#3C95C8]" />
                      Pondok Pesantren Mitra Penerima Manfaat:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {impactStory.partnerTags.map((partner) => (
                        <span
                          key={partner}
                          className="px-3 py-1 rounded-full bg-[#EAF5FB] text-[#3C95C8] text-xs font-semibold font-['Poppins',sans-serif]"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {impactStory.testimonial && (
                  <blockquote className="mt-3 p-4 rounded-2xl bg-[#FAFCFE] border-l-4 border-[#3C95C8]">
                    <p className="text-sm italic text-[#2C2C2C] font-['Lato',sans-serif]">
                      “{impactStory.testimonial.quote}”
                    </p>
                    <footer className="mt-1.5 text-xs font-semibold text-[#3C95C8] font-['Poppins',sans-serif]">
                      — {impactStory.testimonial.author},{" "}
                      {impactStory.testimonial.role}
                    </footer>
                  </blockquote>
                )}
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="up" delay={160}>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
                  <Image
                    src={impactStory.image}
                    alt={impactStory.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_40%]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}