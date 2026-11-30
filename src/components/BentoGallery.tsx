"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { GalleryCategory } from "@/types/portfolio";
import { GALLERY_CATEGORIES } from "@/data/gallery";
import { PhotoViewer } from "@/components/PhotoViewer";
import { BentoTile } from "@/components/gallery/BentoTile";
import { useBentoDrag } from "@/components/gallery/use-bento-drag";
import { cn } from "@/lib/utils";

interface BentoGalleryProps {
  category: GalleryCategory;
}

export function BentoGallery({ category }: BentoGalleryProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const {
    items,
    dragRender,
    dragRef,
    suppressClickRef,
    isReordered,
    shiftItem,
    resetOrder,
    handleTilePointerDown,
  } = useBentoDrag(category.photos);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [staggerDone, setStaggerDone] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastOpenedIndexRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setStaggerDone(true), 520);
    return () => window.clearTimeout(timer);
  }, []);

  const openViewer = useCallback(
    (index: number) => {
      if (suppressClickRef.current) return;
      lastOpenedIndexRef.current = index;
      setSelectedIndex(index);
    },
    [suppressClickRef]
  );

  const closeViewer = useCallback(() => {
    const returnIdx = lastOpenedIndexRef.current;
    setSelectedIndex(null);
    if (returnIdx !== null) {
      window.requestAnimationFrame(() => {
        tileRefs.current[returnIdx]?.focus();
      });
    }
  }, []);

  const handleKeyboardShift = useCallback(
    (from: number, to: number) => {
      if (from === to) return;
      const movedTitle = items[from]?.title ?? "Foto";
      shiftItem(from, to);
      setAnnouncement(`${movedTitle} dipindahkan ke posisi ${to + 1} dari ${items.length}.`);
      window.requestAnimationFrame(() => tileRefs.current[to]?.focus());
    },
    [items, shiftItem]
  );

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "var(--g-bg)",
        color: "var(--g-fg)",
        paddingTop: "max(16px, env(safe-area-inset-top, 0px))",
        paddingBottom: "max(48px, env(safe-area-inset-bottom, 0px))",
      }}
    >
      <motion.main
        id="konten-utama"
        tabIndex={-1}
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
        }
        aria-hidden={selectedIndex !== null}
        inert={selectedIndex !== null}
        className="mx-auto max-w-[896px] px-4 py-8 outline-none"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#galeri"
            className="inline-flex items-center gap-2 rounded-full border py-[10px] pr-[18px] pl-[14px] text-[14px] font-medium text-inherit no-underline transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--g-fg)_8%,transparent)]"
            style={{
              borderColor: "color-mix(in srgb, var(--g-fg) 20%, transparent)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Kembali ke galeri
          </Link>

          <nav aria-label="Kategori galeri" className="flex flex-wrap gap-1.5">
            {GALLERY_CATEGORIES.map((cat) => {
              const isCurrent = cat.id === category.id;
              return (
                <Link
                  key={cat.id}
                  href={`/galeri/${cat.id}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[13px] font-medium no-underline transition-colors",
                    isCurrent
                      ? "border-transparent"
                      : "hover:bg-[color-mix(in_srgb,var(--g-fg)_8%,transparent)]"
                  )}
                  style={
                    isCurrent
                      ? { backgroundColor: "var(--g-fg)", color: "var(--g-bg)" }
                      : {
                          borderColor:
                            "color-mix(in srgb, var(--g-fg) 16%, transparent)",
                          color: "var(--g-muted)",
                        }
                  }
                >
                  {cat.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <header className="mb-8 text-center">
          <motion.h1
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }
            }
            className="m-0 bg-clip-text font-display text-[clamp(30px,4.5vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, var(--ct1), var(--ct2), var(--ct1))",
            }}
          >
            {category.title}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.1, ease: "easeOut" }
            }
            className="m-0 mt-2 text-[14px] sm:text-[16px]"
            style={{ color: "var(--cd)" }}
          >
            {category.desc}
          </motion.p>

          {items.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[13px]" style={{ color: "var(--g-muted)" }}>
              <span>Klik foto untuk melihat besar · seret untuk menukar urutan</span>
              {isReordered && (
                <button
                  type="button"
                  onClick={() => {
                    resetOrder();
                    setAnnouncement("Urutan foto dikembalikan ke susunan awal.");
                  }}
                  className="cursor-pointer rounded-full border bg-transparent px-3 py-1 text-[12px] font-medium text-[var(--g-fg)] transition-colors hover:bg-[color-mix(in_srgb,var(--g-fg)_8%,transparent)]"
                  style={{
                    borderColor:
                      "color-mix(in srgb, var(--g-fg) 22%, transparent)",
                  }}
                >
                  Reset urutan
                </button>
              )}
            </div>
          )}
        </header>

        <div className="sr-only" aria-live="polite" role="status">
          {announcement}
        </div>

        {items.length === 0 ? (
          <div
            role="status"
            className="rounded-[16px] border px-6 py-16 text-center"
            style={{
              borderColor: "color-mix(in srgb, var(--g-fg) 14%, transparent)",
              color: "var(--g-muted)",
            }}
          >
            Belum ada foto pada kategori ini.
          </div>
        ) : (
          <div
            className="bento-grid"
            onContextMenu={(e) => {
              if (dragRef.current) e.preventDefault();
            }}
          >
            {items.map((item, idx) => (
              <BentoTile
                key={item.id}
                item={item}
                index={idx}
                total={items.length}
                prefersReduced={prefersReduced}
                staggerDone={staggerDone}
                dragOffset={
                  dragRender?.index === idx
                    ? { dx: dragRender.dx, dy: dragRender.dy }
                    : null
                }
                tileRef={(el) => {
                  tileRefs.current[idx] = el;
                }}
                onPointerDown={handleTilePointerDown}
                onOpen={openViewer}
                onShift={handleKeyboardShift}
              />
            ))}
          </div>
        )}
      </motion.main>

      {selectedIndex !== null && (
        <PhotoViewer
          items={items}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
          onClose={closeViewer}
        />
      )}
    </div>
  );
}
