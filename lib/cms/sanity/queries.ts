/**
 * Kumpulan GROQ Queries Sanity terpusat.
 * Memisahkan definisi query dari logika bisnis service.
 */

// Fieldset proyeksi standar untuk dokumen berita
const NEWS_PROJECTION = `{
  _id,
  _type,
  _updatedAt,
  title,
  slug,
  category,
  date,
  location,
  beneficiaries,
  program,
  "excerpt": coalesce(excerpt, pt::text(content)[0...160] + "..."),
  content,
  distributionTable,
  ctaText,
  ctaButtonLabel,
  ctaButtonUrl,
  coverImage,
  status
}`;

// Projection ringan untuk kartu berita di homepage, halaman program, dan sidebar.
// Content lengkap, tabel distribusi, dan CTA hanya diambil pada halaman detail.
const NEWS_CARD_PROJECTION = `{
  _id,
  _type,
  title,
  slug,
  category,
  date,
  location,
  program,
  "excerpt": coalesce(excerpt, pt::text(content)[0...160] + "..."),
  coverImage,
  status
}`;

/**
 * Query untuk mengambil seluruh berita yang berstatus published,
 * diurutkan berdasarkan tanggal terbaru descending.
 */
export const ALL_NEWS_QUERY = `*[_type == "news" && (!defined(status) || status == "published")] | order(date desc) ${NEWS_PROJECTION}`;

/**
 * Query untuk mengambil satu berita berdasarkan slug (URL) atau _id dokumen.
 */
export const NEWS_BY_SLUG_OR_ID_QUERY = `*[_type == "news" && (slug.current == $id || _id == $id)][0] ${NEWS_PROJECTION}`;

/**
 * Query untuk mengambil N berita terbaru (misal untuk homepage section).
 */
export const LATEST_NEWS_QUERY = `*[_type == "news" && (!defined(status) || status == "published")] | order(date desc)[0...$limit] ${NEWS_CARD_PROJECTION}`;

/** Query ringan untuk sidebar halaman detail berita. */
export const RELATED_NEWS_QUERY = `*[_type == "news" && (!defined(status) || status == "published") && slug.current != $id] | order(date desc)[0...$limit] ${NEWS_CARD_PROJECTION}`;

/**
 * Query ringan hanya mengambil daftar ID/slug untuk generateStaticParams & sitemap.
 */
export const ALL_NEWS_SLUGS_QUERY = `*[_type == "news" && (!defined(status) || status == "published")].slug.current`;

// ============================================================================
// QUERIES CERITA DAMPAK (IMPACT STORIES)
// ============================================================================

const IMPACT_STORY_PROJECTION = `{
  _id,
  _type,
  _updatedAt,
  title,
  slug,
  person,
  role,
  programName,
  category,
  badge,
  location,
  quote,
  story,
  hashtag,
  impactMetric,
  donationUrl,
  order,
  status
}`;

/**
 * Query untuk mengambil seluruh cerita dampak yang published,
 * diurutkan berdasarkan field order ascending, lalu tanggal pembuatan descending.
 */
export const ALL_IMPACT_STORIES_QUERY = `*[_type == "impactStory" && (!defined(status) || status == "published")] | order(order asc, _createdAt desc) ${IMPACT_STORY_PROJECTION}`;

const IMPACT_STORY_PHOTO_PROJECTION = `{
  _id,
  _type,
  _updatedAt,
  title,
  image,
  order,
  status
}`;

/** Query untuk mengambil foto marquee Cerita Dampak yang published. */
export const ALL_IMPACT_STORY_PHOTOS_QUERY = `*[_type == "impactStoryPhoto" && (!defined(status) || status == "published")] | order(order asc, _createdAt desc) ${IMPACT_STORY_PHOTO_PROJECTION}`;

// ============================================================================
// QUERIES VIDEO PILIHAN (FEATURED VIDEOS)
// ============================================================================

const FEATURED_VIDEO_PROJECTION = `{
  _id,
  _type,
  _updatedAt,
  title,
  slug,
  youtubeId,
  description,
  category,
  duration,
  thumbnail,
  publishedDate,
  views,
  order,
  status
}`;

/**
 * Query untuk mengambil seluruh video pilihan yang published,
 * diurutkan berdasarkan field order ascending, lalu tanggal pembuatan descending.
 */
export const ALL_FEATURED_VIDEOS_QUERY = `*[_type == "featuredVideo" && (!defined(status) || status == "published")] | order(order asc, _createdAt desc) ${FEATURED_VIDEO_PROJECTION}`;