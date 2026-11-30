import type { SocialAccount } from "@/types/portfolio";

export const SOCIAL_HEADER = {
  heading: "Ikuti perjalanan saya",
  description:
    "Cerita di balik karya, foto harian, dan catatan santai ada di media sosial saya.",
  hint: "Arahkan kursor atau ketuk kartu untuk membaliknya.",
} as const;

/**
 * Daftar akun sosial (flip card).
 * Ganti username, URL, bio, dan angka contoh di bawah dengan data nyata Anda.
 */
export const SOCIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: "instagram",
    label: "Instagram",
    name: "Nama Kamu",
    user: "usernamekamu",
    img: "",
    url: "https://instagram.com/usernamekamu",
    bio: "[Bio singkat akun Instagram kamu.]",
    postLabel: "Postingan",
    // Angka contoh — ganti dengan statistik akun Anda
    stats: {
      following: 200,
      followers: 2900,
      posts: 120,
    },
  },
  {
    id: "tiktok",
    label: "TikTok",
    name: "Nama Kamu",
    user: "usernamekamu",
    img: "",
    url: "https://tiktok.com/@usernamekamu",
    bio: "[Bio singkat akun TikTok kamu.]",
    postLabel: "Video",
    // Angka contoh — ganti dengan statistik akun Anda
    stats: {
      following: 150,
      followers: 8400,
      posts: 64,
    },
  },
];
