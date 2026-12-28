import type { ProfileData } from "@/types/portfolio";

/**
 * Data profil utama situs.
 * Ganti teks berkurung [...] dan "Nama Kamu" dengan identitas asli Anda.
 */
export const PROFILE: ProfileData = {
  name: "Nama Kamu",
  siteTitle: "Nama Kamu — Portofolio",
  siteDescription:
    "Ruang personal bernuansa studio fotografer — kumpulan karya, foto, cerita perjalanan, dan musik yang menemani.",
  loaderLabel: "Nama Kamu — Portofolio",
  heroHeadline: "Merancang antarmuka web dan memotret cahaya kota",
  heroLead:
    "Ruang personal berisi karya web, catatan pengalaman kerja, dan seri foto arsitektur, alam, serta jalanan",
  heroPrimaryCta: {
    label: "Lihat karya",
    href: "#karya",
  },
  heroSecondaryCta: {
    label: "Kenali saya",
    href: "#tentang",
  },
  // Ganti dengan foto profil Anda di public/images/ (disarankan rasio 4:5)
  aboutPhoto: "/images/portrait.jpg",
  aboutPhotoAlt: "Potret studio bernuansa lampu kamar gelap dengan kamera analog",
  aboutCaption: "Nama Kamu, [kotamu]",
  aboutHeading:
    "Merancang dan membangun ruang digital yang rapi serta nyaman dinikmati",
  aboutParagraphs: [
    "Saya [profesi kamu] yang tinggal di [kotamu]. Mulai tertarik pada dunia digital sejak [tahun], dan sejak itu terus menikmati proses membuat tampilan yang sederhana, jernih, dan terasa personal.",
    "Di luar layar, saya suka memotret. Foto arsitektur, lanskap berkabut, sudut jalanan malam, dan detail kecil di sekitar jadi cara saya melatih mata untuk melihat komposisi dan cahaya.",
  ],
  facts: [
    { label: "Fokus", value: "Web, UI/UX, Fotografi" },
    { label: "Alat favorit", value: "Figma, React, Tailwind" },
    {
      label: "Kontak",
      value: "halo@emailkamu.com",
      href: "mailto:halo@emailkamu.com",
    },
  ],
  footerText: "© 2026 Nama Kamu · Dibuat dengan penuh perhatian",
};
