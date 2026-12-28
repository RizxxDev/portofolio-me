"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GALLERY_CATEGORIES } from "@/data/gallery";

export function OpeningSentence() {
  const prefersReduced = Boolean(useReducedMotion());
  const [previewOpen, setPreviewOpen] = useState(false);
  const inlineTriggerRef = useRef<HTMLButtonElement>(null);

  const previewSeries = GALLERY_CATEGORIES.slice(0, 3);

  const closePreview = () => {
    setPreviewOpen(false);
    window.requestAnimationFrame(() => {
      inlineTriggerRef.current?.focus();
    });
  };

  return (
    <section
      id="beranda"
      aria-label="Pembukaan"
      className="mx-auto flex min-h-[78svh] w-full max-w-[1280px] flex-col justify-center px-6 py-16 md:py-24"
    >
      <div className="max-w-[1120px]">
        <h1 className="m-0 font-normal text-[clamp(28px,4.6vw,56px)] leading-[1.18] tracking-[-0.015em] text-[#efece6]">
          <span>{PROFILE.openingBefore}</span>{" "}
          <button
            ref={inlineTriggerRef}
            type="button"
            onClick={() => setPreviewOpen((prev) => !prev)}
            aria-expanded={previewOpen}
            aria-controls="opening-slide-preview"
            aria-label={
              previewOpen
                ? "Tutup pratinjau lembar kontak foto"
                : "Buka pratinjau lembar kontak foto di dalam kalimat"
            }
            className="group relative mx-1 inline-flex h-[0.82em] min-h-[40px] w-[1.48em] min-w-[64px] cursor-pointer overflow-hidden rounded-[6px] border border-[rgba(239,236,230,0.28)] bg-[#181816] p-0 align-middle transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#d9a65e] active:scale-[0.97] sm:align-[-0.1em]"
          >
            <Image
              src={PROFILE.openingInlinePhoto}
              alt={PROFILE.openingInlineAlt}
              fill
              sizes="(max-width: 768px) 68px, 110px"
              priority
              className="object-cover"
            />
          </button>{" "}
          <span>{PROFILE.openingAfter}</span>
        </h1>

        <p className="m-0 mt-7 max-w-[54ch] text-[16px] leading-[1.68] text-[#b4aea4] sm:text-[17px]">
          {PROFILE.openingSubtext}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href={PROFILE.openingPrimaryCta.href} className="ts-iris-btn">
            <span>{PROFILE.openingPrimaryCta.label}</span>
          </a>

          <a
            href={PROFILE.openingSecondaryCta.href}
            className="inline-flex h-11 items-center text-[15px] font-medium text-[#b4aea4] underline decoration-[rgba(239,236,230,0.28)] decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[#efece6] hover:decoration-[#d9a65e]"
          >
            {PROFILE.openingSecondaryCta.label}
          </a>
        </div>

        {/* Slide-in inline contact strip triggered from the framed photo inside the sentence */}
        <AnimatePresence initial={false}>
          {previewOpen && (
            <motion.div
              id="opening-slide-preview"
              role="region"
              aria-label="Pratinjau seri foto pilihan"
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-10 rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[#181816] p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="m-0 text-[14px] text-[#b4aea4]">
                  Cuplikan lembar kontak · pilih seri untuk membuka arsip penuh
                </p>
                <button
                  type="button"
                  onClick={closePreview}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#22211e] px-3 text-[13px] font-medium text-[#efece6] transition-colors duration-150 hover:border-[rgba(239,236,230,0.28)]"
                >
                  <X size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Tutup pratinjau</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {previewSeries.map((series) => (
                  <Link
                    key={series.id}
                    href={`/galeri/${series.id}`}
                    className="group block no-underline"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[rgba(239,236,230,0.11)] bg-[#22211e] transition-colors duration-150 group-hover:border-[#d9a65e]">
                      <Image
                        src={series.coverImg}
                        alt={series.coverAlt}
                        fill
                        sizes="(max-width: 639px) 100vw, 290px"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <span className="text-[14px] font-medium text-[#efece6] group-hover:text-[#d9a65e]">
                        {series.title}
                      </span>
                      <span className="text-[12px] text-[#969086] tabular-nums">
                        {series.photos.length} foto
                      </span>
                    </div>
                    <p className="m-0 mt-0.5 text-[13px] text-[#969086]">
                      {series.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
