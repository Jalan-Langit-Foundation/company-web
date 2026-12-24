import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ProgramHeroSection,
  ProgramAboutSection,
  ProgramFocusSection,
  ProgramImpactSection,
  ProgramNewsSection,
  ProgramGallerySection,
  ProgramCtaSection,
} from "@/components/sections/program";
import {
  getAllProgramDetailSlugs,
  getProgramDetailBySlug,
} from "@/content/program-details";
import { getAllNews } from "@/lib/services/news.service";
import { SITE_CONFIG } from "@/lib/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params untuk pre-rendering seluruh rute detail program
export function generateStaticParams() {
  return getAllProgramDetailSlugs().map((slug) => ({
    slug,
  }));
}

// Dynamic SEO metadata per halaman detail program
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramDetailBySlug(slug);

  if (!program) {
    return {
      title: `Program Tidak Ditemukan | ${SITE_CONFIG.name}`,
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/program/${slug}`;

  return {
    title: program.seoTitle,
    description: program.seoDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: program.seoTitle,
      description: program.seoDescription,
      siteName: SITE_CONFIG.name,
      images: program.hero.image
        ? [{ url: program.hero.image, alt: program.hero.imageAlt }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: program.seoTitle,
      description: program.seoDescription,
      images: program.hero.image ? [program.hero.image] : [],
    },
  };
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const program = getProgramDetailBySlug(slug);

  if (!program) {
    notFound();
  }

  const allNews = await getAllNews();
  const keyword = program.news.programFilterKeyword.toLowerCase();
  const relatedNews = allNews.filter((item) => {
    const haystack =
      `${item.title} ${item.category} ${item.program} ${item.excerpt}`.toLowerCase();
    return haystack.includes(keyword);
  });

  return (
    <main className="flex-1 w-full flex flex-col overflow-x-hidden bg-white">
      <ProgramHeroSection program={program} />
      <ProgramAboutSection program={program} />
      <ProgramFocusSection focus={program.focus} />
      <ProgramImpactSection program={program} />
      <ProgramNewsSection program={program} relatedNews={relatedNews} />
      <ProgramGallerySection program={program} />
      <ProgramCtaSection program={program} />
    </main>
  );
}