"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { PhotoItem } from "@/types/portfolio";
import { ScenePlaceholder } from "@/components/ScenePlaceholder";
import { cn } from "@/lib/utils";

interface BentoTileProps {
  item: PhotoItem;
  index: number;
  total: number;
  prefersReduced: boolean;
  staggerDone: boolean;
  dragOffset: { dx: number; dy: number } | null;
  tileRef: (el: HTMLDivElement | null) => void;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>, index: number) => void;
  onOpen: (index: number) => void;
  onShift: (from: number, to: number) => void;
}

function TileMedia({ item }: { item: PhotoItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [buffering, setBuffering] = useState(item.type === "video");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || item.type !== "video") return;

    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, [item.type]);

  if (item.url && item.type === "video") {
    return (
      <div
        className={cn(
          "absolute inset-0 h-full w-full",
          buffering && "video-buffering"
        )}
      >
        <video
          ref={videoRef}
          src={item.url}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setBuffering(false)}
          onCanPlay={() => setBuffering(false)}
          onWaiting={() => setBuffering(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  if (item.url && !imgError) {
    return (
      <Image
        src={item.url}
        alt={item.alt}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 767px) 66vw, 448px"
        draggable={false}
        onError={() => setImgError(true)}
        className="object-cover"
      />
    );
  }

  return (
    <ScenePlaceholder
      scene={item.scene}
      label={`Placeholder: ${item.title}`}
      className="absolute inset-0 h-full w-full opacity-75"
    />
  );
}

export function BentoTile({
  item,
  index,
  total,
  prefersReduced,
  staggerDone,
  dragOffset,
  tileRef,
  onPointerDown,
  onOpen,
  onShift,
}: BentoTileProps) {
  const isDragging = dragOffset !== null;
  const isDarkTile =
    item.isDark || item.scene === "bloom" || item.scene === "night";

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.shiftKey && e.key === "ArrowRight") {
      e.preventDefault();
      onShift(index, Math.min(index + 1, total - 1));
    } else if (e.shiftKey && e.key === "ArrowLeft") {
      e.preventDefault();
      onShift(index, Math.max(index - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      onOpen(index);
    } else if (e.key === " ") {
      e.preventDefault();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === " ") {
      e.preventDefault();
      onOpen(index);
    }
  };

  return (
    <motion.div
      ref={tileRef}
      layout={!prefersReduced && !isDragging}
      initial={
        prefersReduced
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0.01, y: 28, scale: 0.96 }
      }
      animate={
        isDragging
          ? { opacity: 1, x: dragOffset.dx, y: dragOffset.dy, scale: 1 }
          : { opacity: 1, x: 0, y: 0, scale: 1 }
      }
      whileHover={!prefersReduced && !isDragging ? { scale: 1.02 } : undefined}
      transition={
        prefersReduced
          ? { duration: 0 }
          : isDragging
            ? { duration: 0 }
            : {
                layout: { duration: 0.38, ease: [0.2, 0.8, 0.2, 1] },
                x: { type: "spring", stiffness: 500, damping: 30 },
                y: staggerDone
                  ? { type: "spring", stiffness: 500, damping: 30 }
                  : {
                      type: "spring",
                      stiffness: 380,
                      damping: 26,
                      delay: Math.min(index, 10) * 0.045,
                    },
                opacity: {
                  duration: 0.28,
                  delay: staggerDone ? 0 : Math.min(index, 10) * 0.045,
                },
                scale: staggerDone
                  ? { type: "spring", stiffness: 420, damping: 28 }
                  : {
                      type: "spring",
                      stiffness: 380,
                      damping: 26,
                      delay: Math.min(index, 10) * 0.045,
                    },
              }
      }
      tabIndex={0}
      role="button"
      aria-label={`${item.title} (${index + 1} dari ${total}). Tekan Enter untuk melihat besar, atau Shift dan panah untuk menggeser urutan.`}
      onPointerDown={(e) => onPointerDown(e, index)}
      onClick={() => onOpen(index)}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={cn(
        "bento-tile group relative cursor-move select-none overflow-hidden rounded-[12px]",
        `bento-s${index % 7}`,
        isDragging && "pointer-events-none z-[5] cursor-grabbing"
      )}
      style={{
        background: isDarkTile
          ? "linear-gradient(135deg, #3f3f46, #0a0a0b)"
          : "linear-gradient(135deg, var(--tile-a), var(--tile-b))",
        WebkitTouchCallout: "none",
      }}
    >
      <TileMedia item={item} />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[12px]"
        style={{
          boxShadow:
            "inset 0 0 0 1px color-mix(in srgb, var(--g-fg) 10%, transparent)",
        }}
      />

      <div
        className="bento-overlay absolute inset-0 flex flex-col justify-end p-2 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-3 md:p-4"
        style={{
          background:
            "linear-gradient(to top, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4), transparent)",
        }}
      >
        <h3 className="m-0 line-clamp-1 font-display text-[12px] font-medium leading-[1.3] sm:text-[14px] md:text-[16px]">
          {item.title}
        </h3>
        <p className="m-0 mt-[2px] line-clamp-2 text-[10px] text-white/70 sm:text-[12px] md:text-[14px]">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}
