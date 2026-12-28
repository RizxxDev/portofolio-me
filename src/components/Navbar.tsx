"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

type NavSectionId = "karya" | "galeri" | "catatan" | "musik" | "tentang";

const NAV_ITEMS: ReadonlyArray<{
  id: NavSectionId;
  label: string;
  href: string;
}> = [
  { id: "karya", label: "Karya", href: "/#sorotan" },
  { id: "galeri", label: "Foto", href: "/#galeri" },
  { id: "catatan", label: "Catatan", href: "/#catatan" },
  { id: "musik", label: "Musik", href: "/#musik" },
  { id: "tentang", label: "Tentang", href: "/#tentang" },
];

const SECTION_MAP: Record<string, NavSectionId> = {
  sorotan: "karya",
  karya: "karya",
  galeri: "galeri",
  catatan: "catatan",
  musik: "musik",
  perjalanan: "tentang",
  tentang: "tentang",
};

export function Navbar() {
  const [activeId, setActiveId] = useState<NavSectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.scrollY < 140) setActiveId(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = Object.keys(SECTION_MAP);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", onScroll);
    }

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
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.4],
      }
    );

    for (const el of elements) observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled || menuOpen
          ? "border-b border-[rgba(239,236,230,0.09)] bg-[rgba(17,17,16,0.92)] backdrop-blur-md"
          : "border-b border-transparent bg-[#111110]"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-start justify-between gap-4 px-6 py-4">
        <Link
          href="/#beranda"
          onClick={() => setMenuOpen(false)}
          className="inline-flex h-9 shrink-0 items-center whitespace-nowrap text-[15px] font-medium text-[#efece6] no-underline transition-colors duration-150 hover:text-[#d9a65e]"
        >
          {PROFILE.brandLabel}
        </Link>

        {/* Quiet corner navigation on desktop */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative inline-flex h-9 items-center text-[15px] font-medium no-underline transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "text-[#efece6]"
                    : "text-[#b4aea4] hover:text-[#efece6]"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-1 left-0 h-[2px] bg-[#d9a65e]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="navigasi-mobile"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#181816] px-3 text-[14px] font-medium text-[#efece6] transition-colors duration-150 hover:border-[rgba(239,236,230,0.26)] md:hidden"
        >
          {menuOpen ? (
            <>
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Tutup</span>
            </>
          ) : (
            <>
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {/* Collapsible mobile panel */}
      {menuOpen && (
        <nav
          id="navigasi-mobile"
          aria-label="Navigasi seluler"
          className="border-t border-[rgba(239,236,230,0.09)] bg-[#111110] px-6 py-4 md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex h-11 items-center justify-between rounded-[8px] px-3 text-[16px] font-medium no-underline transition-colors duration-150",
                      isActive
                        ? "bg-[#181816] text-[#efece6]"
                        : "text-[#b4aea4] hover:bg-[#181816] hover:text-[#efece6]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#d9a65e]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
