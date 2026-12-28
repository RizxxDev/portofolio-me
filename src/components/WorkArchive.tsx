"use client";

import { useState } from "react";
import Image from "next/image";
import { CLOSEUP_WORK, WORK_PROJECTS } from "@/data/works";
import { cn } from "@/lib/utils";

type CloseupTab = "kontak" | "eksposur";
type BrowseMode = "nama" | "visual";

export function WorkArchive() {
  const [closeupTab, setCloseupTab] = useState<CloseupTab>("kontak");
  const [browseMode, setBrowseMode] = useState<BrowseMode>("nama");

  const indexProjects = WORK_PROJECTS.slice(1);

  return (
    <section
      id="karya"
      aria-labelledby="karya-h"
      className="mx-auto w-full max-w-[1040px] px-6 py-24 md:py-28"
    >
      {/* Distance change: tighter close-up study on Project 2 */}
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[#181816]">
            <div className="relative aspect-[4/3] w-full bg-[#22211e]">
              <Image
                src={CLOSEUP_WORK.previewImage}
                alt={CLOSEUP_WORK.previewAlt}
                fill
                sizes="(max-width: 767px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            <div className="border-t border-[rgba(239,236,230,0.10)] p-4">
              {closeupTab === "kontak" ? (
                <div className="flex items-baseline justify-between gap-2 text-[13px] text-[#b4aea4]">
                  <span>Bingkai fasad · Cahaya siang</span>
                  <span className="tabular-nums text-[#969086]">Sampel</span>
                </div>
              ) : (
                <dl className="m-0 grid grid-cols-3 gap-2 text-[13px]">
                  <div>
                    <dt className="text-[#969086]">Lensa</dt>
                    <dd className="m-0 tabular-nums text-[#efece6]">35mm</dd>
                  </div>
                  <div>
                    <dt className="text-[#969086]">Bukaan</dt>
                    <dd className="m-0 tabular-nums text-[#efece6]">f/5.6</dd>
                  </div>
                  <div>
                    <dt className="text-[#969086]">Arah</dt>
                    <dd className="m-0 text-[#efece6]">Samping</dd>
                  </div>
                </dl>
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <h2
            id="karya-h"
            className="m-0 font-normal text-[clamp(24px,3vw,34px)] leading-[1.18] tracking-[-0.015em] text-[#efece6]"
          >
            {CLOSEUP_WORK.title}
          </h2>
          <p className="m-0 mt-2 text-[14px] text-[#969086] tabular-nums">
            {CLOSEUP_WORK.year} · {CLOSEUP_WORK.role}
          </p>
          <p className="m-0 mt-5 max-w-[50ch] text-[16px] leading-[1.68] text-[#b4aea4]">
            {CLOSEUP_WORK.summary}
          </p>
          <p className="m-0 mt-3 max-w-[50ch] text-[15px] leading-[1.65] text-[#969086]">
            {CLOSEUP_WORK.craftNote}
          </p>

          <div
            role="group"
            aria-label="Mode detail bingkai"
            className="mt-6 inline-flex rounded-[8px] border border-[rgba(239,236,230,0.12)] bg-[#181816] p-1"
          >
            <button
              type="button"
              onClick={() => setCloseupTab("kontak")}
              aria-pressed={closeupTab === "kontak"}
              className={cn(
                "h-8 cursor-pointer rounded-[6px] px-3 text-[13px] font-medium transition-colors duration-150",
                closeupTab === "kontak"
                  ? "bg-[#efece6] text-[#111110]"
                  : "bg-transparent text-[#b4aea4] hover:text-[#efece6]"
              )}
            >
              Lembar kontak
            </button>
            <button
              type="button"
              onClick={() => setCloseupTab("eksposur")}
              aria-pressed={closeupTab === "eksposur"}
              className={cn(
                "h-8 cursor-pointer rounded-[6px] px-3 text-[13px] font-medium transition-colors duration-150",
                closeupTab === "eksposur"
                  ? "bg-[#efece6] text-[#111110]"
                  : "bg-transparent text-[#b4aea4] hover:text-[#efece6]"
              )}
            >
              Catatan eksposur
            </button>
          </div>
        </div>
      </div>

      {/* Browsable work archive: name list vs visual view */}
      <div className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="m-0 font-normal text-[22px] leading-[1.25] tracking-[-0.01em] text-[#efece6]">
              Indeks karya & eksperimen
            </h3>
            <p className="m-0 mt-1 text-[14px] text-[#969086]">
              Pilih cara menelusuri arsip: berdasarkan judul atau cuplikan visual
            </p>
          </div>

          <div
            role="group"
            aria-label="Cara tampil indeks karya"
            className="inline-flex rounded-[8px] border border-[rgba(239,236,230,0.12)] bg-[#181816] p-1"
          >
            <button
              type="button"
              onClick={() => setBrowseMode("nama")}
              aria-pressed={browseMode === "nama"}
              className={cn(
                "h-8 cursor-pointer rounded-[6px] px-3 text-[13px] font-medium transition-colors duration-150",
                browseMode === "nama"
                  ? "bg-[#22211e] text-[#efece6]"
                  : "bg-transparent text-[#969086] hover:text-[#efece6]"
              )}
            >
              Daftar nama
            </button>
            <button
              type="button"
              onClick={() => setBrowseMode("visual")}
              aria-pressed={browseMode === "visual"}
              className={cn(
                "h-8 cursor-pointer rounded-[6px] px-3 text-[13px] font-medium transition-colors duration-150",
                browseMode === "visual"
                  ? "bg-[#22211e] text-[#efece6]"
                  : "bg-transparent text-[#969086] hover:text-[#efece6]"
              )}
            >
              Tampilan visual
            </button>
          </div>
        </div>

        {browseMode === "nama" ? (
          <ul className="m-0 mt-8 list-none border-t border-[rgba(239,236,230,0.11)] p-0">
            {indexProjects.map((project) => (
              <li
                key={project.id}
                className="grid grid-cols-1 gap-3 border-b border-[rgba(239,236,230,0.11)] py-6 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-[16px] font-medium text-[#efece6]">
                    {project.title}
                  </span>
                </div>
                <div>
                  <p className="m-0 text-[15px] leading-[1.6] text-[#b4aea4]">
                    {project.summary}
                  </p>
                  <p className="m-0 mt-2 text-[13px] text-[#969086]">
                    {project.role} · {project.tags.join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[13px] tabular-nums text-[#969086]">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#efece6] underline decoration-[rgba(239,236,230,0.3)] underline-offset-4 hover:text-[#d9a65e]"
                    >
                      Buka
                    </a>
                  )}
                  <span>{project.year}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {indexProjects.map((project) => (
              <article
                key={project.id}
                className="overflow-hidden rounded-[12px] border border-[rgba(239,236,230,0.11)] bg-[#181816]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#22211e]">
                  <Image
                    src={project.previewImage}
                    alt={project.previewAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="m-0 font-normal text-[16px] text-[#efece6]">
                      {project.title}
                    </h4>
                    <span className="text-[12px] tabular-nums text-[#969086]">
                      {project.year}
                    </span>
                  </div>
                  <p className="m-0 mt-1 text-[13px] text-[#969086]">
                    {project.statusLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
