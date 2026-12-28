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
        className="pointer-events-auto max-w-[94vw] cursor-grab touch-none rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[rgba(24,24,22,0.94)] p-2 backdrop-blur-md active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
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
                  "dock-thumb relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-[6px] border p-0 sm:h-10 sm:w-10",
                  isSelected
                    ? "dock-thumb-active border-[#d9a65e] ring-1 ring-[#d9a65e] opacity-100"
                    : "border-[rgba(239,236,230,0.12)] opacity-75 hover:border-[rgba(239,236,230,0.28)] hover:opacity-100"
                )}
                style={{
                  background: isDarkThumb
                    ? "linear-gradient(180deg, #292825, #161614)"
                    : "linear-gradient(180deg, var(--tile-a), var(--tile-b))",
                }}
              >
                <div className="relative h-full w-full">
                  <DockThumbMedia item={item} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
