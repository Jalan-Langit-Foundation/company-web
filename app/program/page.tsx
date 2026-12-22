import type { Metadata } from "next";
import { ProgramsSection } from "@/components/sections/home";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Program",
  description:
    "Program sosial, pendidikan, kemanusiaan, dan pemberdayaan Jalan Langit Foundation.",
  alternates: { canonical: "/program" },
};

export default function ProgramPage() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <ProgramsSection />
      </Reveal>
    </main>
  );
}