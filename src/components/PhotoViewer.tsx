"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { PhotoItem } from "@/types/portfolio";
import { ScenePlaceholder } from "@/components/ScenePlaceholder";
import { ThumbnailDock } from "@/components/gallery/ThumbnailDock";
import { cn } from "@/lib/utils";

interface PhotoViewerProps {
  items: PhotoItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

function ViewerStageMedia({ item }: { item: PhotoItem }) {
  const [buffering, setBuffering] = useState(item.type === "video");
  const [imgError, setImgError] = useState(false);

  if (item.url && item.type === "video") {
    return (
      <div className={cn("relative h-full w-full", buffering && "video-buffering")}>
        <video
          src={item.url}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          onPlaying={() => setBuffering(false)}
          onCanPlay={() => setBuffering(false)}
          onWaiting={() => setBuffering(true)}
          className="block h-full w-full bg-[rgba(17,24,39,0.2)] object-contain"
        />
      </div>
    );
  }

  if (item.url && !imgError) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={item.url}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 95vw, 768px"
          draggable={false}
          onError={() => setImgError(true)}
          className="block h-full w-full bg-[rgba(17,24,39,0.2)] object-contain"
          priority
        />
      </div>
    );
  }

  return (
    <ScenePlaceholder
      scene={item.scene}
      label={`Placeholder: ${item.title}`}
      className="block h-full w-full bg-[rgba(17,24,39,0.2)] opacity-80"
    />
  );
}

export function PhotoViewer({
  items,
  selectedIndex,
  onSelect,
  onClose,
}: PhotoViewerProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const current = items[selectedIndex];

  const onCloseRef = useRef(onClose);
  const onSelectRef = useRef(onSelect);
  const selectedIndexRef = useRef(selectedIndex);
  useEffect(() => {
    onCloseRef.current = onClose;
    onSelectRef.current = onSelect;
    selectedIndexRef.current = selectedIndex;
  }, [onClose, onSelect, selectedIndex]);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelectRef.current((selectedIndexRef.current + 1) % items.length);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelectRef.current(
          (selectedIndexRef.current - 1 + items.length) % items.length
        );
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [items.length]);

  if (!current) return null;

  const isDarkStage =
    current.isDark || current.scene === "bloom" || current.scene === "night";

  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onSelect((selectedIndex - 1 + items.length) % items.length);
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onSelect((selectedIndex + 1) % items.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) >= 48) {
      if (diff < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Penampil foto: ${current.title}`}
      className="fixed inset-0 z-[95]"
    >
      <motion.div
        initial={prefersReduced ? { scale: 1 } : { scale: 0.98 }}
        animate={{ scale: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 400, damping: 30 }
        }
        onClick={onClose}
        className="absolute top-0 right-0 left-0 h-full overflow-hidden backdrop-blur-[16px] sm:h-[90vh] sm:rounded-[8px] md:h-[min(620px,100%)] md:rounded-[12px]"
      >
        <div
          className="relative flex h-full items-center justify-center p-2 sm:p-3 md:p-4"
          style={{ backgroundColor: "var(--viewer-bg)" }}
        >
          {/* Position counter pill */}
          <div
            className="absolute top-3 left-3 z-[2] rounded-full px-3 py-1.5 text-[12px] font-medium tabular-nums backdrop-blur-[6px]"
            style={{
              backgroundColor: "var(--viewer-ctrl-bg)",
              color: "var(--viewer-ctrl-fg)",
            }}
          >
            {selectedIndex + 1} / {items.length}
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Foto sebelumnya"
              className="absolute left-3 z-[2] hidden h-11 w-11 cursor-pointer place-items-center rounded-full border-0 backdrop-blur-[6px] transition-transform duration-150 hover:scale-105 active:scale-95 sm:grid"
              style={{
                backgroundColor: "var(--viewer-ctrl-bg)",
                color: "var(--viewer-ctrl-fg)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}

          <motion.div
            key={current.id}
            initial={
              prefersReduced
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 500, damping: 30, mass: 0.5 }
            }
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-[16/9] max-h-[70vh] w-full max-w-[95%] cursor-pointer overflow-hidden rounded-[8px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:max-w-[80%] md:max-w-[768px]"
            style={{
              background: isDarkStage
                ? "linear-gradient(135deg, #3f3f46, #0a0a0b)"
                : "linear-gradient(135deg, var(--tile-a), var(--tile-b))",
            }}
          >
            <ViewerStageMedia item={current} />

            <div
              className="pointer-events-none absolute right-0 bottom-0 left-0 p-2 text-white sm:p-3 md:p-4"
              style={{
                background:
                  "linear-gradient(to top, rgba(0, 0, 0, 0.65), transparent)",
              }}
            >
              <h3 className="m-0 font-display text-[16px] font-semibold leading-[1.3] sm:text-[18px] md:text-[20px]">
                {current.title}
              </h3>
              <p className="m-0 mt-1 text-[12px] text-white/85 sm:text-[14px]">
                {current.desc}
              </p>
              {current.meta && (
                <p className="m-0 mt-1 text-[11px] text-white/65">
                  {current.meta}
                </p>
              )}
            </div>
          </motion.div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Foto berikutnya"
              className="absolute right-3 z-[2] hidden h-11 w-11 cursor-pointer place-items-center rounded-full border-0 backdrop-blur-[6px] transition-transform duration-150 hover:scale-105 active:scale-95 sm:grid"
              style={{
                backgroundColor: "var(--viewer-ctrl-bg)",
                color: "var(--viewer-ctrl-fg)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )}
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Tutup"
          className="absolute top-3 right-3 z-[3] grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 backdrop-blur-[4px] transition-transform duration-150 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: "var(--viewer-ctrl-bg)",
            color: "var(--viewer-ctrl-fg)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </motion.div>

      <ThumbnailDock items={items} selectedIndex={selectedIndex} onSelect={onSelect} />
    </div>
  );
}
