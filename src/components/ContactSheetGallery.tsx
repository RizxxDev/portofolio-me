import Image from "next/image";
import Link from "next/link";
import { GALLERY_CATEGORIES, GALLERY_HEADER } from "@/data/gallery";

export function ContactSheetGallery() {
  const spanClasses = [
    "lg:col-span-7 aspect-[16/10]",
    "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full",
    "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full",
    "lg:col-span-7 aspect-[16/10]",
  ];

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-h"
      className="mx-auto w-full max-w-[1280px] px-6 py-24 md:py-32"
    >
      <div className="max-w-[54ch]">
        <h2
          id="galeri-h"
          className="m-0 font-normal text-[clamp(26px,3.2vw,40px)] leading-[1.15] tracking-[-0.015em] text-[#efece6]"
        >
          {GALLERY_HEADER.heading}
        </h2>
        <p className="m-0 mt-3 text-[16px] leading-[1.6] text-[#b4aea4]">
          {GALLERY_HEADER.description}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
        {GALLERY_CATEGORIES.map((category, index) => {
          const isWide = index === 0 || index === 3;
          return (
            <Link
              key={category.id}
              href={`/galeri/${category.id}`}
              className={`group flex flex-col overflow-hidden rounded-[12px] border border-[rgba(239,236,230,0.11)] bg-[#181816] text-[#efece6] no-underline transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#d9a65e] ${isWide ? "lg:col-span-7" : "lg:col-span-5"}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#22211e] ${spanClasses[index]?.replace(/lg:col-span-\d+ /, "") ?? "aspect-[16/10]"} ${!isWide ? "lg:min-h-[280px]" : ""}`}
              >
                <Image
                  src={category.coverImg}
                  alt={category.coverAlt}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 720px"
                      : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 500px"
                  }
                  className="object-cover"
                />
              </div>

              {/* Caption bar beneath photo so type never overlaps image detail */}
              <div className="flex items-start justify-between gap-4 border-t border-[rgba(239,236,230,0.09)] px-5 py-4">
                <div>
                  <h3 className="m-0 font-normal text-[19px] leading-[1.25] text-[#efece6] transition-colors duration-150 group-hover:text-[#d9a65e]">
                    {category.title}
                  </h3>
                  <p className="m-0 mt-1 text-[14px] text-[#969086]">
                    {category.desc}
                  </p>
                </div>
                <span className="shrink-0 text-[13px] tabular-nums text-[#969086]">
                  {category.photos.length} foto
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
