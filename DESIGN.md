---
name: Personal Web — Portofolio
description: Situs portofolio pribadi bernuansa studio fotografer, gelap dan hangat dengan satu aksen kuning safelight.
colors:
  ink: "#09090b"
  ink-raised: "#1c1c21"
  ink-deep: "#0f0f12"
  paper: "#fafafa"
  white: "#ffffff"
  ash: "#a1a1aa"
  ash-body: "#c9c9d0"
  graphite: "#71717a"
  safelight-amber: "#ffcd75"
  hairline: "rgba(255, 255, 255, 0.1)"
  glass: "rgba(255, 255, 255, 0.05)"
  gallery-bg: "#09090b"
  gallery-fg: "#fafafa"
  gallery-muted: "#a1a1aa"
  tile-a: "#3f3f46"
  tile-b: "#18181b"
  instagram-start: "#f58529"
  instagram-mid: "#dd2a7b"
  instagram-end: "#8134af"
  tiktok-cyan: "#25f4ee"
  tiktok-red: "#fe2c55"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 8vw, 96px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(34px, 5vw, 56px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(20px, 3vw, 26px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "10px"
  md: "14px"
  card: "16px"
  lg: "20px"
  xl: "36px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "56px"
  section: "100px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  button-primary-hover:
    backgroundColor: "#e4e4e7"
  button-ghost:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  tag:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "#e4e4e7"
    rounded: "{rounded.pill}"
    padding: "3px 12px"
  category-card:
    backgroundColor: "{colors.tile-dark-b}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    height: "320px"
  bento-item:
    backgroundColor: "{colors.tile-dark-b}"
    textColor: "{colors.white}"
    rounded: "12px"
  flip-card:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    width: "250px"
    height: "330px"
  music-player:
    backgroundColor: "rgba(110, 110, 116, 0.38)"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    width: "360px"
---

# Design System: Personal Web — Portofolio

## Overview

**Creative North Star: "Studio Fotografer"**

Situs ini diperlakukan seperti ruang kerja seorang fotografer: ruangannya gelap supaya karya yang menyala, rapinya terasa dari jarak dan garis tipis, dan nuansa personalnya muncul lewat satu cahaya hangat kuning (safelight, lampu kamar gelap). Tidak ada dekorasi yang bersaing dengan foto dan teks. Hangat berasal dari satu aksen dan nada hitam yang tidak dingin, bukan dari warna yang ramai.

Kepribadiannya tenang, percaya diri, dan sedikit sinematik. Kerapatan sedang: banyak ruang napas antar bagian (sekitar 100px vertikal), isi bacaan dibatasi lebar nyaman, dan hampir semua struktur dibangun dari garis tipis, bukan kotak berbayang. Seluruh situs—termasuk galeri, halaman kategori, dan penampil foto—konsisten menggunakan latar gelap Ink (`#09090b`) di semua perangkat dan browser.

Penolakan visual yang sudah dikonfirmasi: hero harus ringkas, tanpa kartu statistik, marquee keahlian, atau badge status.

**Key Characteristics:**
- Latar hitam hangat dengan satu aksen kuning (#ffcd75) yang dipakai sangat hemat.
- Judul bergaya display Bricolage Grotesque, isi Inter.
- Garis tipis (hairline) dan kaca buram menggantikan bayangan tebal.
- Satu momen gerak per bagian, bukan animasi di mana-mana.
- Seluruh halaman—termasuk galeri dan halaman kategori—selaras dalam mode gelap (#09090b).

## Colors

Palet gelap hangat dengan satu cahaya aksen. Warna lain hanya hadir sebagai merek platform sosial atau latar placeholder foto.

### Primary
- **Safelight Amber** (#ffcd75): satu-satunya aksen. Dipakai untuk garis dan nomor aktif pada timeline, huruf pertama logo perusahaan, garis bawah tautan email, cincin fokus keyboard, warna seleksi teks, dan ujung gradasi nama di hero.

### Neutral
- **Ink** (#09090b): latar halaman utama, hero, tentang, pengalaman, dan sosial.
- **Ink Raised** (#1c1c21) dan **Ink Deep** (#0f0f12): dua ujung gradasi permukaan kartu flip.
- **Paper** (#fafafa): teks utama di atas Ink.
- **Ash** (#a1a1aa): teks sekunder, label, keterangan, dan deskripsi.
- **Ash Body** (#c9c9d0): paragraf bacaan panjang di bagian Tentang saya.
- **Graphite** (#71717a): nomor timeline yang belum tercapai garis.
- **Hairline** (rgba(255,255,255,0.1)) dan **Glass** (rgba(255,255,255,0.05)): garis pemisah, border, dan isi tombol ghost.
- **Galeri & halaman kategori**: latar `#09090b` (Ink), teks `#fafafa` (Paper), teks sekunder `#a1a1aa` (Ash), terpisah dengan garis tipis `1px` Hairline.
- **Tile** (`#3f3f46` ke `#18181b`): latar placeholder foto sebelum gambar asli dipasang.

### Brand (hanya di avatar kartu sosial)
- **Instagram** (#f58529, #dd2a7b, #8134af) dan **TikTok** (#25f4ee, #fe2c55): gradasi lingkaran avatar placeholder.

### Named Rules
**The One Light Rule.** Safelight Amber dipakai pada kurang dari 5% permukaan layar. Kelangkaannya yang membuatnya terasa seperti cahaya, bukan dekorasi.

**The Warm Black Rule.** Hitam tidak pernah murni #000 untuk permukaan besar; pakai Ink (#09090b) atau turunannya.

## Typography

**Display Font:** Bricolage Grotesque (dengan Helvetica Neue, Arial, sans-serif)
**Body Font:** Inter (dengan system-ui, sans-serif)

**Character:** Bricolage membawa kehangatan dan sedikit keunikan pada judul, Inter menjaga bacaan tetap netral dan bersih. Perbedaan kontras antar keduanya cukup untuk membedakan suara "karya" dan suara "informasi".

### Hierarchy
- **Display** (500, clamp(36px, 5.2vw, 64px), 1.06, tracking -0.03em): judul hero solid `#fafafa` dengan baris identitas `14px` senyap di atasnya.
- **Headline** (500, clamp(28px, 3.6vw, 40px), 1.15, tracking -0.02em): judul bagian Tentang saya, Pengalaman, Karya Web, Galeri, Sosial, serta halaman kategori (clamp 28 sampai 44px).
- **Title** (500, 20px, 1.25): nama posisi di timeline, judul proyek, judul kartu kategori, dan kartu sosial.
- **Body** (400, 16 sampai 18px, 1.6 sampai 1.7): paragraf bacaan dibatasi 58 sampai 62ch.
- **Label** (400 sampai 500, 12 sampai 14px): subjudul kartu, tag, tombol, indeks tabular, dan keterangan. Tidak ada teks di bawah `12px` dan tidak memakai huruf kapital berjarak lebar.
- Tanpa eyebrow/kicker berkapital maupun garis bawah dekoratif pada judul bagian.

### Named Rules
**The No Shouting Rule.** Tidak ada label huruf kapital dengan letter-spacing lebar. Hierarki dibangun dari ukuran, bobot, dan warna.

## Layout

Satu halaman gulir vertikal dengan urutan: loading, hero, tentang saya, pengalaman, karya web, galeri, sosial, footer. Setiap bagian dipisah garis tipis di atasnya. Container utama selebar maksimum 1200px dengan padding samping 24px; bagian bacaan lebih sempit (Pengalaman 860px, Karya Web 960px, Sosial 960px, halaman kategori 960px, galeri 1280px). Padding vertikal bagian sekitar 100 sampai 120px.

Hero memakai dua kolom (7fr dan 5fr) mulai 960px, satu kolom di bawahnya. Tentang saya memakai foto di kiri (4fr) dan teks di kanan (7fr) mulai 900px, dengan foto menempel saat gulir. Kartu kategori galeri: 1 kolom, 2 kolom mulai 600px, 4 kolom mulai 980px, jarak 16px, tinggi 320px. Halaman kategori memakai grid bento selebar maksimum 896px: 1 kolom, 3 kolom mulai 640px, 4 kolom mulai 768px, jarak 12px, tinggi baris dasar 60px; foto tinggi menempati 3 baris dan foto lebar 2 kolom dan 2 baris.

Breakpoint yang dipakai: 600, 640, 768, 900, 960, 980 piksel.

## Elevation & Depth

Datar berundak (*tonal surface steps*). Kedalaman dibangun dari perbedaan tingkat permukaan gelap (`#09090b` -> `#121215` -> `#1a1a1f`), garis tipis `rgba(250, 250, 250, 0.09)`, dan sorotan tepi atas halus (`inset 0 1px 0 rgba(255, 255, 255, 0.08)`), tanpa bayangan tebal atau *blob* radial.

### Named Rules
**The Hairline First Rule.** Pisahkan bagian dengan garis 1px Hairline dan tingkatan permukaan gelap sebelum memikirkan bayangan.

## Shapes

Seluruh spasi mengikuti grid `4px` dengan radius bersarang konsisten (`inner = outer - padding`): `6px` untuk tag dan thumbnail dock, `8px`–`10px` untuk tombol dan kontrol, `12px` untuk kartu kategori/navigasi/bento, `16px` untuk bingkai potret & kartu sosial, dan `24px` untuk sasis pemutar musik matte. Lingkaran hanya untuk indikator dot (`6px`) dan medali avatar sosial.

## Components

### Buttons & Controls
- **Primary (`solid`):** radius `10px`, tinggi `44px`, latar `#fafafa`, teks Ink `#09090b`. Hover `#e4e4e7`, tekan `scale(0.98)`.
- **Ghost (`ghost`):** radius `10px`, tinggi `44px`, latar `#1a1a1f`, border `rgba(250,250,250,0.09)`, sorotan atas halus `inset 0 1px 0 rgba(255,255,255,0.10)`.

### Icons & Tags
- **Ikon (`lucide-react`):** satu set ikon garis dengan ukuran `16px`–`20px`, `strokeWidth={1.5}`, memakai warna teks sekunder/redup (`#9898a2` / `#c4c4cc`).
- **Tag:** radius `6px`, latar `#16161a`, border `rgba(250,250,250,0.08)`, teks `#c4c4cc`, ukuran `12px`.

### Category Card (galeri)
Tinggi `320px`, radius `12px`, border Hairline `rgba(250,250,250,0.09)`, gambar penuh dengan gradasi gelap terbaca dari bawah. Saat hover/fokus: kartu tersorot memperjelas border sementara kartu lain meredup lembut ke `opacity: 0.72` (tanpa pembesaran skala atau blur).

### Bento Item (halaman kategori)
Container `896px`, jarak `12px`, tinggi baris dasar `60px`; 1 kolom di layar kecil, 3 kolom mulai `640px`, 4 kolom mulai `768px`. Item berradius `12px` dengan overlay teks minimal `12px`. Bisa ditekan lalu diseret untuk menukar urutan, atau digeser lewat keyboard (`Shift + Panah`).

### Navigation
Bilah melayang di atas tengah layar: radius `12px`, padding `4px`, latar `rgba(18,18,21,0.88)`, blur `12px`, border Hairline. Empat tautan (`Beranda`, `Tentang`, `Karya`, `Galeri`) ukuran `13px`, tinggi `32px`, radius dalam `8px` (`12 - 4`), dengan scroll-spy aktif + titik `6px` Safelight Amber.

### Signature: Music Player (hero)
Sasis kamar gelap matte radius `24px`, padding `16px`, latar `#141418`, border Hairline: sampul album kotak (`rounded-[8px]` = `24 - 16`), metadata tabular `12px`, judul `18px`, kontrol ikon `lucide-react` (`strokeWidth={1.5}`), slider progres (`4px` + thumb `10px`), serta slider volume (thumb `16px`).

### Signature: Experience Timeline
Garis vertikal `2px` Hairline dengan isian Safelight Amber yang dianimasikan lewat `transform: scaleY()` mengikuti gulir. Indeks angka tabular berubah dari `#85858f` ke Safelight Amber saat garis mencapainya. Ikon metadata (`Calendar`, `Layers`, `Flag`) memakai warna redup `#9898a2`.

### Signature: Work Showcase (`#karya`)
Daftar editorial baris berpemisah garis 1px Hairline (lebar 960px): nomor indeks tabular, judul `20px`, tahun, ringkasan `15px`, tag `6px`, dan tombol Demo/Kode `8px`.

### Signature: Flip Card (sosial)
`256 × 320px`, radius `16px`, permukaan gelap berundak `#17171b -> #111114` dengan border Hairline, medali avatar matte `#1e1e24`, angka tabular `20px`, dan tombol aksi `rounded-[8px]`. Berputar `420ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) saat hover, ketuk, atau Enter/Spasi.

### Signature: Photo Viewer
Panel gelap konsisten (`--viewer-bg: rgba(9, 9, 11, 0.9)`) dengan tombol kontrol persegi tumpul `40×40px` (`rounded-[8px]`, ikon `lucide-react`), penghitung `1 / N`, foto `16:9` berborder Hairline, caption minimal `12px`, swipe sentuh mobile, dan **Contact-Sheet Thumbnail Dock** lurus di bawah layar (`rounded-[12px]`, latar `rgba(18,18,21,0.92)`, thumbnail `rounded-[6px]`, item aktif ditandai border & ring Safelight Amber `#ffcd75`).

## Motion

Satu kurva easing di seluruh situs: `cubic-bezier(0.22, 1, 0.36, 1)`. Hero tampil tenang tanpa parallax maupun *ambient blob*; kartu galeri dan tombol tidak memakai `hover:scale` maupun `transition-all`. Dengan `prefers-reduced-motion`, semua transisi dan animasi nol serta garis timeline terisi penuh (`scaleY(1)`).

- **Loading:** angka 0 ke 100 selama `0,25` detik (ease-out kubik), lalu tirai naik `240ms` (`cubic-bezier(0.22,1,0.36,1)`), tampil sekali per sesi (`sessionStorage`).
- **Hero:** blok teks dan pemutar musik masuk singkat (`translateY(10px) -> 0`, `400ms`, jeda `50ms` per blok), tanpa parallax.
- **Tentang saya:** potret terbuka dari atas ke bawah lewat `clip-path` dalam `500ms`.
- **Timeline:** isian garis Safelight Amber memakai `transform: scaleY()` berbasis rasio gulir.
- **Galeri, Bento & Penampil Foto:** transisi terarah `180ms–360ms` tanpa pegas memantul; drag-and-drop bento tetap mempertahankan logika tukar posisi responsif.
- **Flip card:** putar `420ms` (`cubic-bezier(0.22, 1, 0.36, 1)`).

## Do's and Don'ts

### Do:
- **Do** pakai Safelight Amber (#ffcd75) hanya untuk satu atau dua sentuhan per layar (garis & indeks timeline, dot nav aktif, tautan kontak, border thumbnail dock aktif, focus ring).
- **Do** pisahkan bagian dengan garis 1px Hairline, bukan bayangan atau kotak tebal.
- **Do** jaga seluruh situs—termasuk galeri, halaman kategori, dan penampil foto—tetap gelap konsisten (`#09090b`) di semua perangkat.
- **Do** jaga spasi tetap di grid `4px`, radius bersarang konsisten, bobot judul `400–600`, serta ikon `lucide-react` `strokeWidth={1.5}`.
- **Do** hormati `prefers-reduced-motion`: parallax dimatikan, garis timeline terisi penuh, transisi nol.
- **Do** beri cincin fokus Safelight Amber (2px, offset 3px) di setiap elemen interaktif.

### Don't:
- **Don't** menambah kartu statistik, marquee keahlian, atau badge status ke hero.
- **Don't** pakai teks gradasi di luar nama di hero dan judul halaman kategori (mengikuti komponen referensi).
- **Don't** pakai huruf kapital berjarak lebar sebagai label.
- **Don't** menumpuk kartu di dalam kartu atau menambahkan border tebal dan bayangan di bagian gelap.
- **Don't** mengisi placeholder dengan klaim palsu; teks berkurung `[...]` dan angka contoh harus diganti dengan data nyata sebelum rilis.

## Handoff Development (React + Tailwind + shadcn + TypeScript)

**Pemetaan token ke shadcn/Tailwind.** Letakkan warna sebagai variabel CSS di `globals.css` dan petakan ke nama shadcn: `--background: #09090b`, `--foreground: #fafafa`, `--muted-foreground: #a1a1aa`, `--border: rgba(255,255,255,.1)`, `--primary: #ffffff` (tombol), `--accent: #ffcd75`, `--radius: 14px`. Untuk galeri dan penampil foto gunakan token gelap tetap (`--g-bg: #09090b`, `--g-fg: #fafafa`, `--g-muted: #a1a1aa`, `--viewer-bg: rgba(9,9,11,0.84)`). Daftarkan font Bricolage Grotesque (700) dan Inter (400, 500) lewat `@fontsource` atau `next/font`, lalu petakan ke `fontFamily.display` dan `fontFamily.sans`.

**Pemetaan komponen (saran struktur).**

| Bagian di HTML | Komponen React |
| --- | --- |
| `#loader` | `Loader.tsx` |
| `.nav` | `Navbar.tsx` |
| `#beranda` + `.mp` | `Hero.tsx`, `MusicPlayer.tsx` |
| `#tentang` | `About.tsx` |
| `#pengalaman` | `ExperienceTimeline.tsx` |
| `#galeri` + `.cards` | `GallerySection.tsx`, `CategoryCard.tsx` |
| `#cat` | halaman `/galeri/[slug]`, `BentoGallery.tsx` |
| `#lb` | `PhotoViewer.tsx` |
| `#sosial` | `SocialFlipCards.tsx`, `FlipCard.tsx` |

**Data terpisah.** Pindahkan array `EXP`, `GALLERY`, `SOCIALS`, dan `TRACK` ke `data/*.ts` dengan tipe TypeScript (`ExperienceItem`, `GalleryCategory`, `Photo`, `SocialAccount`, `Track`).

**Perilaku yang perlu diperhatikan saat porting.**
- Ganti routing hash `#galeri-<id>` dengan rute `/galeri/:id`; tombol Back browser tetap berfungsi.
- Gerak berbasis gulir (parallax hero, garis timeline) bisa memakai `motion` (`useScroll`, `useTransform`) atau tetap CSS plus `requestAnimationFrame`.
- Ilustrasi SVG placeholder hanya sementara; ganti dengan `<img>` (atau `next/image`) dan siapkan `alt` yang bermakna.
- Pemutar musik: isi `src` audio dan `cover`; progres sebelumnya hanyalah simulasi waktu.
- Semua teks berkurung `[...]` dan angka statistik sosial adalah placeholder.
