import * as React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import type { ProgramDetailContent } from "@/content/program-details";

interface ProgramAboutSectionProps {
  program: ProgramDetailContent;
}

export function ProgramAboutSection({ program }: ProgramAboutSectionProps) {
  return (
    <section
      aria-label={`Tentang ${program.name}`}
      className="w-full bg-white py-10 sm:py-14 border-b border-slate-200/80"
    >
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <Image
                src={program.about.image}
                alt={program.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
            <SectionHeader
              eyebrow={program.about.eyebrow}
              headline={{
                prefix: "Mengenal",
                highlight: program.name,
              }}
            />
            <div className="space-y-3 text-sm sm:text-base text-[#555555] font-['Lato',sans-serif] leading-relaxed">
              {program.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}