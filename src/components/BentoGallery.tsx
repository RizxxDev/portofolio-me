"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
        }
        aria-hidden={selectedIndex !== null}
        inert={selectedIndex !== null}
        className="mx-auto max-w-[896px] px-4 py-8 outline-none"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#galeri"
            className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-white/[0.12] bg-[#141418] px-4 text-[14px] font-medium text-[#fafafa] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.22] hover:bg-[#1a1a1f] active:scale-[0.98]"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            Kembali ke galeri
          </Link>

          <nav aria-label="Kategori galeri" className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const isCurrent = cat.id === category.id;
              return (
                <Link
                  key={cat.id}
                  href={`/galeri/${cat.id}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-[8px] border px-3 text-[13px] font-medium no-underline transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    isCurrent
                      ? "border-transparent bg-[#fafafa] text-[#09090b]"
                      : "border-white/[0.10] bg-transparent text-[#9898a2] hover:border-white/[0.20] hover:bg-[#1a1a1f] hover:text-[#fafafa]"
                  )}
                >
                  {cat.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <header className="mb-8 text-center">
          <motion.h1
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
            }
            className="m-0 font-display text-[clamp(28px,4vw,44px)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--g-fg)]"
          >
            {category.title}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.36, delay: 0.05, ease: [0.22, 1, 0.36, 1] }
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
                  className="inline-flex h-8 cursor-pointer items-center rounded-[8px] border border-white/[0.12] bg-transparent px-3 text-[12px] font-medium text-[var(--g-fg)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.22] hover:bg-[#1a1a1f] active:scale-[0.98]"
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
