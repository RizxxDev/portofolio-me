import type { TrackData } from "@/types/portfolio";

/**
 * Daftar putar pemutar musik di Hero.
 * Taruh berkas MP3 di public/audio/ lalu isi `src` (mis. "/audio/lagu-1.mp3").
 * Jika `src` kosong, pemutar menampilkan mode pratinjau visual (mulai dalam keadaan jeda)
 * dan Anda dapat mengisi `externalUrl` menuju Spotify / YouTube Music.
 */
export const TRACKS: TrackData[] = [
  {
    id: "track-1",
    title: "Judul Lagu 1",
    artist: "Nama Artis",
    device: "iPhone",
    src: "",
    cover: "/images/track-cover.jpg",
    dur: 193,
    initialTime: 113,
    externalUrl: "",
    externalLabel: "Spotify",
  },
  {
    id: "track-2",
    title: "Judul Lagu 2",
    artist: "Nama Artis Lain",
    device: "iPhone",
    src: "",
    cover: "/images/gallery/jalanan/05.jpg",
    dur: 214,
    initialTime: 64,
    externalUrl: "",
    externalLabel: "Spotify",
  },
  {
    id: "track-3",
    title: "Judul Lagu 3",
    artist: "Musisi Favorit",
    device: "iPhone",
    src: "",
    cover: "/images/gallery/alam/07.jpg",
    dur: 178,
    initialTime: 42,
    externalUrl: "",
    externalLabel: "YouTube Music",
  },
];

export const TRACK: TrackData = TRACKS[0];
