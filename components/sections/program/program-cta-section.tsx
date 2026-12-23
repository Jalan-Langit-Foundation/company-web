import * as React from "react";
import Image from "next/image";
import { Handshake, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramCtaSectionProps {
  program: ProgramDetailContent;
}

export function ProgramCtaSection({ program }: ProgramCtaSectionProps) {
  const collaborators = program.collaborators?.items ?? [];
  const words = program.closingCta.headline.trim().split(" ");
  const highlight = words.slice(-2).join(" ");
  const prefix = words.slice(0, -2).join(" ");

  return (
    <>
      {collaborators.length > 0 && program.collaborators && (
        <section
          aria-label="Mitra Kolaborator"
          className="w-full bg-[#FAFCFE] py-10 border-b border-slate-200/80"
        >
          <Container size="xl">
            <Reveal direction="up" delay={0}>
              <h3 className="text-center text-sm font-bold uppercase tracking-wider text-slate-500 font-['Poppins',sans-serif] mb-5">
                {program.collaborators.title}
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-6">
                {collaborators.map((collab) => (
                  <div
                    key={collab.name}
                    className="relative h-12 w-32 grayscale hover:grayscale-0 transition-all"
                  >
                    <Image
                      src={collab.logo}
                      alt={collab.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <section
        aria-label={`Ajakan Mendukung ${program.name}`}
        className="w-full bg-[#FAFCFE] py-12 sm:py-16 border-t border-slate-100 relative overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#EAF5FB]/70 rounded-full blur-3xl pointer-events-none" />

        <Container size="lg" className="relative z-10">
          <Reveal direction="up" delay={0}>
            <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
              <div className="relative mx-auto h-16 sm:h-20 w-60 sm:w-80 overflow-visible -mb-2 sm:-mb-3">
                <Image
                  src="/images/programs/langit-box/logo-lb-utama.webp"
                  alt={`Logo ${program.name}`}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-contain object-center scale-[2.2] pointer-events-none"
                  priority
                />
              </div>

              <h2 className="relative z-10 text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#2C2C2C] font-['Poppins',sans-serif] tracking-tight leading-tight">
                {prefix} <span className="text-[#3C95C8]">{highlight}</span>
              </h2>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#555555] font-['Lato',sans-serif] max-w-xl mx-auto leading-relaxed">
                {program.closingCta.description}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  href={program.closingCta.primaryCtaUrl}
                  external
                  leftIcon={<Heart className="w-4 h-4 fill-white" />}
                  className="w-full sm:w-auto px-6"
                >
                  {program.closingCta.primaryCtaLabel}
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  href={program.closingCta.secondaryCtaUrl}
                  leftIcon={<Handshake className="w-4 h-4 text-[#3C95C8]" />}
                  className="w-full sm:w-auto px-6"
                >
                  {program.closingCta.secondaryCtaLabel}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}