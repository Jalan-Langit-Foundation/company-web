"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

interface ProgramItem {
  name: string;
  href: string;
  image: string;
  isExternal?: boolean;
}

const PROGRAMS: ProgramItem[] = [
  {
    name: "Langit Box",
    href: "/program/langit-box",
    image: "/images/programs/langit-box/langit-box-01.webp",
  },
  {
    name: "QURMA",
    href: "https://qurma.jalanlangitfoundation.id/",
    image: "/images/programs/qurban/qurban-02.webp",
    isExternal: true,
  },
  {
    name: "Bukan Receh Biasa (BRB)",
    href: "https://brb.jalanlangitfoundation.id/",
    image: "/images/programs/brb/brb-01.webp",
    isExternal: true,
  },
  {
    name: "Langit Scholarship",
    href: "/program",
    image: "/images/programs/langit-scholarship/langit-scholarship-01.webp",
  },
  {
    name: "Hadiah Kebahagiaan",
    href: "/program",
    image: "/images/programs/hadiah-kebahagiaan/hadiah-kebahagiaan-01.webp",
  },
  {
    name: "SERASI",
    href: "/program",
    image: "/images/programs/serasi/serasi-07.webp",
  },
  {
    name: "Zakat",
    href: "/program",
    image: "/images/programs/zakat/zakat-07.webp",
  },
  {
    name: "Jalan Langit Peduli",
    href: "/program",
    image: "/images/programs/jalan-langit-peduli/jalan-langit-peduli-01.webp",
  },
  {
    name: "Ramadhan Bahagia",
    href: "/program",
    image: "/images/programs/ramadhan/ramadhan-03.webp",
  },
];

export function AboutProgramsSection() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 260;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="Program Kami"
      className="w-full bg-white py-16 sm:py-20 text-slate-900 relative overflow-hidden"
    >
      {/* Background gradasi cahaya biru lembut yang memudar mulus ke putih di atas & bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 60% at 0% 50%, rgba(186, 224, 245, 0.5) 0%, rgba(255, 255, 255, 0) 75%), radial-gradient(ellipse 40% 60% at 100% 50%, rgba(186, 224, 245, 0.5) 0%, rgba(255, 255, 255, 0) 75%)",
        }}
      />
      {/* Lapisan fade putih tipis di tepi atas dan bawah agar tidak ada garis potong */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
      />

      <Container size="xl" className="relative z-10">
        <Reveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Poppins',sans-serif] tracking-tight text-slate-900">
              Program <span className="text-[#3C95C8]">Kami</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-['Lato',sans-serif] leading-relaxed">
              Melalui berbagai program kebaikan, Jalan Langit Foundation
              berupaya menghadirkan manfaat nyata bagi seluruh masyarakat.
            </p>
          </div>
        </Reveal>

        <div className="relative flex items-center">
          {/* Tombol Kiri */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Geser ke kiri"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-[#3C95C8] text-[#3C95C8] shadow-sm hover:bg-[#3C95C8] hover:text-white transition-colors shrink-0 mr-4 z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* List Program */}
          <div
            ref={scrollRef}
            className="flex items-start gap-6 sm:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory py-3 px-2 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROGRAMS.map((program) => {
              const cardContent = (
                <>
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white ring-[3px] ring-[#3C95C8] shadow-md bg-white transition-all duration-300 group-hover:scale-105 group-hover:ring-[#2A78A6] group-hover:shadow-lg">
                    <Image
                      src={program.image}
                      alt={program.name}
                      fill
                      sizes="(max-width: 640px) 160px, 320px"
                      quality={90}
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <span className="mt-4 text-sm sm:text-base font-bold font-['Poppins',sans-serif] text-slate-800 group-hover:text-[#3C95C8] transition-colors">
                    {program.name}
                  </span>
                </>
              );

              if (program.isExternal) {
                return (
                  <a
                    key={program.name}
                    href={program.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center text-center shrink-0 snap-center w-40 sm:w-44 md:w-48 focus:outline-none"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link
                  key={program.name}
                  href={program.href}
                  className="group flex flex-col items-center text-center shrink-0 snap-center w-40 sm:w-44 md:w-48 focus:outline-none"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>

          {/* Tombol Kanan */}
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Geser ke kanan"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-[#3C95C8] text-[#3C95C8] shadow-sm hover:bg-[#3C95C8] hover:text-white transition-colors shrink-0 ml-4 z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </Container>
    </section>
  );
}

export default AboutProgramsSection;