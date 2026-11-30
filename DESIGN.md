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
- **Display** (700, clamp(44px, 8vw, 96px), 0.98, tracking -0.04em): hanya judul hero.
- **Headline** (700, clamp(34px, 5vw, 56px), 1.05, tracking -0.03em): judul bagian galeri dan halaman kategori (clamp 30 sampai 48px).
- **Statement** (700, clamp(30px, 4.4vw, 52px), 1.08): kalimat pembuka di bagian Tentang saya. Judul bagian Pengalaman dan Sosial memakai clamp(28px, 4vw, 44px).
- **Title** (700, clamp(20px, 3vw, 26px), 1.15, tracking -0.02em): nama posisi di timeline dan nama di kartu.
- **Body** (400, 17px, 1.7): paragraf, dibatasi 60 sampai 62ch.
- **Label** (500, 13 sampai 15px): subjudul kartu, tag, tombol, dan keterangan. Tidak memakai huruf kapital berjarak lebar.
- Tanpa eyebrow/kicker di atas judul bagian agar judul utama berdiri tegas.

### Named Rules
**The No Shouting Rule.** Tidak ada label huruf kapital dengan letter-spacing lebar. Hierarki dibangun dari ukuran, bobot, dan warna.

## Layout

Satu halaman gulir vertikal dengan urutan: loading, hero, tentang saya, pengalaman, karya web, galeri, sosial, footer. Setiap bagian dipisah garis tipis di atasnya. Container utama selebar maksimum 1200px dengan padding samping 24px; bagian bacaan lebih sempit (Pengalaman 860px, Karya Web 960px, Sosial 960px, halaman kategori 960px, galeri 1280px). Padding vertikal bagian sekitar 100 sampai 120px.

Hero memakai dua kolom (7fr dan 5fr) mulai 960px, satu kolom di bawahnya. Tentang saya memakai foto di kiri (4fr) dan teks di kanan (7fr) mulai 900px, dengan foto menempel saat gulir. Kartu kategori galeri: 1 kolom, 2 kolom mulai 600px, 4 kolom mulai 980px, jarak 16px, tinggi 320px. Halaman kategori memakai grid bento selebar maksimum 896px: 1 kolom, 3 kolom mulai 640px, 4 kolom mulai 768px, jarak 12px, tinggi baris dasar 60px; foto tinggi menempati 3 baris dan foto lebar 2 kolom dan 2 baris.

Breakpoint yang dipakai: 600, 640, 768, 900, 960, 980 piksel.

## Elevation & Depth

Hibrida yang condong ke datar. Kedalaman di bagian gelap dibangun dari garis tipis dan kaca buram, bukan bayangan. Bayangan hanya muncul pada objek yang "melayang" (pemutar musik, kartu galeri, penampil foto).

### Shadow Vocabulary
- **Floating glass** (`box-shadow: 0 30px 60px rgba(0,0,0,.35)`): pemutar musik di hero.
- **Gallery card** (`box-shadow: 0 10px 30px rgba(0,0,0,.18)`): kartu kategori galeri.
- **Viewer stage** (`box-shadow: 0 30px 80px rgba(0,0,0,.5)`): foto besar di penampil.
- **Backdrop blur:** nav 14px, penampil foto 18px, dock thumbnail 20px, pemutar musik 24px.

### Named Rules
**The Hairline First Rule.** Pisahkan bagian dengan garis 1px Hairline sebelum memikirkan bayangan.

## Shapes

Bahasa bentuk membulat dan lembut, tanpa sudut tajam: pill (999px) untuk tombol, tag, dan nav; 10 sampai 20px untuk kartu dan item galeri; 36px hanya untuk pemutar musik yang meniru kartu pemutar iOS. Avatar dan lingkaran memakai 50%. Foto dipotong dengan `object-fit: cover`. Pembatas utama di bagian gelap adalah garis 1px Hairline.

## Components

### Buttons
- **Shape:** pill (999px).
- **Primary:** latar putih #ffffff, teks Ink, padding 14px 26px. Hover: latar #e4e4e7 dan skala 1.03.
- **Ghost:** latar Glass, border Hairline, teks Paper. Hover: latar putih 12%.

### Tag
Latar putih 8%, teks #e4e4e7, pill, padding 3px 12px, ukuran 13px. Dipakai untuk daftar keahlian di timeline.

### Category Card (galeri)
Tinggi 320px, radius 16px, gambar atau ilustrasi penuh dengan gradasi hitam dari bawah untuk keterbacaan, subjudul dan judul di kiri bawah. Saat kursor di atas satu kartu: kartu itu membesar (1.05) dan tajam; kartu lain mengecil (.97), memudar (opacity .6), dan buram 2px. Efek redup dimatikan di layar sentuh. Bisa difokus keyboard dengan cincin Safelight Amber.

### Bento Item (halaman kategori)
Mengikuti komponen referensi interactive-bento-gallery. Container 896px, jarak 12px, tinggi baris dasar 60px; 1 kolom di layar kecil, 3 kolom mulai 640px, 4 kolom mulai 768px. Item berradius 12px dengan pola tinggi (1 kolom, 3 baris) dan lebar (2 kolom, 2 baris) bergantian. Hover: membesar 1.02 dan overlay judul memudar masuk. Bisa ditekan lalu diseret (mouse langsung, layar sentuh tahan 350 ms): bila jarak seret melebihi 50px foto berpindah satu posisi sesuai arah, bila tidak foto kembali ke tempatnya dengan pegas. Tidak ada penanda tujuan saat menyeret. Detail di bagian Motion.

### Navigation
Pill kaca melayang di atas tengah layar: latar rgba(9,9,11,.82) agar kontras tautan tetap ≥4,5:1 saat melayang di atas galeri terang, blur 14px, border Hairline. Empat tautan (`Beranda`, `Tentang`, `Karya`, `Galeri`) ukuran 12–13px warna #f4f4f5 dengan scroll-spy aktif (`bg-white/14` + titik 4px Safelight Amber); hover memberi latar putih 10%.

### Signature: Music Player (hero)
Kartu abu-abu kaca bergaya iOS, radius 36px, lebar maksimum 360px: sampul kotak (radius 22px), label perangkat + indeks playlist + status pratinjau visual saat `src` kosong, judul dan artis, ikon AirPlay atau tautan eksternal opsional, slider lagu dengan thumb kecil, tiga kontrol (lagu sebelumnya, putar atau jeda, lagu berikutnya), slider volume dengan thumb besar 26px. Mulai dalam keadaan jeda saat `src` kosong dan berputar otomatis saat berkas audio diisi.

### Signature: Experience Timeline
Garis vertikal 2px Hairline dengan isian Safelight Amber yang tumbuh mengikuti gulir. Nomor di atas garis (latar Ink menutup garis di belakangnya) berubah dari Graphite ke Safelight Amber saat garis mencapainya. Tiap entri: logo (huruf pertama bila belum ada gambar), perusahaan, posisi, periode, tag, pencapaian, deskripsi.

### Signature: Work Showcase (`#karya`)
Daftar editorial baris berpemisah garis 1px Hairline (lebar 960px) di antara Pengalaman dan Galeri Foto: nomor indeks tabular, judul proyek, tahun, ringkasan singkat, tag teknologi, dan tautan Demo/Kode atau label status halus.

### Signature: Flip Card (sosial)
250 kali 330px, radius 20px, dua sisi gradasi Ink Raised ke Ink Deep. Depan: avatar 96px, nama, `@username`. Belakang: bio, tiga angka, tombol putih ke akun. Berputar 0.5 detik (ease-out) saat hover, ketuk di layar sentuh, atau tekan Enter/Spasi di keyboard.

### Signature: Photo Viewer
Mengikuti komponen referensi: panel kaca buram gelap konsisten (`--viewer-bg: rgba(9, 9, 11, 0.84)`) di bagian atas layar (penuh di ponsel, 90vh mulai 640px, 620px mulai 768px) berisi foto 16:9 berradius 8px dengan judul, keterangan, dan slot metadata kamera opsional di bawahnya, penghitung `1 / N` di kiri atas, panah kiri/kanan 44px, tombol tutup bulat 44px di kanan atas, swipe sentuh mobile, dan dock thumbnail miring berwarna kaca biru langit yang bisa digeser. Klik foto besar atau backdrop untuk menutup; fokus terjebak di dalam dialog dan kembali ke tile saat ditutup.

## Motion

Satu momen gerak per bagian. Yang dianimasikan hanya transform dan opacity (ditambah filter pada hover kartu kategori). Gerak keluar cepat lalu berhenti halus; pantulan hanya dipakai sangat sedikit pada galeri (pegas komponen referensi). Dengan `prefers-reduced-motion`, semua transisi dan animasi nol, parallax mati, dan garis timeline langsung terisi penuh.

- **Loading:** angka 0 ke 100 selama 0,25 detik (ease-out kubik), lalu tirai naik 0,23 detik (`cubic-bezier(.76,0,.24,1)`), hanya tampil sekali per sesi (`sessionStorage`) agar LCP tetap cepat dan navigasi balik dari galeri instan.
- **Hero:** elemen naik 22px sambil muncul, 0,8 detik ease-out, jeda 110ms antar elemen. Parallax: teks 0,14 (juga memudar), cahaya 0,35 dan 0,18, cincin 0,28, pemutar musik -0,22.
- **Tentang saya:** foto terbuka dari atas ke bawah lewat `clip-path`, 1,1 detik (`cubic-bezier(.16,1,.3,1)`).
- **Timeline:** isian garis mengikuti gulir; nomor berganti warna dalam 0,4 detik.
- **Kartu kategori:** transform, opacity, dan filter 0,5 detik ease. Kartu yang disorot membesar (1.05) dan tajam; kartu lain mengecil (.97), memudar (opacity .6), dan buram 2px. Hanya di perangkat dengan hover; fokus keyboard memberi efek sama.
- **Halaman kategori:** panel masuk 0,45 detik (`cubic-bezier(.16,1,.3,1)`, naik 24px). Judul dan deskripsi naik 20px sambil muncul (0,5 detik, deskripsi tertunda 0,1 detik). Foto bento masuk bergiliran dengan pegas (kekakuan 350, redaman 25): dari bawah 50px, skala .9, transparan; jeda 150ms per foto, maksimal 10 foto. Overlay judul memudar masuk 0,2 detik.
- **Seret untuk menukar urutan:** mouse, tekan lalu geser langsung (ambang 4px). Layar sentuh, tahan 350 ms (ada getar singkat bila didukung), lalu seret; menggeser sebelum itu dianggap gulir biasa. Foto mengikuti kursor penuh tanpa bayangan atau penanda tujuan. Dilepas dengan jarak (x + y) lebih dari 50px: foto pindah satu posisi sesuai arah dan foto lain meluncur ke tempat baru 380ms. Jarak lebih kecil: foto kembali dengan pegas (kekakuan 500, redaman 30). Urutan belum disimpan setelah halaman dimuat ulang.
- **Penampil foto:** panel membesar dari skala .98 dengan pegas (400, 30); foto besar masuk dengan pegas (500, 30, massa .5) dari bawah 20px dan skala .97. Thumbnail dock miring ±15°; yang aktif naik 8px, membesar 1.2, dan bercahaya; saat hover membesar 1.3 dan naik 10px dengan sedikit pantulan.
- **Video:** diputar hanya saat terlihat dan dijeda saat keluar layar; cincin putar kecil tampil selama buffering.
- **Flip card:** putar 0,5 detik ease-out.

## Do's and Don'ts

### Do:
- **Do** pakai Safelight Amber (#ffcd75) hanya untuk satu atau dua sentuhan per layar.
- **Do** pisahkan bagian dengan garis 1px Hairline, bukan bayangan atau kotak tebal.
- **Do** jaga seluruh situs—termasuk galeri, halaman kategori, dan penampil foto—tetap gelap konsisten (`#09090b`) di semua perangkat.
- **Do** jaga satu momen gerak per bagian: tirai loading, parallax hero, foto "terbuka" di Tentang saya, garis timeline, kartu kategori, putaran flip.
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
