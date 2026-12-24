export interface ProgramFocusItem {
  title: string;
  description: string;
  iconName: "utensils" | "package" | "apple" | "sparkles" | "book" | "heart";
  image?: string;
}

export interface ProgramImpactStat {
  label: string;
  value: string;
  suffix?: string;
}

export interface ProgramNewsFallback {
  id?: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  href?: string;
}

export interface ProgramGalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProgramCollaborator {
  name: string;
  logo: string;
}

export interface ProgramDetailContent {
  slug: string;
  name: string;
  badge: string;
  hashtag: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    logo?: string;
    logoWhite?: string;
    headline: string;
    description: string;
    image: string;
    imageAlt: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
    secondaryCtaLabel: string;
    secondaryCtaUrl: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
  };
  focus: {
    eyebrow: string;
    title: string;
    items: ProgramFocusItem[];
  };
  /**
   * Jika array kosong (data menyusul dari tim Program), section ini otomatis disembunyikan.
   */
  impactStats?: {
    eyebrow: string;
    title: string;
    note?: string;
    stats: ProgramImpactStat[];
  };
  impactStory: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    partnerTags?: string[];
    image: string;
    imageAlt: string;
    testimonial?: {
      quote: string;
      author: string;
      role: string;
    };
  };
  news: {
    eyebrow: string;
    title: string;
    programFilterKeyword: string;
    viewAllLabel: string;
    viewAllUrl: string;
    fallbackItems: ProgramNewsFallback[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    photos: ProgramGalleryPhoto[];
  };
  /**
   * Komponen opsional sesuai brief: disembunyikan jika kosong / belum siap publikasi.
   */
  collaborators?: {
    title: string;
    items: ProgramCollaborator[];
  };
  closingCta: {
    headline: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
    secondaryCtaLabel: string;
    secondaryCtaUrl: string;
  };
}

export const PROGRAM_DETAILS: Record<string, ProgramDetailContent> = {
  "langit-box": {
    slug: "langit-box",
    name: "Langit Box",
    badge: "Program Pangan & Nutrisi",
    hashtag: "#NutrisiKebaikanRutin",
    seoTitle: "Langit Box — Program Berbagi Pangan & Nutrisi",
    seoDescription:
      "Program berbagi pangan dan nutrisi bagi santri, yatim, dan dhuafa untuk mendukung kebutuhan sehari-hari, pendidikan, dan tumbuh kembang mereka.",
    hero: {
      logo: "/images/brand/logo-bulat-utama.png",
      logoWhite: "/images/brand/logo-bulat-putih.png",
      headline: "Bukan Sekadar Kenyang, Tapi Bekal untuk Bertumbuh.",
      description:
        "Program berbagi pangan dan nutrisi bagi santri, yatim, dan dhuafa untuk mendukung kebutuhan sehari-hari, pendidikan, dan tumbuh kembang mereka.",
      image: "/images/programs/langit-box/langit-box-01.webp",
      imageAlt:
        "Penyaluran program pangan dan nutrisi Langit Box Jalan Langit Foundation",
      primaryCtaLabel: "Dukung Langit Box",
      primaryCtaUrl: "https://www.amalsholeh.com/langitboxkekasihallah?ref=B4vRj",
      secondaryCtaLabel: "Berkolaborasi",
      secondaryCtaUrl: "/kolaborasi",
    },
    about: {
      eyebrow: "TENTANG LANGIT BOX",
      title: "Mengenal Langit Box",
      paragraphs: [
        "Berawal dari kegiatan berbagi nasi kotak setiap hari Jumat, Langit Box berkembang menjadi program pemenuhan kebutuhan pangan dan nutrisi bagi santri, yatim, dhuafa, serta masyarakat yang membutuhkan.",
        "Program ini mencakup penyaluran makanan siap saji, bahan pangan pokok, nutrisi tambahan, dan perlengkapan kebersihan sesuai kebutuhan penerima manfaat.",
        "Langit Box juga membantu meringankan biaya konsumsi harian pondok pesantren mitra.",
      ],
      image: "/images/programs/langit-box/langit-box-02.webp",
      imageAlt: "Kegiatan berbagi pangan Langit Box bersama santri",
    },
    focus: {
      eyebrow: "FOKUS PROGRAM",
      title: "Apa yang Kami Salurkan?",
      items: [
        {
          title: "Makanan Siap Saji",
          description:
            "Penyaluran makanan untuk santri dan masyarakat yang membutuhkan.",
          iconName: "utensils",
          image: "/images/programs/langit-box/langit-box-01.webp",
        },
        {
          title: "Pangan Pokok",
          description:
            "Bantuan bahan pangan untuk kebutuhan dapur sehari-hari.",
          iconName: "package",
          image: "/images/programs/langit-box/langit-box-02.webp",
        },
        {
          title: "Nutrisi Pendukung",
          description:
            "Penyaluran susu, buah, protein, dan pangan bergizi lainnya.",
          iconName: "apple",
          image: "/images/programs/langit-box/langit-box-03.webp",
        },
        {
          title: "Kebutuhan Kebersihan",
          description:
            "Bantuan perlengkapan kebersihan pribadi dan lingkungan.",
          iconName: "sparkles",
          image: "/images/programs/langit-box/langit-box-04.webp",
        },
      ],
    },
    impactStats: {
      eyebrow: "DAMPAK PROGRAM",
      title: "Langit Box dalam Angka",
      note: "Data kumulatif terverifikasi sedang dalam pembaruan bersama tim Program.",
      // Biarkan kosong ([]) selama data angka dari tim Program menyusul — section otomatis tersembunyi.
      stats: [],
    },
    impactStory: {
      eyebrow: "KISAH DAMPAK",
      title: "Manfaat Langit Box bagi Pondok Pesantren",
      paragraphs: [
        "Berdasarkan evaluasi program pada Agustus 2026, bantuan Langit Box turut membantu pengurus pondok pesantren mengurangi pengeluaran konsumsi santri.",
        "Sebagian biaya yang dapat dihemat dialokasikan untuk kebutuhan belajar, perlengkapan kebersihan, dan operasional pondok.",
        "Bantuan makanan berbuka juga membantu beberapa pondok menyediakan lebih banyak waktu bagi santri untuk belajar dan menghafal Al-Qur'an.",
      ],
      partnerTags: [
        "Al Qolam",
        "Daarul Adzkar",
        "Madinatul Husaini",
        "Maqdis",
      ],
      image: "/images/programs/langit-box/langit-box-05.webp",
      imageAlt:
        "Manfaat Langit Box di Pondok Pesantren Madinatul Husaini",
    },
    news: {
      eyebrow: "KABAR LANGIT BOX",
      title: "Kabar Terbaru Langit Box",
      programFilterKeyword: "Langit Box",
      viewAllLabel: "Lihat Semua Kabar",
      viewAllUrl: "/news",
      fallbackItems: [
        {
          title: "Langit Box Seri 195",
          date: "Dokumentasi Penyaluran",
          excerpt:
            "Penyaluran paket pangan dan nutrisi tambahan bagi santri dan penerima manfaat pada rangkaian Langit Box Seri 195.",
          image: "/images/news/langit-box-195.jpg",
          href: "/news",
        },
        {
          title: "Langit Box Seri 196",
          date: "Dokumentasi Penyaluran",
          excerpt:
            "Aksi berbagi makanan siap saji dan dukungan gizi harian bersama relawan dalam kegiatan Langit Box Seri 196.",
          image: "/images/news/langit-box-196.jpg",
          href: "/news",
        },
        {
          title: "Langit Box bersama Komunitas Disabilitas",
          date: "Kolaborasi Kebaikan",
          excerpt:
            "Penyaluran bantuan pangan dan nutrisi yang hangat bersama sahabat-sahabat Komunitas Disabilitas.",
          image: "/images/news/langit-box-disabilitas.jpg",
          href: "/news",
        },
      ],
    },
    gallery: {
      eyebrow: "GALERI DOKUMENTASI",
      title: "Dokumentasi Langit Box",
      photos: [
        {
          src: "/images/programs/langit-box/langit-box-01.webp",
          alt: "Penyaluran makanan dan nutrisi Langit Box",
          caption: "Penyaluran paket pangan dan nutrisi bagi penerima manfaat",
        },
        {
          src: "/images/programs/langit-box/langit-box-02.webp",
          alt: "Kebersamaan santri menerima Langit Box",
          caption: "Kebersamaan santri di pondok pesantren mitra",
        },
        {
          src: "/images/programs/langit-box/langit-box-03.webp",
          alt: "Distribusi susu dan buah bergizi",
          caption: "Dukungan nutrisi pendukung berupa susu, buah, dan protein",
        },
        {
          src: "/images/programs/langit-box/langit-box-04.webp",
          alt: "Relawan menyiapkan paket Langit Box",
          caption: "Persiapan paket bantuan bersama tim dan relawan JLF",
        },
        {
          src: "/images/news/langit-box-195.jpg",
          alt: "Dokumentasi Langit Box Seri 195",
          caption: "Langit Box Seri 195",
        },
        {
          src: "/images/news/langit-box-196.jpg",
          alt: "Dokumentasi Langit Box Seri 196",
          caption: "Langit Box Seri 196",
        },
        {
          src: "/images/news/langit-box-disabilitas.jpg",
          alt: "Langit Box bersama Komunitas Disabilitas",
          caption: "Langit Box bersama Komunitas Disabilitas",
        },
      ],
    },
    collaborators: {
      title: "Kolaborator & Mitra Kebaikan",
      // Disembunyikan otomatis saat array kosong sesuai brief ("belum perlu ditampilkan")
      items: [],
    },
    closingCta: {
      headline: "Mari Berbagi Bersama Langit Box",
      description:
        "Bersama Langit Box, mari bantu memenuhi kebutuhan pangan dan nutrisi para santri serta masyarakat yang membutuhkan.",
      primaryCtaLabel: "Dukung Langit Box",
      primaryCtaUrl: "https://www.amalsholeh.com/langitboxkekasihallah?ref=B4vRj",
      secondaryCtaLabel: "Berkolaborasi",
      secondaryCtaUrl: "/kolaborasi",
    },
  },
};

export function getProgramDetailBySlug(
  slug: string
): ProgramDetailContent | null {
  return PROGRAM_DETAILS[slug] ?? null;
}

export function getAllProgramDetailSlugs(): string[] {
  return Object.keys(PROGRAM_DETAILS);
}