---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/galeri/[slug]/page.tsx"]
---

# Surface Brief — Personal Web Portofolio (Home & Gallery)

- **Scope:** `/` (`src/app/page.tsx`) and `/galeri/[slug]` (`src/app/galeri/[slug]/page.tsx`)
- **Visitor Mode:** Experience
- **Audience & Job:** Pengunjung situs personal showcase santai yang ingin mengenal pemilik secara hangat, mendengarkan nuansa musik, menelusuri riwayat perjalanan, menikmati koleksi fotografi, dan terhubung ke akun sosial.
- **Constraints:** Bahasa Indonesia sepenuhnya; hero ringkas tanpa kartu statistik, marquee keahlian, atau badge status; hanya galeri & halaman kategori yang mengikuti `prefers-color-scheme`; data profil/riwayat/sosial tetap placeholder jujur dalam `src/data/*.ts`; loader tampil sekali per sesi.
- **Unresolved Decisions:** Data diri nyata, foto pribadi, dan file MP3 menunggu diisi pemilik melalui `src/data/*.ts` dan `public/`.

## Direction contract

- **THESIS:** Ruang kerja studio fotografer digital yang tenang dan gelap hangat tempat karya visual serta interaksi taktil memimpin, menolak template portofolio rekruter yang penuh kartu metrik, badge ketersediaan, dan daftar skill berderet.
- **OWN-WORLD:** Permukaan Ink (`#09090b`), garis pemisah Hairline (`rgba(255,255,255,0.1)`), satu cahaya Safelight Amber (`#ffcd75` < 5% area), tipografi Bricolage Grotesque + Inter, kartu kaca iOS pemutar musik, timeline vertikal bernomor, galeri adaptif terang/gelap dengan bento drag-to-reorder + photo viewer dock biru langit, dan kartu flip sosial.
- **STORY:** Pengunjung merasakan suasana ruang kreatif personal sejak tirai terbuka, berinteraksi dengan pemutar musik, membaca cerita singkat, mengikuti jejak pengalaman lewat garis cahaya bergulir, menjelajahi kategori foto hingga lightbox, dan membuka kanal sosial.
- **FIRST VIEWPORT:** Pill navigasi kaca 3 tautan di tengah atas; grid 7fr/5fr berisi judul display "Halo, saya Nama Kamu" (aksen gradasi putih-amber pada nama), satu paragraf singkat, dua tombol pill (`Lihat karya` putih solid sebagai aksi utama ke `#galeri` dan `Kenali saya` ghost) di kiri, serta pemutar musik kaca iOS `360px` di kanan dengan orb cahaya lembut dan cincin garis tipis parallax di latar.
- **FORM:** Pinned studio-photographer showcase — `seed: none (pinned)` "buattkan personal web sesuai dengan instruksi" + `DESIGN (2).md` ("Creative North Star: Studio Fotografer", palet `#09090b` & `#ffcd75`, Bricolage Grotesque + Inter, prototipe HTML referensi, serta pilihan `code-first` dari pengguna).
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
