"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { GalleryCategory } from "@/types/portfolio";
import { ScenePlaceholder } from "@/components/ScenePlaceholder";

interface CategoryCardProps {
  category: GalleryCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);
  const countLabel = `${category.photos.length} foto`;
  const isDark =
    category.isDarkScene ||
    category.scene === "bloom" ||
    category.scene === "night";

  return (
    <Link
      href={`/galeri/${category.id}`}
      aria-label={`${category.title}, ${countLabel}`}
      className="gallery-card relative block h-[320px] overflow-hidden rounded-[16px] text-white no-underline shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #3f3f46, #0a0a0b)"
          : "linear-gradient(135deg, var(--tile-a), var(--tile-b))",
      }}
    >
      {category.coverImg && !imgError ? (
        <Image
          src={category.coverImg}
          alt={category.coverAlt}
          fill
          sizes="(max-width: 599px) 100vw, (max-width: 979px) 50vw, 25vw"
          onError={() => setImgError(true)}
          className="object-cover"
        />
      ) : (
        <ScenePlaceholder
          scene={category.scene}
          className="absolute inset-0 h-full w-full opacity-75"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4) 40%, transparent)",
        }}
      />

      <div className="absolute bottom-0 left-0 z-[1] p-6 text-white">
        <p className="m-0 text-[14px] opacity-80">{countLabel}</p>
        <h3 className="m-0 mt-1 font-display text-[22px] font-bold leading-[1.2]">
          {category.title}
        </h3>
      </div>
    </Link>
  );
}
