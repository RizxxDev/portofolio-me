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
      className="gallery-card relative block h-[320px] overflow-hidden rounded-[12px] border border-white/[0.09] text-white no-underline"
      style={{
        background: isDark
          ? "linear-gradient(180deg, #27272c, #121215)"
          : "linear-gradient(180deg, var(--tile-a), var(--tile-b))",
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
            "linear-gradient(to top, rgba(9,9,11,0.82), rgba(9,9,11,0.35) 45%, transparent)",
        }}
      />

      <div className="relative z-[1] flex h-full flex-col justify-end p-5 text-[#fafafa]">
        <p className="m-0 text-[13px] text-white/80 tabular-nums">{countLabel}</p>
        <h3 className="m-0 mt-1 font-display text-[20px] font-medium leading-[1.25]">
          {category.title}
        </h3>
      </div>
    </Link>
  );
}
