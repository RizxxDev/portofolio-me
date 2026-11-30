# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Motion (`motion/react`), mode standar Next.js (Vercel / Node.js) dengan dukungan `next/image` dan metadata dinamis per kategori galeri.

## Users

Pengunjung personal website — teman, kenalan, kolaborator kreatif, atau siapa saja yang penasaran dengan karya visual, perjalanan belajar, musik yang sedang diputar, dan akun media sosial pemilik situs.

## Product Purpose

Menjadi ruang etalase pribadi (*personal showcase*) yang santai dan hangat untuk menampilkan profil singkat, perjalanan & pengalaman, koleksi fotografi berdasarkan kategori, pemutar musik personal, dan tautan media sosial—tanpa penekanan rekrutmen atau penawaran jasa komersial.

## Positioning

Situs portofolio personal bernuansa *studio fotografer* berbahasa Indonesia sepenuhnya: ruang gelap hangat (`#09090b`) dengan satu aksen cahaya safelight (`#ffcd75`), di mana galeri fotografi dan interaksi taktil (pemutar musik, timeline bergulir, bento drag-to-reorder, lightbox dengan dock miring, dan kartu flip sosial) menjadi sorotan utama.

## Operating Context

- Bahasa situs: Bahasa Indonesia sepenuhnya dengan nada santai, jujur, dan personal.
- Navigasi utama ringkas (3 tautan: `Beranda`, `Tentang`, `Galeri`) dengan rute halaman kategori khusus `/galeri/[slug]`.
- Tirai loading awal hanya muncul sekali per sesi (`sessionStorage`) agar perpindahan kembali dari `/galeri/[slug]` ke `/#galeri` terasa instan.
- Bagian galeri, halaman kategori, dan penampil foto konsisten gelap (`#09090b`, selaras dengan palet Ink di seluruh situs).

## Capabilities and Constraints

- Seluruh data konten (profil, lagu, pengalaman, kategori & foto galeri, akun sosial) dipisahkan dalam modul TypeScript bertipe ketat (`src/data/*.ts`) sehingga pemilik dapat mengganti konten tanpa mengubah kode komponen.
- Hero harus tetap ringkas: dilarang menambahkan kartu statistik, marquee keahlian, atau badge status.
- Pemutar musik bekerja dalam mode simulasi waktu jika `TRACK.src` kosong, dan otomatis memutar audio nyata saat file audio lokal/URL diisikan.
- Urutan drag-and-drop bento galeri bersifat sementara per sesi tampilan halaman (tidak dipersistensikan lintas reload).

## Brand Commitments

- Identitas visual dikunci secara eksplisit oleh pemilik melalui `DESIGN (2).md` (`DESIGN.md`) dan prototipe HTML referensi ("Studio Fotografer", palet Ink `#09090b` + Safelight Amber `#ffcd75`, Bricolage Grotesque + Inter, komponen signature Music Player, Experience Timeline, Bento Gallery + Photo Viewer referensi, dan Flip Card sosial).

## Evidence on Hand

- Spesifikasi sistem desain lengkap di `DESIGN (2).md` (disinkronkan ke `DESIGN.md`) dan prototipe HTML referensi.
- Belum ada data diri nyata, foto pribadi, atau berkas MP3 dari pemilik saat build awal: seluruh teks placeholder (`Nama Kamu`, `[kotamu]`, `[profesi kamu]`, `[tahun]`, `halo@emailkamu.com`, angka statistik contoh) sengaja dipertahankan dengan jelas di `src/data/*.ts` tanpa mengarang klaim palsu.
- Foto sampel bergaya studio/fotografi (potret, sampul album, dan 28 foto across 4 kategori galeri) dibuat secara lokal di `public/images/` sebagai material demonstrasi yang siap diganti foto asli pemilik.

## Product Principles

1. **Karya di depan, antarmuka menyingkir** — ruang napas lega dan garis tipis membiarkan foto, teks, dan ritme halaman berbicara tanpa dekorasi berlebih.
2. **Satu cahaya, satu momen gerak** — aksen safelight digunakan sangat hemat dan setiap bagian memiliki satu interaksi khas yang terukur.
3. **Jujur & siap dipersonalisasi** — tidak ada klaim fiktif; seluruh konten mudah diperbarui dari satu folder `src/data/`.
4. **Hormat terhadap perangkat & preferensi pengunjung** — adaptasi `prefers-color-scheme` di galeri, `prefers-reduced-motion`, navigasi keyboard penuh, dan fokus terlihat jelas.

## Accessibility & Inclusion

- Seluruh elemen interaktif memiliki cincin fokus Safelight Amber (`2px solid #ffcd75`, `outline-offset: 3px`).
- Mendukung `prefers-reduced-motion: reduce` (menonaktifkan parallax & animasi gerak, mengisi timeline penuh secara langsung).
- Navigasi keyboard penuh untuk kartu galeri, item bento (buka & tukar urutan), penampil foto (`ArrowLeft`, `ArrowRight`, `Escape`), dan kartu flip sosial.
