import { NavLink } from "@/types";

export const NAVBAR_LINKS: NavLink[] = [
  { label: "Tentang Kami", href: "/" },
  {
    label: "Program",
    href: "/program",
    children: [
      { label: "Semua Program", href: "/program" },
      { label: "Langit Box", href: "/program/langit-box" },
      { label: "Langit Scholarship", href: "/program" },
      { label: "SERASI", href: "/program" },
      { label: "Hadiah Kebahagiaan", href: "/program" },
      { label: "Zakat", href: "/program" },
      { label: "Jalan Langit Peduli", href: "/program" },
      { label: "QURMA", href: "https://qurma.jalanlangitfoundation.id/" },
      { label: "Ramadhan Bahagia", href: "/program" },
      { label: "BRB", href: "https://brb.jalanlangitfoundation.id/" },
    ],
  },
  { label: "Cerita Dampak", href: "/cerita-dampak" },
  { label: "Kolaborasi", href: "/kolaborasi" },
  { label: "Berita", href: "/news" },
  { label: "Kontak", href: "/kontak" },
];

export const FOOTER_PROGRAM_LINKS: NavLink[] = [
  { label: "Langit Box", href: "/program/langit-box" },
  { label: "Langit Scholarship", href: "/program" },
  { label: "SERASI", href: "/program" },
  { label: "Hadiah Kebahagiaan", href: "/program" },
  { label: "Zakat", href: "/program" },
  { label: "Jalan Langit Peduli", href: "/program" },
  { label: "QURMA", href: "https://qurma.jalanlangitfoundation.id/" },
  { label: "BRB", href: "https://brb.jalanlangitfoundation.id/" },
];

export const FOOTER_ORGANIZATION_LINKS: NavLink[] = [
  { label: "Tentang Kami", href: "/" },
  { label: "Cerita Dampak", href: "/cerita-dampak" },
  { label: "Kolaborasi Kebaikan", href: "/kolaborasi" },
  { label: "Berita & Kabar", href: "/news" },
  { label: "Kontak Kami", href: "/kontak" },
  { label: "Legalitas Resmi", href: "/#legalitas" },
];