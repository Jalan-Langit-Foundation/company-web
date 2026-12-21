import * as React from "react";
import Image from "next/image";
import {
  Apple,
  BookOpen,
  Heart,
  Package,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import type {
  ProgramDetailContent,
  ProgramFocusItem,
} from "@/content/program-details";

interface ProgramFocusSectionProps {
  focus: ProgramDetailContent["focus"];
}

const FOCUS_ICONS: Record<ProgramFocusItem["iconName"], typeof Heart> = {
  utensils: Utensils,
  package: Package,
  apple: Apple,
  sparkles: Sparkles,
  book: BookOpen,
  heart: Heart,
};

export function ProgramFocusSection({ focus }: ProgramFocusSectionProps) {
  return (
    <section
      aria-label="Fokus Penyaluran Program"
      className="w-full bg-[#FAFCFE] py-10 sm:py-14 border-b border-slate-200/80"
    >
      <Container size="xl">
        <SectionHeader
          eyebrow={focus.eyebrow}
          headline={{
            prefix: "Apa yang Kami",
            highlight: "Salurkan?",
          }}
          className="mb-6 sm:mb-8"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {focus.items.map((item, idx) => {
            const Icon = FOCUS_ICONS[item.iconName] ?? Heart;
            return (
              <div
                key={idx}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-slate-300/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)]"
              >
                {item.image && (
                  <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#EAF5FB] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#3C95C8]" />
                  </div>
                  <h3 className="text-base font-bold text-[#2C2C2C] font-['Poppins',sans-serif]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] font-['Lato',sans-serif] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}