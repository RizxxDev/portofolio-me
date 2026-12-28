"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type NavSectionId = "beranda" | "tentang" | "karya" | "galeri";

const NAV_ITEMS: ReadonlyArray<{
  id: NavSectionId;
  label: string;
  href: string;
}> = [
  { id: "beranda", label: "Beranda", href: "/#beranda" },
  { id: "tentang", label: "Tentang", href: "/#tentang" },
  { id: "karya", label: "Karya", href: "/#karya" },
  { id: "galeri", label: "Galeri", href: "/#galeri" },
];

const SECTION_MAP: Record<string, NavSectionId> = {
  beranda: "beranda",
  tentang: "tentang",
  pengalaman: "tentang",
  karya: "karya",
  galeri: "galeri",
  sosial: "galeri",
};

export function Navbar() {
  const [activeId, setActiveId] = useState<NavSectionId>("beranda");

  useEffect(() => {
    const ids = Object.keys(SECTION_MAP);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size === 0) return;

        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        const mapped = SECTION_MAP[bestId];
        if (mapped) setActiveId(mapped);
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.15, 0.4],
      }
    );

    for (const el of elements) observer.observe(el);

    const onScrollTop = () => {
      if (window.scrollY < 80) setActiveId("beranda");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 gap-1 rounded-[12px] border border-white/[0.09] bg-[rgba(18,18,21,0.88)] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
      style={{ top: "max(16px, env(safe-area-inset-top, 0px))" }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "inline-flex h-8 items-center gap-2 whitespace-nowrap rounded-[8px] px-3 text-[13px] font-medium no-underline transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4",
              isActive
                ? "bg-white/[0.10] text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
                : "text-[#c4c4cc] hover:bg-white/[0.06] hover:text-[#fafafa]"
            )}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#ffcd75]"
              />
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
