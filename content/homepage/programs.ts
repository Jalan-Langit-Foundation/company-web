export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryKey: "all" | "pangan" | "pendidikan" | "sosial";
  badge: string;
  description: string;
  highlightTag: string;
  image: string;
  donationUrl: string;
  isFlagship?: boolean;
  hashtag: string;
}

export const PROGRAMS_SECTION_DATA: {
  eyebrow: string;
  headline: {
    prefix: string;
    highlight: string;
  };
  supportingCopy: string;
  viewAllText: string;
  viewAllUrl: string;
  categories: {
    key: "all" | "pangan" | "pendidikan" | "sosial";
    label: string;
  }[];
  programs: ProgramItem[];
} = {
  eyebrow: "PROGRAM KAMI",
  headline: {
    prefix: "Program Kebaikan",
    highlight: "Jalan Langit Foundation",
  },
  supportingCopy:
    "Setiap program dirancang untuk menghadirkan kebermanfaatan yang nyata dan berkelanjutan bagi penerima manfaat.",
  viewAllText: "Lihat Semua Program",
  viewAllUrl: "/programs",
  categories: [
    { key: "all", label: "Semua Program" },
    { key: "pangan", label: "Pangan & Nutrisi" },
    { key: "pendidikan", label: "Pendidikan & Santri" },
    { key: "sosial", label: "Zakat & Kemanusiaan" },
  ],
  programs: [
    {
      id: "prog-langit-box",
      slug: "langit-box",
      title: "Langit Box",
      category: "Pangan & Nutrisi",
      categoryKey: "pangan",
      badge: "Rutin Buka Puasa",
      description:
        "Program distribusi pangan dan nutrisi tambahan berupa buah dan susu yang diperuntukkan bagi anak sekolah, yatim, dhuafa, dan hamba pilihan Allah. Penyaluran dilakukan rutin pada momen buka puasa sunnah Senin dan Kamis.",
      highlightTag: "Pangan & Nutrisi",
      hashtag: "#NutrisiKebaikanRutin",
      image: "/images/programs/langit-box/langit-box-01.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/langit-box",
      isFlagship: true,
    },
    {
      id: "prog-langit-scholarship",
      slug: "langit-scholarship",
      title: "Langit Scholarship",
      category: "Pendidikan Santri",
      categoryKey: "pendidikan",
      badge: "Beasiswa 1 Tahun",
      description:
        "Program beasiswa dan pembinaan terpadu selama satu tahun bagi pelajar untuk membentuk generasi Qur’ani yang kuat dalam hafalan, unggul dalam akhlak, terampil dalam soft skill, dan memiliki kemandirian ekonomi.",
      highlightTag: "Generasi Qur'ani",
      hashtag: "#MencetakGenerasiQurani",
      image: "/images/programs/langit-scholarship/langit-scholarship-01.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/langit-scholarship",
      isFlagship: true,
    },
    {
      id: "prog-hadiah-kebahagiaan",
      slug: "hadiah-kebahagiaan",
      title: "Hadiah Kebahagiaan",
      category: "Sembako Pejuang",
      categoryKey: "pangan",
      badge: "Pejuang Nafkah",
      description:
        "Wujud apresiasi bagi para pejuang nafkah di jalanan. Hadiah Kebahagiaan menghadirkan paket sembako untuk menguatkan langkah para driver ojek online, pedagang kecil, dan keluarga prasejahtera yang terus berjuang tanpa menyerah.",
      highlightTag: "Apresiasi Pejuang Jalanan",
      hashtag: "#ApresiasiPejuangNafkah",
      image: "/images/programs/hadiah-kebahagiaan/hadiah-kebahagiaan-01.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/hadiah-kebahagiaan",
    },
    {
      id: "prog-serasi",
      slug: "serasi",
      title: "SERASI — Sehari Bersama Santri",
      category: "Event Edukasi",
      categoryKey: "pendidikan",
      badge: "Event Santri",
      description:
        "Program berbasis event yang bertujuan menghadirkan kebahagiaan dan pengalaman edukatif kepada anak dan pelajar melalui kegiatan menyenangkan seperti games, nonton bersama, dan rekreasi edukatif.",
      highlightTag: "Fun Learning & Edukasi",
      hashtag: "#KeceriaanBersamaSantri",
      image: "/images/programs/serasi/serasi-07.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/serasi",
    },
    {
      id: "prog-zakat",
      slug: "zakat",
      title: "Zakat",
      category: "Sosial & Zakat",
      categoryKey: "sosial",
      badge: "Zakat Fitrah & Maal",
      description:
        "Menyalurkan dana zakat secara tepat sasaran untuk menghadirkan perubahan nyata dan keberdayaan bagi sesama yang membutuhkan.",
      highlightTag: "Penyaluran Tepat Sasaran",
      hashtag: "#ZakatTepatSasaran",
      image: "/images/programs/zakat/zakat-07.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/zakat",
    },
    {
      id: "prog-jalan-langit-peduli",
      slug: "jalan-langit-peduli",
      title: "Jalan Langit Peduli",
      category: "Kemanusiaan & Bencana",
      categoryKey: "sosial",
      badge: "Tanggap Darurat",
      description:
        "Inisiatif aksi kemanusiaan dan tanggap bencana yang bergerak cepat menyalurkan bantuan darurat bagi saudara-saudara kita yang terdampak bencana alam dan krisis kemanusiaan.",
      highlightTag: "Aksi Tanggap Darurat",
      hashtag: "#TanggapDaruratKemanusiaan",
      image: "/images/programs/jalan-langit-peduli/jalan-langit-peduli-01.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/jalan-langit-peduli",
    },
    {
      id: "prog-qurma",
      slug: "qurma",
      title: "QURMA — Qurban Untuk Sesama",
      category: "Qurban & Kemanusiaan",
      categoryKey: "sosial",
      badge: "Musiman",
      description:
        "Program qurban yang menghadirkan pemerataan manfaat hingga kepada masyarakat yang jarang merasakan qurban, sekaligus membawa kebahagiaan, kebersamaan, dan asupan gizi yang berarti.",
      highlightTag: "Qurban & Kemanusiaan",
      hashtag: "#QurbanUntukSesama",
      image: "/images/programs/qurban/qurban-02.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/qurma",
    },
    {
      id: "prog-ramadhan-bahagia",
      slug: "ramadhan-bahagia",
      title: "Ramadhan Bahagia",
      category: "Ramadhan & Kebersamaan",
      categoryKey: "sosial",
      badge: "Musiman",
      description:
        "Ruang kebersamaan di bulan Ramadhan yang mempertemukan santri dan berbagai pihak untuk bermain, berbuka, beribadah, dan merasakan hangatnya Ramadhan bersama.",
      highlightTag: "Ramadhan & Kebersamaan",
      hashtag: "#SatuRasaBersama",
      image: "/images/programs/ramadhan/ramadhan-03.webp",
      donationUrl: "https://donasi.jalanlangit.org/campaign/ramadhan-bahagia",
    },
    {
      id: "prog-brb",
      slug: "brb",
      title: "BRB - Bukan Receh Biasa",
      category: "Donasi Rutin",
      categoryKey: "sosial",
      badge: "Rutin & Komunitas",
      description:
        "Gerakan berbagi rutin dengan nominal kecil yang membuktikan bahwa kebaikan tidak harus menunggu banyak. Bersama dalam komunitas kebaikan, receh yang terkumpul konsisten dihadirkan menjadi manfaat nyata bagi sesama.",
      highlightTag: "Donasi Rutin",
      hashtag: "#GakBanyakTapiBerdampak",
      image: "/images/programs/brb/brb-01.webp",
      donationUrl: "https://brb.jalanlangitfoundation.id/",
    },
  ],
};