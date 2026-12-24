# Arsitektur Project - Jalan Langit Foundation

Dokumen ini menjelaskan cara project `company-web` disusun: pembagian layer, alur data, pola halaman, dan alasan di balik keputusan teknisnya. Untuk cara install dan menjalankan project, lihat [README](../README.md). Untuk aturan kontribusi, lihat [CONTRIBUTING](../CONTRIBUTING.md).

---

## 1. Ringkasan

| Aspek | Pilihan |
| :--- | :--- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| CMS | Sanity (headless), diakses lewat GROQ |
| Rendering | Server Components sebagai default, Client Components hanya untuk interaksi |
| Cache | Next.js Data Cache dengan tag dan revalidasi 60 detik, plus on-demand revalidation lewat webhook |
| Struktur situs | Multi-halaman: satu route per menu navbar |

Prinsip utama project:

1. **UI tidak mengenal Sanity.** Komponen hanya menerima data bertipe domain (misalnya `NewsItem`), bukan dokumen mentah dari CMS.
2. **Sanity adalah sumber tunggal untuk berita.** Jika CMS tidak tersedia, service mengembalikan data kosong agar masalahnya terlihat, bukan tertutup data lama di kode.
3. **Section dibuat sekali, dipakai di banyak halaman.** Halaman hanya menyusun section, dan variasi tampilan diatur lewat props.

---

## 2. Gambaran Layer

~~~mermaid
flowchart TD
    subgraph UI["Lapisan UI"]
        A[app/ - route & halaman]
        B[components/sections - section halaman]
        C[components/ui - komponen dasar]
        D[components/layout - navbar, footer, floating CTA]
    end

    subgraph Data["Lapisan Data"]
        E[lib/services - service layer]
        F[lib/domain - tipe domain]
        G[lib/cms/sanity - client, query, mapper]
    end

    H[(Sanity Dataset)]
    I[content/homepage - konten statis]
    J[lib/data - site config & navigasi]

    A --> B
    A --> D
    B --> C
    A --> E
    B --> E
    E --> G
    E --> F
    G --> H
    B --> I
    D --> J
~~~

---

## 3. Struktur Folder dan Tanggung Jawabnya

| Folder | Tanggung jawab | Aturan |
| :--- | :--- | :--- |
| `app/` | Route, metadata, dan komposisi halaman | Halaman hanya menyusun section dan memanggil service. Tidak berisi markup besar. |
| `components/sections/home/` | Section yang dipakai di landing page dan halaman menu | Boleh menerima props opsional untuk variasi tampilan. |
| `components/sections/news/` | Konten, sidebar, dan kartu berita | Khusus tampilan berita. |
| `components/layout/` | Navbar, footer, CTA mengambang, perilaku scroll | Dipasang sekali di root layout. |
| `components/ui/` | Komponen dasar yang dipakai ulang (Button, Container, SectionHeader, Reveal, loader, dst.) | Tidak boleh bergantung pada data bisnis. |
| `content/homepage/` | Konten statis (teks, angka, daftar) | Berubah lewat kode, bukan CMS. |
| `lib/services/` | Satu-satunya pintu pengambilan data untuk UI | Mengembalikan tipe domain, menangani error, tidak melempar ke UI. |
| `lib/cms/sanity/` | Client, config, query GROQ, mapper, helper gambar, schema Studio | Hanya diakses dari service layer. |
| `lib/domain/` | Tipe domain seperti `NewsItem` | Tidak bergantung pada Sanity. |
| `lib/data/` | Konfigurasi situs dan daftar navigasi | Sumber tunggal untuk menu navbar dan footer. |
| `hooks/` | Hook client yang dipakai ulang | Hanya untuk Client Components. |

---

## 4. Routing dan Komposisi Halaman

Setiap menu navbar punya route sendiri. Halaman disusun dari section yang sama dengan landing page, jadi tampilannya konsisten.

| Route | Section / komponen | Data |
| :--- | :--- | :--- |
| `/` | Hero, ImpactSnapshot, AboutTeaser (`ctaHref="/tentang-kami"`), LatestNews, FinalCta | `getLatestNews(8)` (di dalam LatestNews) |
| `/tentang-kami` | AboutTeaser (`hideCta`), VisionMission (`alwaysExpanded`), LangitValues (`alwaysExpanded`) | statis |
| `/program` | Programs | statis |
| `/cerita-dampak` | FeaturedVideos (dengan ImpactSnapshot `embedded` di bawah header), ImpactStory | `getFeaturedVideos`, `getImpactStories`, `getImpactStoryPhotos` |
| `/kolaborasi` | Collaboration | statis |
| `/news` | Grid `NewsCard` + pagination | `getLatestNews(100)` |
| `/news/[id]` | NewsContent + NewsSidebar | `getNewsById`, `getRelatedNews(id, 4)` |
| `/kontak` | FinalCta | statis |
| `/api/revalidate` | Route handler webhook | - |
| `/sitemap.xml`, `/robots.txt` | Metadata route | `getAllNews` |

Pola dasar sebuah halaman menu:

~~~tsx
export const metadata: Metadata = { title: "...", description: "...", alternates: { canonical: "/..." } };

export default function Page() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <SomeSection />
      </Reveal>
    </main>
  );
}
~~~

Wrapper `<main className="flex-1 w-full flex flex-col">` dan pembungkus `<Reveal>` sengaja sama dengan homepage supaya tampilan konsisten.

---

## 5. Pola Pemakaian Ulang Section

Satu section dipakai di lebih dari satu tempat dengan **props opsional**. Tanpa props, perilakunya sama seperti di landing page, jadi tidak ada regresi di homepage.

| Komponen | Prop | Fungsi |
| :--- | :--- | :--- |
| `AboutTeaserSection` | `hideCta` | Menyembunyikan tombol "Baca Selengkapnya" (dipakai di `/tentang-kami`). |
| `AboutTeaserSection` | `ctaHref` | Mengubah tombol menjadi link ke halaman lain (dipakai di homepage). |
| `VisionMissionSection`, `LangitValuesSection` | `alwaysExpanded` | Selalu tampil tanpa menunggu state buka/tutup. |
| `FeaturedVideosSection` | `afterHeader` | Menyisipkan konten di antara header dan slider video. |
| `ImpactSnapshotSection` | `variant` | `"section"` (strip penuh, default) atau `"embedded"` (kartu putih di dalam konten). |

Aturan saat menambah variasi baru: tambahkan prop opsional dengan default yang mempertahankan tampilan lama, jangan menggandakan komponen.

---

## 6. Alur Data

### 6.1 Berita

~~~mermaid
flowchart LR
    A[Sanity Studio] -->|Publish| B[Sanity Dataset]
    B --> C[GROQ API / CDN]
    C --> D[lib/cms/sanity<br/>sanityFetch + mapper]
    D --> E[lib/services/news.service.ts]
    E --> F[Homepage]
    E --> G[/news]
    E --> H[/news/id]
    E --> I[sitemap.ts]
~~~

Fungsi pada `news.service.ts`:

| Fungsi | Dipakai oleh | Catatan |
| :--- | :--- | :--- |
| `getLatestNews(limit)` | Homepage (8), `/news` (100) | Projection ringan, tanpa isi lengkap. |
| `getNewsById(id)` | `/news/[id]`, metadata | Slug atau `_id` dokumen. Memuat isi lengkap, tabel, dan CTA. |
| `getRelatedNews(id, limit)` | Sidebar detail | Query terpisah, berjalan paralel dengan `getNewsById`. |
| `getAllNewsIds()` | `generateStaticParams` | Daftar slug untuk pre-render. |
| `getAllNews()` | `sitemap.ts` | Seluruh berita published. |

Ukuran gambar diatur di service sesuai konteks: 1400px (detail), 1200px (daftar penuh), 800px (terbaru), 640px (sidebar), supaya tidak mengunduh gambar lebih besar dari yang ditampilkan.

### 6.2 Konten lain dari Sanity

Cerita dampak (`impact-story`, `impact-story-photo`) dan video pilihan (`featured-video`) juga berasal dari Sanity lewat service masing-masing. `FeaturedVideosSection` memakai data statis `FEATURED_VIDEOS_DATA` sebagai cadangan jika daftar dari CMS kosong.

### 6.3 Penanganan error

Service tidak melempar error ke UI. Jika Sanity belum dikonfigurasi atau query gagal, service mencatat peringatan di konsol dan mengembalikan `[]` atau `null`. Halaman menampilkan keadaan kosong (misalnya "Belum ada berita yang dipublikasikan").

---

## 7. Cache dan Revalidation

- Setiap query lewat `sanityFetch` dengan **tag** (misalnya `news`, `news-<id>`) dan **revalidate 60 detik**.
- Webhook Sanity memanggil `POST /api/revalidate` dengan header `Authorization: Bearer <SANITY_REVALIDATE_SECRET>`, lalu endpoint merevalidasi tag dan halaman terkait.
- Jika secret belum diisi, endpoint menolak dengan status `503`.
- `/news` membaca `?page=` sehingga dirender dinamis, tetapi datanya tetap memakai cache bertag `news`.

Dampaknya: berita baru muncul di website tanpa deploy ulang, paling lama 60 detik (atau seketika jika webhook aktif).

---

## 8. Layout Global

`app/layout.tsx` memasang elemen yang sama untuk semua halaman:

~~~text
PageLoader
ScrollToTopOnRefresh
Navbar                  (sticky, tinggi 64px)
{children}              (konten halaman)
Footer
FloatingCtaBar
FloatingWhatsappButton
~~~

Karena navbar `sticky`, halaman menu **tidak memerlukan padding atas** tambahan. Layout juga memuat font (Poppins, Lato, Caveat), metadata dasar dengan template judul `%s | <nama situs>`, dan JSON-LD organisasi.

---

## 9. Navigasi dan Menu Aktif

- Daftar menu ada di `lib/data/navigation.ts` (`NAVBAR_LINKS`, `FOOTER_PROGRAM_LINKS`, `FOOTER_ORGANIZATION_LINKS`). Navbar dan footer membacanya dari sana.
- **Menu aktif ditentukan dari URL** (`usePathname`), bukan dari posisi scroll:
  - Beranda aktif hanya pada `/` (cocok persis).
  - Menu lain aktif pada path-nya dan turunannya (`/news` dan `/news/[id]` mengaktifkan Berita).
  - Link anchor (`/#...`) tidak ditandai aktif.
- Footer menangani link anchor (misalnya `/#legalitas`) dengan scroll langsung bila elemennya ada di halaman yang sedang dibuka, karena bagian Legalitas ada di footer dan tampil di semua halaman.

---

## 10. State Bersama: `useAboutValues`

Di landing page lama, tombol "Baca Selengkapnya" membuka section Visi Misi dan Nilai. Statusnya disimpan di variabel level modul (`hooks/use-about-values.ts`) dan dibaca lewat `useSyncExternalStore`, tanpa library eksternal.

- Render pertama di client selalu `false` agar sama dengan server (menghindari hydration mismatch).
- State otomatis terbuka jika URL memuat hash `#visi-misi` atau `#nilai-langit`.
- Di halaman `/tentang-kami`, state ini dilewati dengan prop `alwaysExpanded`.

---

## 11. Loading

Ada dua loader, keduanya memakai komponen tampilan yang sama (`LogoLoader`: logo diam dengan garis melingkar berputar):

| Loader | Kapan muncul |
| :--- | :--- |
| `PageLoader` (di root layout) | Saat pengunjung mengklik link internal ke halaman berbeda (klik diintersep di level dokumen). |
| `app/loading.tsx` | Saat Next.js menunggu halaman dimuat (reload atau navigasi lambat). |

Animasi dimatikan otomatis untuk pengunjung dengan pengaturan "kurangi gerakan" (`motion-reduce`).

---

## 12. SEO

- Tiap halaman punya `metadata` sendiri (judul, deskripsi, canonical). Judul memakai template `%s | <nama situs>`.
- Detail berita memakai `generateMetadata` (Open Graph, Twitter card) dan JSON-LD `NewsArticle`.
- `sitemap.ts` memuat halaman menu statis dan seluruh berita published. Halaman paginasi (`/news?page=2`) sengaja tidak dimasukkan.
- Root layout memuat JSON-LD `NGO` untuk data organisasi.

---

## 13. Server dan Client Components

- **Default: Server Component.** Pengambilan data dilakukan di server (halaman dan section seperti `LatestNewsSection`).
- **Client Component** (`"use client"`) hanya untuk yang butuh interaksi: Navbar, Footer, AboutTeaser, VisionMission, LangitValues, FeaturedVideos, ImpactSnapshot, PageLoader.
- Data untuk section client (video, cerita dampak) diambil di halaman (server) lalu dioper sebagai props.

---

## 14. Keputusan Desain

| Keputusan | Alasan |
| :--- | :--- |
| Satu route per menu navbar | URL bisa dibagikan, SEO per halaman, dan halaman lebih ringan dibanding satu halaman panjang. |
| Section dipakai ulang dengan props opsional | Tampilan konsisten, tidak ada duplikasi, perubahan satu tempat berlaku di semua halaman. |
| Menu aktif dari URL | Lebih sederhana dan benar di setiap halaman dibanding scrollspy. |
| Service layer di antara UI dan Sanity | Komponen tidak bergantung pada CMS, sehingga sumber data bisa diganti tanpa mengubah UI. |
| Service mengembalikan data kosong saat gagal | Halaman tetap tampil, dan masalah CMS terlihat jelas (tidak tertutup data lama). |
| Projection ringan untuk daftar | Daftar tidak mengambil isi lengkap, sehingga lebih cepat dan hemat bandwidth. |

---

## 15. Batasan yang Diketahui

- **Pagination `/news`** mengambil sampai 100 berita sekaligus lalu membaginya per halaman, karena `getLatestNews` hanya mendukung `limit`, bukan `offset`. Jika berita melebihi 100, perlu query GROQ berpagination.
- **Halaman `/kontak`** saat ini hanya memuat `FinalCtaSection`. Belum ada formulir kontak.
- **Konten statis** (`content/homepage/`) hanya bisa diubah lewat kode.

---

## 16. Panduan Menambah Sesuatu

### Menambah halaman menu baru

1. Buat `app/<nama>/page.tsx` dengan pola halaman di bagian 4 (metadata + `<main>` + `<Reveal>`).
2. Tambahkan entri ke `NAVBAR_LINKS` di `lib/data/navigation.ts`.
3. Tambahkan route ke `app/sitemap.ts`.
4. Perbarui tabel Route Utama di README.

### Menambah variasi tampilan pada section

1. Tambahkan prop opsional dengan default yang mempertahankan tampilan lama.
2. Dokumentasikan prop di tabel bagian 5.
3. Pastikan landing page tidak berubah.

### Menambah jenis konten dari Sanity

1. Buat schema di `lib/cms/sanity/schemas/` dan daftarkan di `index.ts`.
2. Tambahkan query di `queries.ts` dan mapper di `mappers.ts`.
3. Buat tipe di `lib/domain/` dan fungsi di `lib/services/`.
4. Panggil service dari halaman (server), lalu oper hasilnya sebagai props.
5. Pastikan query memakai tag yang direvalidasi oleh webhook.