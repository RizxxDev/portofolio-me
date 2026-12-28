import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE_HEADER = {
  heading: "Catatan perjalanan kerja",
} as const;

/**
 * Daftar riwayat peran & eksplorasi (draf sampel).
 * Ganti dengan pengalaman kerja atau proyek nyata Anda.
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-1",
    period: "2025 – Sekarang",
    role: "Design Engineer",
    company: "Studio Produk Digital (sampel)",
    focus: "Sistem desain, komponen antarmuka, dan kualitas interaksi web",
    lesson:
      "Menyatukan keputusan visual langsung di kode menghemat banyak bolak-balik dan membuat detail aksesibilitas terjaga sejak awal",
    isSample: true,
  },
  {
    id: "exp-2",
    period: "2023 – 2024",
    role: "Frontend Engineer & Designer",
    company: "Tim Produk Web (sampel)",
    focus: "Halaman editorial, navigasi cepat, dan tata letak responsif",
    lesson:
      "Kejernihan struktur bacaan di layar kecil selalu menjadi ujian terbaik sebelum menyempurnakan layar lebar",
    isSample: true,
  },
  {
    id: "exp-3",
    period: "2023",
    role: "Desainer & Pengembang Lepas",
    company: "Proyek Kolaborasi (sampel)",
    focus: "Situs personal, katalog visual, dan arah tipografi",
    lesson:
      "Mendengarkan cerita pemilik karya lebih penting daripada memaksakan gaya visual yang sedang ramai",
    isSample: true,
  },
];
