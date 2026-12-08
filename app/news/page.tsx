import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { NewsCard } from "@/components/sections/news/news-card";
import { LATEST_NEWS_DATA } from "@/content/homepage";
import { getLatestNews } from "@/lib/services/news.service";

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Kabar terbaru dan kegiatan Jalan Langit Foundation: program, penyaluran bantuan, dan cerita kebaikan.",
  alternates: { canonical: "/news" },
};

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

const PAGE_SIZE = 9;
// Batas jumlah berita yang diambil dari Sanity untuk dibagi per halaman
const MAX_NEWS = 100;

function pageHref(page: number): string {
  return page === 1 ? "/news" : `/news?page=${page}`;
}

const PAGE_BUTTON_BASE =
  "inline-flex items-center justify-center h-10 min-w-10 px-3 rounded-full text-sm font-medium font-['Poppins',sans-serif] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8]";

export default async function NewsPage({ searchParams }: PageProps) {
  const { page } = await searchParams;
  const { headline, supportingCopy } = LATEST_NEWS_DATA;

  const allNews = await getLatestNews(MAX_NEWS);

  const totalPages = Math.max(1, Math.ceil(allNews.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(page ?? "1", 10);
  const currentPage = Number.isNaN(parsedPage)
    ? 1
    : Math.min(Math.max(parsedPage, 1), totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const items = allNews.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <main className="flex-1 w-full bg-white py-12 sm:py-20 lg:py-24 border-b border-slate-200/80">
      <Container size="xl">
        <SectionHeader
          headline={headline}
          description={supportingCopy}
          align="center"
          multiline
          className="mb-8 sm:mb-12"
        />

        {items.length === 0 ? (
          <p className="text-center text-sm text-slate-500 font-['Lato',sans-serif]">
            Belum ada berita yang dipublikasikan.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 sm:gap-y-10">
            {items.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman berita"
            className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-2"
          >
            {currentPage > 1 ? (
              <Link
                href={pageHref(currentPage - 1)}
                className={`${PAGE_BUTTON_BASE} gap-1 text-[#555555] hover:text-[#3C95C8]`}
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sebelumnya</span>
              </Link>
            ) : (
              <span
                className={`${PAGE_BUTTON_BASE} gap-1 text-slate-300 cursor-not-allowed`}
                aria-disabled="true"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sebelumnya</span>
              </span>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === currentPage ? "page" : undefined}
                className={`${PAGE_BUTTON_BASE} ${
                  p === currentPage
                    ? "bg-[#3C95C8] text-white"
                    : "text-[#555555] hover:bg-[#EAF5FB] hover:text-[#3C95C8]"
                }`}
              >
                {p}
              </Link>
            ))}

            {currentPage < totalPages ? (
              <Link
                href={pageHref(currentPage + 1)}
                className={`${PAGE_BUTTON_BASE} gap-1 text-[#555555] hover:text-[#3C95C8]`}
                aria-label="Halaman berikutnya"
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <span
                className={`${PAGE_BUTTON_BASE} gap-1 text-slate-300 cursor-not-allowed`}
                aria-disabled="true"
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            )}
          </nav>
        )}
      </Container>
    </main>
  );
}