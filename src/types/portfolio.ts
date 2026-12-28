export type SceneKey =
  | "arch"
  | "bloom"
  | "facade"
  | "rows"
  | "mount"
  | "night"
  | "bokeh"
  | "car";

export interface ProfileData {
  name: string;
  brandLabel: string;
  siteTitle: string;
  siteDescription: string;
  openingBefore: string;
  openingAfter: string;
  openingInlinePhoto: string;
  openingInlineAlt: string;
  openingSubtext: string;
  openingPrimaryCta: { label: string; href: string };
  openingSecondaryCta: { label: string; href: string };
  aboutPhoto: string;
  aboutPhotoAlt: string;
  aboutCaption: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  email: string;
  location: string;
  focusSummary: string;
  toolsSummary: string;
  colophonNote: string;
  footerText: string;
}

export interface TrackData {
  id: string;
  title: string;
  artist: string;
  device: string;
  /** Kosongkan untuk mode pratinjau visual, atau isi path audio seperti "/audio/lagu.mp3". */
  src: string;
  /** Path sampul album di public/images/. */
  cover: string;
  /** Durasi total dalam detik. */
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
  role: string;
  credits: string;
  summary: string;
  craftNote: string;
  tags: string[];
  previewImage: string;
  previewAlt: string;
  demoUrl?: string;
  sourceUrl?: string;
  statusLabel: string;
  isSample?: boolean;
}

export type GardenNoteTopic = "Antarmuka" | "Fotografi" | "Proses";

export interface GardenNote {
  id: string;
  title: string;
  date: string;
  topic: GardenNoteTopic;
  readMinutes: number;
  excerpt: string;
  body: string[];
  relatedGallerySlug?: string;
  isSample?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  focus: string;
  lesson: string;
  isSample?: boolean;
}

export interface PhotoItem {
  id: string;
  type: "image" | "video";
  title: string;
  desc: string;
  url: string;
  alt: string;
  scene: SceneKey;
  isDark?: boolean;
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

export type SocialPlatformId = "instagram" | "tiktok" | "github";

export interface SocialLink {
  id: SocialPlatformId;
  label: string;
  handle: string;
  url: string;
  note: string;
}
