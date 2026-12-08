import type { Metadata } from "next";
import { CollaborationSection } from "@/components/sections/home";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Kolaborasi",
  description:
    "Bergabung dan berkolaborasi bersama Jalan Langit Foundation untuk menebar manfaat.",
  alternates: { canonical: "/kolaborasi" },
};

export default function KolaborasiPage() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <CollaborationSection />
      </Reveal>
    </main>
  );
}