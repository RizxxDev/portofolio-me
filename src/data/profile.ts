import type { ProfileData } from "@/types/portfolio";

/**
 * Data profil utama situs.
 * Ganti nilai di berkas ini dan folder src/data/ dengan identitas asli Anda.
 */
export const PROFILE: ProfileData = {
  name: "Nama Kamu",
  brandLabel: "Nama Kamu",
  siteTitle: "Nama Kamu — Buku Catatan Digital",
  siteDescription:
    "Ruang arsip personal berisi eksperimen antarmuka web, lembar kontak fotografi, catatan singkat, dan daftar putar.",
  openingBefore: "Buku catatan",
  openingAfter: "untuk antarmuka web, foto, dan esai",
  openingInlinePhoto: "/images/gallery/arsitektur/01.jpg",
  openingInlineAlt: "Tangga beton diterpa garis cahaya sore",
  openingSubtext:
    "Ruang arsip personal berisi eksperimen antarmuka, lembar kontak fotografi, catatan singkat, dan daftar putar yang menemani kerja sehari-hari",
  openingPrimaryCta: {
    label: "Buka arsip",
    href: "#sorotan",
  },
  openingSecondaryCta: {
    label: "Lihat foto",
    href: "#galeri",
  },
  aboutPhoto: "/images/portrait.jpg",
  aboutPhotoAlt: "Potret studio bernuansa lampu kamar gelap dengan kamera analog",
  aboutCaption: "Potret studio · Draf sampel",
  aboutHeading:
    "Ruang kerja tenang untuk antarmuka dan fotografi",
  aboutParagraphs: [
    "Saya seorang perancang dan pembangun antarmuka web yang menikmati ritme kerja pelan: membaca struktur sebelum memilih warna, dan menguji jarak sebelum menambah elemen baru. Di sini saya menyimpan eksperimen kecil, fragmen sistem desain, dan catatan proses agar tidak hilang di tumpukan berkas.",
    "Di luar layar, kamera menjadi cara melatih pengamatan. Foto arsitektur brutalist, lembah berkabut, sudut jalanan selepas hujan, dan detail dedaunan membantu saya memahami bagaimana cahaya mengatur fokus mata.",
  ],
  email: "halo@emailkamu.com",
  location: "Indonesia (ubah kota di src/data/profile.ts)",
  focusSummary: "Antarmuka web, sistem desain, fotografi arsitektur & jalanan",
  toolsSummary: "Figma, React, Next.js, kamera analog",
  colophonNote:
    "Seluruh nama, proyek, pengalaman, dan tulisan di situs ini adalah draf sampel. Ganti konten asli Anda langsung melalui folder src/data/.",
  footerText: "© 2026 Nama Kamu · Draf ruang personal",
};
