import type { Metadata } from "next";
import {
  AboutTeaserSection,
  VisionMissionSection,
  LangitValuesSection,
} from "@/components/sections/home";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal Jalan Langit Foundation: profil, visi misi, dan nilai L.A.N.G.I.T.",
  alternates: { canonical: "/tentang-kami" },
};

export default function TentangKamiPage() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <AboutTeaserSection hideCta />
      </Reveal>
      <VisionMissionSection alwaysExpanded />
      <LangitValuesSection alwaysExpanded />
    </main>
  );
}