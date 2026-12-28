import type { GardenNote } from "@/types/portfolio";

/**
 * Daftar catatan / esai singkat di digital garden (draf sampel).
 * Ganti isi, tanggal, dan topik dengan tulisan asli Anda.
 */
export const GARDEN_NOTES: GardenNote[] = [
  {
    id: "ruang-kosong-sebagai-bingkai",
    title: "Memperlakukan ruang kosong seperti bingkai paspartu",
    date: "2026-04-12",
    topic: "Antarmuka",
    readMinutes: 3,
    excerpt:
      "Mengapa mengurangi garis kotak dan menambah jarak antar kelompok informasi membuat mata bekerja jauh lebih ringan",
    body: [
      "Ketika menata foto di dalam bingkai cetak, kertas kosong di sekelilingnya bukan ruang yang terbuang. Justru bidang sunyi itulah yang menahan gangguan dari dinding luar sehingga garis dan cahaya pada foto terbaca utuh.",
      "Hal serupa berlaku pada antarmuka web. Refleks pertama saat menyusun informasi sering kali membungkus setiap blok dengan kartu, batas tebal, dan bayangan. Padahal sebagian besar pengelompokan cukup dijaga lewat jarak yang lebih rapat di dalam satu ide dan lebih lebar saat berpindah ide.",
      "Saat membuka rancangan lama, saya biasa mencoba menghapus separuh batas kotak lebih dulu. Bila hierarki masih terbaca jelas hanya dari posisi, ukuran huruf, dan kontras warna, maka bingkai tadi memang tidak diperlukan.",
    ],
    relatedGallerySlug: "arsitektur",
    isSample: true,
  },
  {
    id: "memotret-sebelum-lampu-padam",
    title: "Catatan memotret jalanan selepas hujan",
    date: "2026-03-04",
    topic: "Fotografi",
    readMinutes: 4,
    excerpt:
      "Aspal basah menggandakan sumber cahaya yang tersedia dan menyederhanakan warna kota menjadi dua atau tiga nada utama",
    body: [
      "Kota terasa berbeda sepuluh menit setelah hujan reda. Warna papan reklame yang biasanya terlalu ramai meredup menjadi pantulan memanjang di permukaan aspal, sementara siluet pejalan kaki justru lebih tegas melawan cahaya latar.",
      "Saya jarang membawa banyak perlengkapan untuk sesi pendek seperti ini. Satu lensa tetap memaksa kaki bergerak maju atau mundur sampai komposisi terasa tenang, alih-alih berganti panjang fokus di tempat yang sama.",
      "Di ruang penyuntingan, kunci yang paling membantu adalah tidak mendorong bayangan terlalu terang. Membiarkan area gelap tetap gelap menjaga suasana malam sebagaimana mata mengingatnya.",
    ],
    relatedGallerySlug: "jalanan",
    isSample: true,
  },
  {
    id: "menjaga-catatan-kecil-agar-terpakai",
    title: "Mengapa buku catatan digital sebaiknya tidak terlalu rapi",
    date: "2026-01-19",
    topic: "Proses",
    readMinutes: 3,
    excerpt:
      "Arsip pribadi yang berguna lahir dari fragmen pendek yang jujur tentang apa yang dicoba, bukan artikel panjang yang tertunda",
    body: [
      "Banyak situs portofolio terhenti di tahap draf karena pemiliknya menunggu setiap karya selesai seratus persen dan disertai studi kasus panjang. Akhirnya eksperimen kecil yang justru paling mencerminkan cara berpikir tidak pernah sempat disimpan.",
      "Dengan menempatkan catatan singkat, daftar bacaan, dan foto harian di ruang yang sama, beban untuk menerbitkan sesuatu berkurang drastis. Satu pengamatan tiga paragraf sudah cukup untuk menjadi penanda bagi diri sendiri beberapa bulan kemudian.",
      "Kuncinya hanya kejujuran label: memisahkan mana proyek yang sudah dirilis, mana prototipe, dan mana sekadar draf sampel yang masih terus disusun.",
    ],
    isSample: true,
  },
  {
    id: "memilih-satu-kurva-gerak",
    title: "Satu kurva gerak untuk seluruh halaman",
    date: "2025-11-28",
    topic: "Antarmuka",
    readMinutes: 2,
    excerpt:
      "Perasaan tenang pada sebuah antarmuka sering datang dari benda-benda yang melambat dengan cara yang sama",
    body: [
      "Gerak yang mencolok mudah menarik perhatian pada kunjungan pertama, tetapi cepat melelahkan saat seseorang membuka halaman untuk membaca atau mencari sesuatu. Ketika satu tombol memantul dan panel lain bergeser lambat, antarmuka kehilangan satu bahasa fisik yang utuh.",
      "Mengunci satu kurva perlambatan yang sama untuk membuka laci baca, berpindah kategori, dan menyentuh kontrol kecil menciptakan ritme yang mudah ditebak. Pengguna tidak perlu memperhatikan animasinya karena fokus tetap berada di konten yang baru muncul.",
      "Dan ketika perangkat mengaktifkan preferensi pengurangan gerak, setiap perpindahan sebaiknya langsung sampai ke hasil akhir tanpa penundaan.",
    ],
    relatedGallerySlug: "detail",
    isSample: true,
  },
];
