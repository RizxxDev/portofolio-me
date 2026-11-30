export type SceneKey =
  | "arch"
  | "bloom"
  | "facade"
  | "rows"
  | "mount"
  | "night"
  | "bokeh"
  | "car";

export interface FactItem {
  label: string;
  value: string;
  href?: string;
}

export interface ProfileData {
  name: string;
  siteTitle: string;
  siteDescription: string;
  loaderLabel: string;
  heroGreeting: string;
  heroLead: string;
  heroPrimaryCta: { label: string; href: string };
  heroSecondaryCta: { label: string; href: string };
  aboutPhoto: string;
  aboutPhotoAlt: string;
  aboutCaption: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  facts: FactItem[];
  footerText: string;
}

export interface TrackData {
  id: string;
  title: string;
  artist: string;
  device: string;
  /** Kosongkan untuk mode pratinjau visual, atau isi path audio seperti "/audio/lagu.mp3". */
  src: string;
  /** Path sampul album di public/images/ atau kosong untuk ikon musik default. */
  cover: string;
  /** Durasi total dalam detik (dipakai pada mode pratinjau atau sebelum metadata audio dimuat). */
  dur: number;
  /** Posisi awal pratinjau dalam detik. */
  initialTime: number;
  /** Tautan opsional ke Spotify / YouTube Music. */
  externalUrl?: string;
  externalLabel?: string;
}

export interface WorkProject {
  id: string;
  title: string;
  year: string;
  summary: string;
  tags: string[];
  /** Tautan opsional menuju pratinjau langsung atau studi kasus. */
  demoUrl?: string;
  /** Tautan opsional menuju repositori kode. */
  sourceUrl?: string;
  /** Keterangan singkat bila tautan belum diisi. */
  statusLabel?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  /** URL/path logo perusahaan (opsional). Kosong = inisial huruf pertama. */
  logo?: string;
  tags: string[];
  highlight: string;
  description: string;
}

export interface PhotoItem {
  id: string;
  type: "image" | "video";
  title: string;
  desc: string;
  /** Path lokal seperti "/images/gallery/arsitektur/01.jpg" atau URL video ".mp4". */
  url: string;
  alt: string;
  scene: SceneKey;
  /** Tandai gelap bila latar tile sebaiknya memakai gradasi gelap sebelum media tampil. */
  isDark?: boolean;
  /** Metadata opsional (mis. kamera, lensa, atau lokasi), hanya tampil bila diisi. */
  meta?: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  desc: string;
  coverImg: string;
  coverAlt: string;
  scene: SceneKey;
  isDarkScene?: boolean;
  photos: PhotoItem[];
}

export type SocialPlatformId = "instagram" | "tiktok";

export interface SocialAccount {
  id: SocialPlatformId;
  label: string;
  name: string;
  user: string;
  /** Path foto profil (opsional). Kosong = ikon platform dengan gradasi merek. */
  img?: string;
  url: string;
  bio: string;
  postLabel: string;
  stats: {
    following: number;
    followers: number;
    posts: number;
  };
}
