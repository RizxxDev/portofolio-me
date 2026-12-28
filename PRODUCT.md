# Product Brief — Buku Catatan Digital (Monograf Arang Gelap)

## Purpose
Ruang personal / *digital garden* berbahasa Indonesia untuk menyimpan eksperimen antarmuka web, seri foto dalam format lembar kontak (*contact sheet*), esai singkat, daftar putar musik, perjalanan kerja, dan informasi kontak tanpa nada menjual jasa.

## Aesthetic Direction (Taste Skill 2.6 — `sentence`)
- **World:** Monograf Arang Gelap — kertas arsip malam (`#111110`), lembaran permukaan (`#181816` / `#22211e`), tinta krem (`#efece6`), batu hangat (`#b4aea4`), meta (`#969086`), dan aksen okre redup (`#d9a65e`).
- **Typography:** Satu keluarga huruf **Figtree** (`400`, `500`, `600`) — judul ringan `400` dengan `tracking-[-0.015em]`, tautan menu `15px`, angka `tabular-nums`.
- **Opening:** Kalimat pembuka besar (`sentence`) dengan cuplikan foto di tengah jeda kalimat yang membuka pratinjau lembar kontak secara *in-place*.

## Sections (8 Distinct Sections)
1. **Pembukaan (`#beranda`)** — `OpeningSentence` + tombol `iris` (`Buka arsip`) + tautan `Lihat foto`.
2. **Sorotan Karya (`#sorotan`)** — `FeaturedWork` dengan spesimen interaktif permukaan (`Arang`/`Kertas`) & jarak (`Lapang`/`Padat`).
3. **Studi Dekat & Indeks Karya (`#karya`)** — `WorkArchive` dengan toggle `Lembar kontak`/`Catatan eksposur` serta switch `Daftar nama`/`Tampilan visual`.
4. **Lembar Kontak Fotografi (`#galeri`)** — `ContactSheetGallery` grid asimetris 12 kolom dengan keterangan di bawah foto menuju `/galeri/[slug]`.
5. **Catatan & Esai Singkat (`#catatan`)** — `GardenNotes` dengan filter topik dan laci baca di tempat (*in-place reading drawer*).
6. **Ruang Dengar (`#musik`)** — `ListeningRoom` horizontal dengan daftar lagu interaktif dan pratinjau audio transparan.
7. **Catatan Perjalanan Kerja (`#perjalanan`)** — `ExperienceLedger` 2 kolom kronologis.
8. **Tentang & Kolofon (`#tentang`)** — `AboutColophon` dengan potret 4:5, tombol `Salin` surel, tautan sosial tipografis, dan pengungkapan draf sampel.

## Data Ownership
Seluruh konten (profil, karya, catatan, pengalaman, galeri, lagu, dan tautan sosial) terpusat di `src/data/*.ts`. Konten bawaan diberi label sampel secara jujur agar pemilik dapat langsung menggantinya dengan data asli.
