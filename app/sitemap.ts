import type { MetadataRoute } from "next";
import { getAllNews } from "@/lib/services/news.service";
import { SITE_CONFIG } from "@/lib/data";
import { getAllProgramDetailSlugs } from "@/content/program-details";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tentang-kami`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/program`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cerita-dampak`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kolaborasi`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kontak`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Rute dinamis detail program (/program/[slug])
  const programSlugs = getAllProgramDetailSlugs();
  const programRoutes: MetadataRoute.Sitemap = programSlugs.map((slug) => ({
    url: `${baseUrl}/program/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Rute dinamis berita (/news/[id])
  const allNews = await getAllNews();
  const newsRoutes: MetadataRoute.Sitemap = allNews.map((item) => ({
    url: `${baseUrl}/news/${item.id}`,
    lastModified: item.updatedAt
      ? new Date(item.updatedAt)
      : item.date
        ? new Date(item.date)
        : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...routes, ...programRoutes, ...newsRoutes];
}
