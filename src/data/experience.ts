import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE_HEADER = {
  heading: "Tempat saya mahir dan tempat saya belajar",
} as const;

/**
 * Daftar jejak pengalaman & eksplorasi.
 * Ganti seluruh teks berkurung [...] dengan cerita asli Anda.
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Nama Perusahaan A",
    role: "Design Engineer",
    period: "2025 - Sekarang",
    logo: "",
    tags: ["React", "Figma", "Design system", "Tailwind"],
    highlight: "[Hal yang paling berkesan atau capaian utama di tempat ini]",
    description:
      "[Ceritakan secara singkat apa yang kamu kerjakan, eksplorasi yang dilakukan, dan pelajaran berharga selama berada di peran ini.]",
  },
  {
    id: "exp-2",
    company: "Nama Perusahaan B",
    role: "Frontend Engineer + Designer",
    period: "2023 - 2024, 1 tahun",
    logo: "",
    tags: ["React", "Next.js", "Figma", "CSS"],
    highlight: "[Momen atau pencapaian favorit selama di peran ini]",
    description:
      "[Ceritakan tanggung jawab utama, kolaborasi tim, dan hasil yang paling kamu banggakan di sini.]",
  },
  {
    id: "exp-3",
    company: "Nama Perusahaan C",
    role: "Freelance Designer",
    period: "2023, 5 bulan",
    logo: "",
    tags: ["Framer", "Motion design", "Visual design"],
    highlight: "[Sorotan proyek atau pengalaman penting di sini]",
    description:
      "[Ceritakan proyek lepas yang kamu kerjakan dan bagaimana prosesnya membentuk gaya visualmu sekarang.]",
  },
];
