import type { WorkProject } from "@/types/portfolio";

/**
 * Daftar proyek & eksperimen web (draf sampel).
 * Ganti judul, peran, kredit, ringkasan, dan tautan dengan proyek asli Anda.
 */
export const FEATURED_WORK: WorkProject = {
  id: "pustaka-kamar-gelap",
  title: "Pustaka Komponen Kamar Gelap",
  year: "2026",
  role: "Perancangan antarmuka & kode frontend",
  credits: "Eksplorasi pribadi · Sampel arsip",
  summary:
    "Kumpulan token warna netral hangat, skala spasi 4px, dan komponen kontrol datar yang dirancang agar foto serta tulisan panjang tetap menjadi pusat perhatian",
  craftNote:
    "Di bawah ini Anda bisa mencoba langsung dua pasangan permukaan dan kepadatan untuk melihat bagaimana kontras serta napas ruang berubah tanpa menambah dekorasi",
  tags: ["Design system", "Tailwind CSS", "TypeScript"],
  previewImage: "/images/gallery/arsitektur/01.jpg",
  previewAlt: "Tangga beton diterpa garis cahaya sore keemasan",
  demoUrl: "",
  sourceUrl: "",
  statusLabel: "Eksplorasi sampel",
  isSample: true,
};

export const CLOSEUP_WORK: WorkProject = {
  id: "pencatat-cahaya-lensa",
  title: "Pencatat Cahaya & Lensa",
  year: "2025",
  role: "Konsep visual & prototipe interaktif",
  credits: "Eksplorasi pribadi · Sampel arsip",
  summary:
    "Antarmuka catatan lapangan sederhana untuk memasangkan foto dengan arah cahaya, bukaan lensa, dan cuaca saat bingkai diambil",
  craftNote:
    "Didesain dalam format sempit menyerupai lembar kontak agar mudah dibaca dengan satu tangan ketika berjalan membawa kamera",
  tags: ["React", "Next.js", "Fotografi"],
  previewImage: "/images/gallery/arsitektur/03.jpg",
  previewAlt: "Fasad bangunan modern berkisi horizontal dengan sudut kaca gelap",
  demoUrl: "",
  sourceUrl: "",
  statusLabel: "Prototipe sampel",
  isSample: true,
};

export const WORK_PROJECTS: WorkProject[] = [
  FEATURED_WORK,
  CLOSEUP_WORK,
  {
    id: "indeks-bacaan-pribadi",
    title: "Indeks Bacaan Pribadi",
    year: "2025",
    role: "Arsitektur informasi & frontend",
    credits: "Eksplorasi pribadi · Sampel arsip",
    summary:
      "Katalog buku, esai web, dan kutipan pilihan yang dapat difilter menurut topik tanpa rak ikon atau lencana berlebihan",
    craftNote:
      "Mengutamakan kecepatan pindai judul dan tanggal terbit menggunakan angka tabular dalam satu kolom bacaan",
    tags: ["Next.js", "TypeScript", "Editorial"],
    previewImage: "/images/gallery/alam/01.jpg",
    previewAlt: "Puncak pegunungan diselimuti kabut tipis di pagi hari",
    demoUrl: "",
    sourceUrl: "",
    statusLabel: "Draf sampel",
    isSample: true,
  },
  {
    id: "arsip-sketsa-gerak",
    title: "Arsip Sketsa Gerak",
    year: "2024",
    role: "Desain interaksi & motion",
    credits: "Eksplorasi pribadi · Sampel arsip",
    summary:
      "Catatan transisi antarmuka berkecepatan tenang yang menjaga orientasi mata saat panel dibuka atau susunan kartu berubah",
    craftNote:
      "Seluruh gerak berhenti pada satu kurva perlambatan agar terasa konsisten dan mematuhi preferensi reduced motion",
    tags: ["Motion", "CSS", "Aksesibilitas"],
    previewImage: "/images/gallery/jalanan/05.jpg",
    previewAlt: "Jalanan malam kota dengan pantulan cahaya lampu hangat",
    demoUrl: "",
    sourceUrl: "",
    statusLabel: "Draf sampel",
    isSample: true,
  },
];
