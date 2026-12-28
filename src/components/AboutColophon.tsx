"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/socials";

export function AboutColophon() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = PROFILE.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked; mailto link remains available
    }
  };

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-h"
      className="mx-auto w-full max-w-[1040px] px-6 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[4fr_7fr] md:gap-16">
        <figure className="m-0 w-full max-w-[340px] md:sticky md:top-24">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[#181816]">
            <Image
              src={PROFILE.aboutPhoto}
              alt={PROFILE.aboutPhotoAlt}
              fill
              sizes="(max-width: 767px) 340px, 340px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-[13px] text-[#969086]">
            {PROFILE.aboutCaption}
          </figcaption>
        </figure>

        <div>
          <h2
            id="tentang-h"
            className="m-0 font-normal text-[clamp(26px,3.2vw,38px)] leading-[1.16] tracking-[-0.015em] text-[#efece6]"
          >
            {PROFILE.aboutHeading}
          </h2>

          <div className="mt-6 space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="m-0 max-w-[58ch] text-[16px] leading-[1.7] text-[#b4aea4]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="m-0 mt-10 border-t border-[rgba(239,236,230,0.11)]">
            <div className="grid grid-cols-1 gap-1 border-b border-[rgba(239,236,230,0.11)] py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="text-[14px] text-[#969086]">Fokus</dt>
              <dd className="m-0 text-[15px] text-[#efece6]">
                {PROFILE.focusSummary}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-[rgba(239,236,230,0.11)] py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="text-[14px] text-[#969086]">Alat</dt>
              <dd className="m-0 text-[15px] text-[#efece6]">
                {PROFILE.toolsSummary}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-[rgba(239,236,230,0.11)] py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="text-[14px] text-[#969086]">Lokasi</dt>
              <dd className="m-0 text-[15px] text-[#efece6]">
                {PROFILE.location}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-2 border-b border-[rgba(239,236,230,0.11)] py-4 sm:grid-cols-[7.5rem_1fr] sm:items-center sm:gap-4">
              <dt className="text-[14px] text-[#969086]">Surel</dt>
              <dd className="m-0 flex min-w-0 flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-[15px] text-[#efece6] underline decoration-[#d9a65e] decoration-1 underline-offset-4 transition-colors hover:text-[#d9a65e] sm:break-normal"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Salin alamat email ${PROFILE.email}`}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] border border-[rgba(239,236,230,0.14)] bg-[#181816] px-3 text-[12px] font-medium text-[#efece6] transition-colors hover:border-[rgba(239,236,230,0.28)] hover:bg-[#22211e]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={14}
                        strokeWidth={1.5}
                        className="text-[#d9a65e]"
                        aria-hidden="true"
                      />
                      <span className="text-[#d9a65e]">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        size={14}
                        strokeWidth={1.5}
                        className="text-[#969086]"
                        aria-hidden="true"
                      />
                      <span>Salin</span>
                    </>
                  )}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? `${PROFILE.email} disalin ke papan klip` : ""}
                </span>
              </dd>
            </div>
          </dl>

          {/* Quiet typographic social links replacing 3D FlipCard */}
          <ul
            aria-label="Tautan luar"
            className="m-0 mt-8 flex list-none flex-wrap gap-x-8 gap-y-4 p-0"
          >
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block no-underline"
                >
                  <span className="text-[15px] font-medium text-[#efece6] underline decoration-[rgba(239,236,230,0.22)] underline-offset-4 transition-colors group-hover:text-[#d9a65e] group-hover:decoration-[#d9a65e]">
                    {link.label}
                  </span>
                  <span className="mt-1 block text-[13px] text-[#969086]">
                    {link.handle} · {link.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Honest colophon */}
          <p className="m-0 mt-10 border-t border-[rgba(239,236,230,0.09)] pt-5 text-[13px] leading-[1.6] text-[#969086]">
            {PROFILE.colophonNote}
          </p>
        </div>
      </div>
    </section>
  );
}
