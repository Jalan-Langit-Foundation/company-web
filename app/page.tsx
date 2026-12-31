import type { Metadata } from "next";
import {
  HeroSection,
  ImpactSnapshotSection,
  AboutTeaserSection,
  VisionMissionSection,
  LangitValuesSection,
  LatestNewsSection,
  FinalCtaSection,
} from "@/components/sections/home";
import { AboutProgramsSection } from "@/components/sections/home/about-programs-section";
import { Reveal } from "@/components/ui/reveal";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  // "absolute": template di layout tidak berlaku untuk halaman di segmen yang sama dengan layout root
  title: { absolute: `Tentang Kami | ${SITE_CONFIG.name}` },
};

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col">
      {/* Section 1 — Hero */}
      <HeroSection />

      {/* Section 2 — Impact Snapshot */}
      <Reveal>
        <ImpactSnapshotSection />
      </Reveal>

      {/* Section 3 — Tentang JLF */}
      <Reveal>
        <AboutTeaserSection />
      </Reveal>

      {/* Section 3a & 3b — Visi Misi & Nilai Inti L.A.N.G.I.T (Muncul saat Baca Selengkapnya diklik) */}
      <VisionMissionSection />
      <LangitValuesSection />

      {/* Section 3c — Program Kami */}
      <Reveal>
        <AboutProgramsSection />
      </Reveal>

      {/* Section 4 — Update JLF */}
      <Reveal>
        <LatestNewsSection />
      </Reveal>

      {/* Section 5 — Final CTA */}
      <Reveal>
        <FinalCtaSection />
      </Reveal>
    </main>
  );
}