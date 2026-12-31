import type { Metadata } from "next";
import { FinalCtaSection } from "@/components/sections/home";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Jalan Langit Foundation untuk donasi, kolaborasi, dan informasi program.",
  alternates: { canonical: "/kontak" },
};

export default function KontakPage() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <FinalCtaSection />
      </Reveal>
    </main>
  );
}