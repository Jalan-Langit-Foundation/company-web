import Image from "next/image";
import Link from "next/link";
import type { NewsItem } from "@/lib/domain/news";

interface NewsCardProps {
  article: NewsItem;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Link
      href={`/news/${article.id}`}
      className="group flex flex-col gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C95C8]"
    >
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xs">
        {article.image ? (
          <Image
            src={article.image}
            alt={article.imageAlt || article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 flex flex-col items-center justify-center p-4 text-center">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center mb-2 border border-white/10">
              <span className="text-[#3C95C8] text-base font-black font-['Poppins',sans-serif]">
                JL
              </span>
            </div>
            <span className="text-white/80 font-bold font-['Poppins',sans-serif] text-sm">
              Jalan Langit Foundation
            </span>
          </div>
        )}
      </div>

      <div className="space-y-1.5 text-left">
        {article.category && (
          <span className="text-xs font-semibold text-[#3C95C8] font-['Poppins',sans-serif]">
            {article.category}
          </span>
        )}
        <h3 className="text-base sm:text-[17px] font-bold text-[#2C2C2C] group-hover:text-[#3C95C8] transition-colors font-['Poppins',sans-serif] leading-snug line-clamp-2">
          {article.title}
        </h3>
        <p className="text-xs text-[#777777] font-['Lato',sans-serif]">
          {article.date} | {article.location}
        </p>
      </div>
    </Link>
  );
}