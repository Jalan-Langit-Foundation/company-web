import type { MetadataRoute } from "next";
import { getAllNews } from "@/lib/services/news.service";
import { SITE_CONFIG } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  // Halaman utama dan halaman menu navigasi
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tentang-kami`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/program`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cerita-dampak`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kolaborasi`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kontak`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  // Seluruh Halaman Berita & Artikel dari Sanity CMS
  const allNews = await getAllNews();
  const newsRoutes: MetadataRoute.Sitemap = allNews.map((item) => ({
    url: `${baseUrl}/news/${item.id}`,
    lastModified: item.updatedAt || item.date || undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...routes, ...newsRoutes];
}