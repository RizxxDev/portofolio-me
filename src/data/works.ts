import type { WorkProject } from "@/types/portfolio";

export const WORKS_HEADER = {
  heading: "Karya & eksperimen web",
  description:
    "Beberapa antarmuka, alat kecil, dan eksplorasi web yang pernah saya rancang dan bangun.",
} as const;

/**
 * Daftar proyek / eksperimen web.
 * Ganti judul, ringkasan, dan isi demoUrl / sourceUrl dengan tautan proyek asli Anda.
 */
export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "work-1",
    title: "[Nama Proyek Web Pertama]",
    year: "2026",
    summary:
      "[Ceritakan singkat apa yang dibuat, masalah kecil yang diselesaikan, atau hal yang menyenangkan saat membangun proyek ini.]",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demoUrl: "",
    sourceUrl: "",
    statusLabel: "Tautan siap diisi",
  },
  {
    id: "work-2",
    title: "[Eksperimen Antarmuka atau Alat Kecil]",
    year: "2025",
    summary:
      "[Jelaskan interaksi atau ide desain yang diuji coba di eksperimen ini dalam satu atau dua kalimat singkat.]",
    tags: ["React", "Motion", "UI Design"],
    demoUrl: "",
    sourceUrl: "",
    statusLabel: "Tautan siap diisi",
  },
  {
    id: "work-3",
    title: "[Situs atau Proyek Kolaborasi Pilihan]",
    year: "2024",
    summary:
      "[Ringkas peranmu pada tampilan maupun kode serta apa yang paling kamu sukai dari hasil akhirnya.]",
    tags: ["Figma", "CSS", "Frontend"],
    demoUrl: "",
    sourceUrl: "",
    statusLabel: "Tautan siap diisi",
  },
];
