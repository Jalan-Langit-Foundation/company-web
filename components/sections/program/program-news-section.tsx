import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import type { ProgramDetailContent } from "@/content/program-details";
import type { NewsItem } from "@/lib/domain/news";

interface ProgramNewsSectionProps {
  program: ProgramDetailContent;
  relatedNews: NewsItem[];
}

export function ProgramNewsSection({
  program,
  relatedNews,
}: ProgramNewsSectionProps) {
  const fallbackItems: NewsItem[] = program.news.fallbackItems.map(
    (item, idx) => ({
      id: item.id || `program-news-${idx}`,
      title: item.title,
      category: program.name,
      date: item.date,
      location: "Jalan Langit Foundation",
      beneficiaries: "",
      program: program.name,
      excerpt: item.excerpt,
      content: [],
      ctaText: "",
      ctaButtonLabel: "",
      image: item.image,
      imageAlt: item.title,
    })
  );

  const articles: NewsItem[] = [
    ...relatedNews.slice(0, 3),
    ...fallbackItems.slice(0, Math.max(0, 3 - relatedNews.length)),
  ];

  return (
    <section
      aria-label={`Kabar Terbaru ${program.name}`}
      className="w-full bg-[#FAFCFE] py-10 sm:py-14 border-b border-slate-200/80"
    >
      <Container size="xl">
        <Reveal direction="up" delay={0}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <SectionHeader
              eyebrow={program.news.eyebrow}
              headline={{
                prefix: "Kabar Terbaru",
                highlight: program.name,
              }}
            />

            <Button
              variant="outline"
              size="md"
              href={program.news.viewAllUrl}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="self-start sm:self-auto shrink-0"
            >
              {program.news.viewAllLabel}
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article, idx) => {
            const isFallback = article.id.startsWith("program-news-");
            const cardInner = (
              <>
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xs">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <span className="block text-xs font-semibold text-[#3C95C8] font-['Poppins',sans-serif]">
                    {article.category}
                  </span>
                  <h3 className="text-base font-bold text-[#2C2C2C] group-hover:text-[#3C95C8] font-['Poppins',sans-serif] leading-snug line-clamp-2 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#777777] font-['Lato',sans-serif]">
                    {article.date} | {article.location}
                  </p>
                  {article.excerpt && (
                    <p className="pt-0.5 text-xs sm:text-sm text-[#555555] font-['Lato',sans-serif] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </>
            );

            if (isFallback) {
              return (
                <Reveal key={article.id} direction="up" delay={idx * 140}>
                  <div className="group flex flex-col gap-3">{cardInner}</div>
                </Reveal>
              );
            }

            return (
              <Reveal key={article.id} direction="up" delay={idx * 140}>
                <Link
                  href={`/news/${article.id}`}
                  className="group flex flex-col gap-3"
                >
                  {cardInner}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}