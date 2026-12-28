"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GardenNoteTopic } from "@/types/portfolio";
import { GARDEN_NOTES } from "@/data/notes";
import { cn } from "@/lib/utils";

type FilterTopic = "Semua" | GardenNoteTopic;

const TOPIC_FILTERS: FilterTopic[] = [
  "Semua",
  "Antarmuka",
  "Fotografi",
  "Proses",
];

function formatNoteDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const monthIdx = Number(parts[1]) - 1;
  const monthName = months[monthIdx] ?? parts[1];
  return `${Number(parts[2])} ${monthName} ${parts[0]}`;
}

export function GardenNotes() {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeTopic, setActiveTopic] = useState<FilterTopic>("Semua");
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastTriggerIdRef = useRef<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const visibleNotes = useMemo(() => {
    if (activeTopic === "Semua") return GARDEN_NOTES;
    return GARDEN_NOTES.filter((note) => note.topic === activeTopic);
  }, [activeTopic]);

  const openIndex = openNoteId
    ? visibleNotes.findIndex((n) => n.id === openNoteId)
    : -1;
  const activeNote =
    openIndex >= 0
      ? visibleNotes[openIndex]
      : GARDEN_NOTES.find((n) => n.id === openNoteId) ?? null;

  const openNote = (id: string) => {
    lastTriggerIdRef.current = id;
    setOpenNoteId(id);
  };

  const closeNote = () => {
    const returnId = lastTriggerIdRef.current;
    setOpenNoteId(null);
    if (returnId) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[returnId]?.focus();
      });
    }
  };

  useEffect(() => {
    if (!activeNote) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeNote();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeNote]);

  const goRelative = (delta: number) => {
    if (visibleNotes.length === 0 || openIndex < 0) return;
    const nextIdx =
      (openIndex + delta + visibleNotes.length) % visibleNotes.length;
    const next = visibleNotes[nextIdx];
    if (next) setOpenNoteId(next.id);
  };

  return (
    <section
      id="catatan"
      aria-labelledby="catatan-h"
      className="mx-auto w-full max-w-[960px] px-6 py-24 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2
            id="catatan-h"
            className="m-0 font-normal text-[clamp(26px,3.2vw,40px)] leading-[1.15] tracking-[-0.015em] text-[#efece6]"
          >
            Catatan & esai singkat
          </h2>
          <p className="m-0 mt-3 max-w-[48ch] text-[16px] leading-[1.6] text-[#b4aea4]">
            Fragmen pengamatan seputar antarmuka, cahaya, dan cara kerja pelan
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter topik catatan"
          className="flex flex-wrap gap-2"
        >
          {TOPIC_FILTERS.map((topic) => {
            const isSelected = activeTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                aria-pressed={isSelected}
                className={cn(
                  "h-9 cursor-pointer rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150",
                  isSelected
                    ? "border-[#d9a65e] bg-[#22211e] text-[#efece6]"
                    : "border-[rgba(239,236,230,0.12)] bg-transparent text-[#b4aea4] hover:border-[rgba(239,236,230,0.24)] hover:text-[#efece6]"
                )}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="m-0 mt-10 list-none border-t border-[rgba(239,236,230,0.11)] p-0">
        {visibleNotes.map((note) => (
          <li
            key={note.id}
            className="border-b border-[rgba(239,236,230,0.11)]"
          >
            <button
              ref={(el) => {
                triggerRefs.current[note.id] = el;
              }}
              type="button"
              onClick={() => openNote(note.id)}
              className="group grid w-full cursor-pointer grid-cols-1 gap-2 border-0 bg-transparent px-0 py-6 text-left transition-colors duration-150 md:grid-cols-[8.5rem_1fr_auto] md:items-baseline md:gap-8"
            >
              <span className="text-[13px] tabular-nums text-[#969086]">
                {formatNoteDate(note.date)}
              </span>

              <div>
                <h3 className="m-0 font-normal text-[19px] leading-[1.3] text-[#efece6] transition-colors duration-150 group-hover:text-[#d9a65e]">
                  {note.title}
                </h3>
                <p className="m-0 mt-2 max-w-[56ch] text-[15px] leading-[1.6] text-[#b4aea4]">
                  {note.excerpt}
                </p>
              </div>

              <span className="text-[13px] tabular-nums text-[#969086]">
                {note.topic} · {note.readMinutes} mnt
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Open-in-place reading drawer */}
      <AnimatePresence>
        {activeNote && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-note-title"
            className="fixed inset-0 z-[90] flex justify-end"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
              onClick={closeNote}
              className="absolute inset-0 bg-[rgba(17,17,16,0.72)] backdrop-blur-sm"
            />

            <motion.div
              ref={drawerRef}
              initial={
                prefersReduced ? { x: 0, opacity: 1 } : { x: 28, opacity: 0 }
              }
              animate={{ x: 0, opacity: 1 }}
              exit={
                prefersReduced ? { opacity: 0 } : { x: 28, opacity: 0 }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-[1] flex h-full w-full max-w-[600px] flex-col border-l border-[rgba(239,236,230,0.12)] bg-[#181816] text-[#efece6]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(239,236,230,0.11)] px-6 py-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] tabular-nums text-[#969086]">
                  <span>{activeNote.topic}</span>
                  <span>{formatNoteDate(activeNote.date)}</span>
                  <span>{activeNote.readMinutes} menit baca</span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeNote}
                  aria-label="Tutup catatan"
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#22211e] text-[#efece6] transition-colors duration-150 hover:border-[rgba(239,236,230,0.28)]"
                >
                  <X size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
                <h3
                  id="drawer-note-title"
                  className="m-0 font-normal text-[clamp(24px,3vw,32px)] leading-[1.2] tracking-[-0.015em] text-[#efece6]"
                >
                  {activeNote.title}
                </h3>

                <div className="mt-7 space-y-5 text-[16px] leading-[1.75] text-[#b4aea4]">
                  {activeNote.body.map((paragraph, i) => (
                    <p key={i} className="m-0">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {activeNote.relatedGallerySlug && (
                  <div className="mt-8 border-t border-[rgba(239,236,230,0.11)] pt-5">
                    <Link
                      href={`/galeri/${activeNote.relatedGallerySlug}`}
                      className="text-[14px] font-medium text-[#efece6] underline decoration-[#d9a65e] underline-offset-4 hover:text-[#d9a65e]"
                    >
                      Lihat seri foto terkait di galeri
                    </Link>
                  </div>
                )}

                {activeNote.isSample && (
                  <p className="m-0 mt-6 text-[13px] text-[#969086]">
                    Catatan ini adalah draf sampel dan dapat diganti langsung di
                    src/data/notes.ts
                  </p>
                )}
              </div>

              {visibleNotes.length > 1 && openIndex >= 0 && (
                <div className="flex items-center justify-between gap-4 border-t border-[rgba(239,236,230,0.11)] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => goRelative(-1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#22211e] px-3 text-[13px] font-medium text-[#efece6] transition-colors hover:border-[rgba(239,236,230,0.28)]"
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Sebelumnya</span>
                  </button>

                  <span className="text-[13px] tabular-nums text-[#969086]">
                    {openIndex + 1} / {visibleNotes.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => goRelative(1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#22211e] px-3 text-[13px] font-medium text-[#efece6] transition-colors hover:border-[rgba(239,236,230,0.28)]"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
