# Design System — Monograf Arang Gelap (`sentence`)

## Direction (Taste Skill 2.6)
- **Layout grammar:** `sentence` (seed `996748754`, family `type`, nav `corner`, motion `slide`, button `iris`, paint `edge`).
- **Character:** Tenang, literer, arsip malam yang hangat.
- **No-slop discipline:** Tanpa tirai `Loader`, tanpa `FlipCard` 3D, tanpa `01/02/03`, tanpa eyebrow berkapital, tanpa panah rutin `→`, tanpa teks gradasi, tanpa glow atau *radial blob*, tanpa teks di atas detail foto pada lembar kontak utama.

## Color Tokens
| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#111110` | Latar utama arang hangat |
| `--surface` | `#181816` | Lembaran kartu, laci baca, konsol dengar, bingkai foto |
| `--raised` | `#22211e` | Permukaan kontrol aktif & hover |
| `--fg` | `#efece6` | Tinta kertas utama |
| `--fg-secondary` | `#b4aea4` | Paragraf bacaan & tautan sekunder |
| `--fg-muted` | `#969086` | Tanggal, kredit, metadata, ikon redup |
| `--edge` | `rgba(239, 236, 230, 0.11)` | Batas tepi 1px |
| `--edge-strong` | `rgba(239, 236, 230, 0.24)` | Batas kontrol & hover |
| `--accent` | `#d9a65e` | Okre kamar gelap (<5% layar: fokus, nav aktif, border aktif) |

## Typography (`Figtree`)
- Keluarga tunggal: **Figtree** (`400`, `500`, `600`) via `next/font/google`.
- Display opening `<h1>`: `400`, `clamp(30px, 5vw, 60px)`, `leading-[1.16]`, `tracking-[-0.015em]`.
- Judul bagian `<h2>`: `400`, `clamp(26px, 3.2vw, 40px)`, `leading-[1.15]`, `tracking-[-0.015em]`.
- Navigasi: `500`, `15px` (sudut kanan atas desktop, kolaps menjadi tombol `Menu` di bawah `768px`).
- Paragraf isi: `400`, `16px`, `leading-[1.68]`, lebar maksimal `54ch–58ch`.
- Metadata & angka: minimal `12px`, `tabular-nums`.

## Controls & Motion
- **Primary action:** Tombol `iris` (`.ts-iris-btn`) dengan radius `8px`, tirai melingkar `#efece6` yang membesar saat hover/fokus.
- **Motion curve:** Tunggal `cubic-bezier(0.22, 1, 0.36, 1)` dengan `MotionConfig reducedMotion="user"`.
- **Interactive flows:** Pratinjau lembar kontak *slide* di dalam kalimat pembuka; spesimen langsung di Sorotan Karya; toggle close-up & mode `Daftar nama`/`Tampilan visual` di Indeks Karya; filter topik + laci baca dengan *focus return* di Catatan; pemilih lagu di Ruang Dengar; serta drag/keyboard reorder + `PhotoViewer` di `/galeri/[slug]`.
