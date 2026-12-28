"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
          className="block h-full w-full bg-[#121215] object-contain"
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
          className="block h-full w-full bg-[#121215] object-contain"
          priority
        />
      </div>
    );
  }

  return (
    <ScenePlaceholder
      scene={item.scene}
      label={`Placeholder: ${item.title}`}
      className="block h-full w-full bg-[#121215] opacity-80"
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
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        }
        onClick={onClose}
        className="absolute top-0 right-0 left-0 h-full overflow-hidden backdrop-blur-md sm:h-[90vh] sm:rounded-[12px] md:h-[min(620px,100%)] md:rounded-[16px]"
      >
        <div
          className="relative flex h-full items-center justify-center p-2 sm:p-3 md:p-4"
          style={{ backgroundColor: "var(--viewer-bg)" }}
        >
          {/* Position counter */}
          <div
            className="absolute top-4 left-4 z-[2] flex h-9 items-center rounded-[8px] border border-[rgba(239,236,230,0.12)] px-3 text-[12px] font-medium tabular-nums"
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
              className="absolute left-4 z-[2] hidden h-10 w-10 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.12)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(239,236,230,0.28)] hover:bg-[#22211e] active:scale-[0.98] sm:grid"
              style={{
                backgroundColor: "var(--viewer-ctrl-bg)",
                color: "var(--viewer-ctrl-fg)",
              }}
            >
              <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}

          <motion.div
            key={current.id}
            initial={
              prefersReduced
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 10, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-[16/9] max-h-[70vh] w-full max-w-[95%] cursor-pointer overflow-hidden rounded-[8px] border border-[rgba(239,236,230,0.12)] sm:max-w-[80%] md:max-w-[768px]"
            style={{
              background: isDarkStage
                ? "linear-gradient(180deg, #292825, #161614)"
                : "linear-gradient(180deg, var(--tile-a), var(--tile-b))",
            }}
          >
            <ViewerStageMedia item={current} />

            <div
              className="pointer-events-none absolute right-0 bottom-0 left-0 p-3 text-[#efece6] sm:p-4"
              style={{
                background:
                  "linear-gradient(to top, rgba(17, 17, 16, 0.85), transparent)",
              }}
            >
              <h3 className="m-0 text-[16px] font-medium leading-[1.3] sm:text-[18px]">
                {current.title}
              </h3>
              <p className="m-0 mt-1 text-[13px] text-[#efece6]/85 sm:text-[14px]">
                {current.desc}
              </p>
              {current.meta && (
                <p className="m-0 mt-1 text-[12px] text-[#b4aea4]">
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
              className="absolute right-4 z-[2] hidden h-10 w-10 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.12)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(239,236,230,0.28)] hover:bg-[#22211e] active:scale-[0.98] sm:grid"
              style={{
                backgroundColor: "var(--viewer-ctrl-bg)",
                color: "var(--viewer-ctrl-fg)",
              }}
            >
              <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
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
          className="absolute top-4 right-4 z-[3] grid h-10 w-10 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.12)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(239,236,230,0.28)] hover:bg-[#22211e] active:scale-[0.98]"
          style={{
            backgroundColor: "var(--viewer-ctrl-bg)",
            color: "var(--viewer-ctrl-fg)",
          }}
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </motion.div>

      <ThumbnailDock items={items} selectedIndex={selectedIndex} onSelect={onSelect} />
    </div>
  );
}
