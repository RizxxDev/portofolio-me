"use client";

import { useState } from "react";
import { FEATURED_WORK } from "@/data/works";
import { cn } from "@/lib/utils";

type SpecimenSurface = "arang" | "kertas";
type SpecimenDensity = "lapang" | "padat";

export function FeaturedWork() {
  const [surface, setSurface] = useState<SpecimenSurface>("arang");
  const [density, setDensity] = useState<SpecimenDensity>("lapang");

  const isLight = surface === "kertas";
  const isCompact = density === "padat";

  const surfaceMeta = isLight
    ? {
        bg: "#f2efe8",
        card: "#faf8f3",
        ink: "#1a1916",
        muted: "#5c574e",
        edge: "rgba(26, 25, 22, 0.14)",
        btnBg: "#1a1916",
        btnInk: "#f2efe8",
        contrast: "15.2:1",
        label: "Kertas hangat (#f2efe8)",
      }
    : {
        bg: "#111110",
        card: "#181816",
        ink: "#efece6",
        muted: "#9b958b",
        edge: "rgba(239, 236, 230, 0.13)",
        btnBg: "#efece6",
        btnInk: "#111110",
        contrast: "16.1:1",
        label: "Arang gelap (#111110)",
      };

  return (
    <section
      id="sorotan"
      aria-labelledby="sorotan-h"
      className="mx-auto w-full max-w-[1280px] px-6 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left editorial details */}
        <div className="lg:col-span-5">
          <h2
            id="sorotan-h"
            className="m-0 font-normal text-[clamp(26px,3.2vw,40px)] leading-[1.15] tracking-[-0.015em] text-[#efece6]"
          >
            {FEATURED_WORK.title}
          </h2>

          <dl className="m-0 mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#969086]">
            <div>
              <dt className="sr-only">Tahun</dt>
              <dd className="m-0 tabular-nums text-[#b4aea4]">
                {FEATURED_WORK.year}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Peran</dt>
              <dd className="m-0">{FEATURED_WORK.role}</dd>
            </div>
          </dl>

          <p className="m-0 mt-6 max-w-[46ch] text-[16px] leading-[1.68] text-[#b4aea4]">
            {FEATURED_WORK.summary}
          </p>

          <p className="m-0 mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#969086]">
            {FEATURED_WORK.craftNote}
          </p>

          <p className="m-0 mt-6 text-[13px] text-[#969086]">
            {FEATURED_WORK.credits}
          </p>
        </div>

        {/* Right live interactive specimen */}
        <div className="lg:col-span-7">
          <div className="rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[#181816] p-4 sm:p-5">
            {/* Controls beside the live preview */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Pilih permukaan pratinjau"
                className="flex flex-wrap items-center gap-2"
              >
                <span className="mr-1 text-[13px] text-[#969086]">
                  Permukaan
                </span>
                <button
                  type="button"
                  onClick={() => setSurface("arang")}
                  aria-pressed={surface === "arang"}
                  className={cn(
                    "inline-flex h-8 cursor-pointer items-center gap-2 rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150",
                    surface === "arang"
                      ? "border-[#d9a65e] bg-[#22211e] text-[#efece6]"
                      : "border-[rgba(239,236,230,0.12)] bg-transparent text-[#b4aea4] hover:text-[#efece6]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#111110]"
                  />
                  Arang
                </button>
                <button
                  type="button"
                  onClick={() => setSurface("kertas")}
                  aria-pressed={surface === "kertas"}
                  className={cn(
                    "inline-flex h-8 cursor-pointer items-center gap-2 rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150",
                    surface === "kertas"
                      ? "border-[#d9a65e] bg-[#22211e] text-[#efece6]"
                      : "border-[rgba(239,236,230,0.12)] bg-transparent text-[#b4aea4] hover:text-[#efece6]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-black/20 bg-[#f2efe8]"
                  />
                  Kertas
                </button>
              </div>

              <div
                role="group"
                aria-label="Pilih kepadatan jarak"
                className="flex flex-wrap items-center gap-2"
              >
                <span className="mr-1 text-[13px] text-[#969086]">Jarak</span>
                <button
                  type="button"
                  onClick={() => setDensity("lapang")}
                  aria-pressed={density === "lapang"}
                  className={cn(
                    "inline-flex h-8 cursor-pointer items-center rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150",
                    density === "lapang"
                      ? "border-[#d9a65e] bg-[#22211e] text-[#efece6]"
                      : "border-[rgba(239,236,230,0.12)] bg-transparent text-[#b4aea4] hover:text-[#efece6]"
                  )}
                >
                  Lapang
                </button>
                <button
                  type="button"
                  onClick={() => setDensity("padat")}
                  aria-pressed={density === "padat"}
                  className={cn(
                    "inline-flex h-8 cursor-pointer items-center rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150",
                    density === "padat"
                      ? "border-[#d9a65e] bg-[#22211e] text-[#efece6]"
                      : "border-[rgba(239,236,230,0.12)] bg-transparent text-[#b4aea4] hover:text-[#efece6]"
                  )}
                >
                  Padat
                </button>
              </div>
            </div>

            {/* Live specimen canvas */}
            <div
              className={cn(
                "min-w-0 rounded-[8px] border transition-[background-color,border-color,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isCompact ? "p-3 sm:p-4" : "p-3 sm:p-7"
              )}
              style={{
                backgroundColor: surfaceMeta.bg,
                borderColor: surfaceMeta.edge,
              }}
            >
              <div
                className={cn(
                  "min-w-0 rounded-[8px] border transition-[background-color,border-color,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isCompact ? "p-3 sm:p-4" : "p-4 sm:p-6"
                )}
                style={{
                  backgroundColor: surfaceMeta.card,
                  borderColor: surfaceMeta.edge,
                }}
              >
                <div
                  className="flex flex-wrap items-baseline justify-between gap-2"
                  style={{ color: surfaceMeta.muted }}
                >
                  <span className="text-[13px]">{surfaceMeta.label}</span>
                  <span className="text-[13px] tabular-nums">
                    Kontras teks {surfaceMeta.contrast}
                  </span>
                </div>

                <h3
                  className="m-0 font-normal tracking-[-0.015em]"
                  style={{
                    color: surfaceMeta.ink,
                    fontSize: isCompact ? "20px" : "24px",
                    marginTop: isCompact ? "12px" : "20px",
                    lineHeight: 1.25,
                  }}
                >
                  Lembar catatan pagi
                </h3>
                <p
                  className="m-0 max-w-[48ch]"
                  style={{
                    color: surfaceMeta.muted,
                    fontSize: "15px",
                    lineHeight: isCompact ? 1.5 : 1.68,
                    marginTop: isCompact ? "8px" : "12px",
                  }}
                >
                  Satu komponen kartu datar dengan batas tipis 1px, spasi grid
                  4px, dan kontras tinggi agar nyaman dibaca tanpa efek kilau
                </p>

                <div
                  className="flex flex-wrap items-center justify-between gap-4 border-t"
                  style={{
                    borderColor: surfaceMeta.edge,
                    marginTop: isCompact ? "16px" : "24px",
                    paddingTop: isCompact ? "12px" : "16px",
                  }}
                >
                  <span
                    className="text-[13px] tabular-nums"
                    style={{ color: surfaceMeta.muted }}
                  >
                    Spasi dalam {isCompact ? "16px" : "24px"}
                  </span>
                  <span
                    className="inline-flex h-9 items-center rounded-[8px] px-4 text-[13px] font-medium"
                    style={{
                      backgroundColor: surfaceMeta.btnBg,
                      color: surfaceMeta.btnInk,
                    }}
                  >
                    Simpan catatan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
