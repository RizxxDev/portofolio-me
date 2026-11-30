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
      className="fixed left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 gap-0.5 rounded-full border border-white/10 bg-[rgba(9,9,11,0.82)] p-[5px] backdrop-blur-[14px] sm:gap-1"
      style={{ top: "max(14px, env(safe-area-inset-top, 0px))" }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-[11px] py-[7px] text-[12px] no-underline transition-colors duration-200 sm:px-[14px] sm:text-[13px]",
              isActive
                ? "bg-white/[0.14] text-white"
                : "text-[#f4f4f5] hover:bg-white/10 hover:text-white"
            )}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#ffcd75]"
              />
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
