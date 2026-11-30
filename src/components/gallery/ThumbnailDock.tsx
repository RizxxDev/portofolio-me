"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { PhotoItem } from "@/types/portfolio";
import { ScenePlaceholder } from "@/components/ScenePlaceholder";
import { cn } from "@/lib/utils";

interface ThumbnailDockProps {
  items: PhotoItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

function DockThumbMedia({ item }: { item: PhotoItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.url && item.type === "video") {
    return (
      <video
        src={item.url}
        muted
        loop
        playsInline
        preload="metadata"
        className="block h-full w-full object-cover"
      />
    );
  }

  if (item.url && !imgError) {
    return (
      <Image
        src={item.url}
        alt={item.alt}
        fill
        sizes="48px"
        draggable={false}
        onError={() => setImgError(true)}
        className="block h-full w-full object-cover"
      />
    );
  }

  return (
    <ScenePlaceholder
      scene={item.scene}
      className="block h-full w-full opacity-80"
    />
  );
}

export function ThumbnailDock({
  items,
  selectedIndex,
  onSelect,
}: ThumbnailDockProps) {
  const [dockOffset, setDockOffset] = useState({ x: 0, y: 0 });
  const dragStateRef = useRef({ active: false, startX: 0, startY: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX - dockOffset.x,
      startY: e.clientY - dockOffset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    setDockOffset({
      x: e.clientX - dragStateRef.current.startX,
      y: e.clientY - dragStateRef.current.startY,
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 flex justify-center">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translate(${dockOffset.x}px, ${dockOffset.y}px)`,
        }}
        className="pointer-events-auto max-w-[94vw] cursor-grab touch-none rounded-[12px] border border-[rgba(96,165,250,0.3)] bg-[rgba(56,189,248,0.2)] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] backdrop-blur-[24px] active:cursor-grabbing"
      >
        <div className="flex items-center px-3 py-2">
          {items.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const isDarkThumb =
              item.isDark || item.scene === "bloom" || item.scene === "night";

            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(idx);
                }}
                aria-label={`Pilih ${item.title} (${idx + 1} dari ${items.length})`}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "dock-thumb relative -ml-2 h-8 w-8 shrink-0 cursor-pointer overflow-hidden rounded-[8px] border-0 p-0 first:ml-0 sm:h-9 sm:w-9 md:h-10 md:w-10",
                  isSelected && "dock-thumb-active"
                )}
                style={
                  {
                    "--r": `${idx % 2 ? 15 : -15}deg`,
                    zIndex: isSelected ? 30 : items.length - idx,
                    background: isDarkThumb
                      ? "linear-gradient(135deg, #3f3f46, #0a0a0b)"
                      : "linear-gradient(135deg, var(--tile-a), var(--tile-b))",
                  } as React.CSSProperties
                }
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 bg-white/20 blur-[24px]"
                  />
                )}
                <div className="relative h-full w-full">
                  <DockThumbMedia item={item} />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.05] to-white/20"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
