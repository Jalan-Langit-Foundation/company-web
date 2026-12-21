import * as React from "react";
import Image from "next/image";
import { Handshake, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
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
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
            {program.hero.logo && (
              <div className="w-11 h-11 mb-3.5 rounded-full bg-white border border-slate-200/80 p-2 flex items-center justify-center shadow-xs">
                <Image
                  src={program.hero.logo}
                  alt={`Logo ${program.name}`}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
            )}

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#2C2C2C] font-['Poppins',sans-serif] tracking-tight leading-tight">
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
        </Container>
      </section>
    </>
  );
}