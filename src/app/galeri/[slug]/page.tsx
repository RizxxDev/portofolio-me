import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  GALLERY_CATEGORIES,
  getGalleryCategoryBySlug,
} from "@/data/gallery";
import { PROFILE } from "@/data/profile";
import { BentoGallery } from "@/components/BentoGallery";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GALLERY_CATEGORIES.map((category) => ({
    slug: category.id,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getGalleryCategoryBySlug(slug);
  if (!category) {
    return { title: `Kategori tidak ditemukan — ${PROFILE.name}` };
  }
  return {
    title: `${category.title} — ${PROFILE.siteTitle}`,
    description: category.desc,
  };
}

export default async function GalleryCategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = getGalleryCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return <BentoGallery key={category.id} category={category} />;
}
