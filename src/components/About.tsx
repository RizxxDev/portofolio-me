"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/profile";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [shutterState, setShutterState] = useState<
    "visible" | "armed" | "revealed"
  >("visible");
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = false;
    let revealed = false;
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setShutterState("revealed");
      observer?.disconnect();
      observer = null;
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };

    const onScrollOrResize = () => {
      if (revealed) return;
      const rect = sectionEl.getBoundingClientRect();

      if (!armed) {
        if (window.scrollY < 24) return;
        if (rect.top > window.innerHeight * 0.95) {
          armed = true;
          setShutterState("armed");
          observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  reveal();
                  break;
                }
              }
            },
            { threshold: 0.05 }
          );
          observer.observe(sectionEl);
        } else {
          revealed = true;
          window.removeEventListener("scroll", onScrollOrResize);
          window.removeEventListener("resize", onScrollOrResize);
        }
        return;
      }

      if (
        rect.top <= window.innerHeight * 0.88 ||
        rect.bottom <= window.innerHeight
      ) {
        reveal();
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      observer?.disconnect();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (email: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopiedValue(email);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedValue(null), 2000);
    } catch {
      // Clipboard blocked; mailto link remains available
    }
  };

  return (
    <section
      ref={sectionRef}
      id="tentang"
      aria-label="Tentang saya"
      className="border-t border-white/10"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-[56px] px-6 py-[110px] min-[900px]:grid-cols-[4fr_7fr] min-[900px]:gap-[88px]">
        <figure
          className="m-0 w-full max-w-[380px] min-[900px]:sticky min-[900px]:top-24"
          style={{
            clipPath:
              shutterState === "armed"
                ? "inset(0 0 100% 0)"
                : "inset(0 0 0% 0)",
            transition:
              shutterState === "revealed"
                ? "clip-path 1.1s cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
          }}
        >
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px]"
            style={{
              background:
                "radial-gradient(80% 55% at 75% 8%, rgba(255, 205, 117, 0.32), transparent), linear-gradient(160deg, #3f3f46, #18181b)",
            }}
          >
            {PROFILE.aboutPhoto ? (
              <Image
                src={PROFILE.aboutPhoto}
                alt={PROFILE.aboutPhotoAlt}
                fill
                sizes="(max-width: 900px) 380px, 380px"
                loading="eager"
                className="object-cover"
              />
            ) : (
              <svg
                viewBox="0 0 100 125"
                preserveAspectRatio="xMidYMid slice"
                className="block h-full w-full"
                role="img"
                aria-label="Placeholder foto profil"
              >
                <circle cx="50" cy="50" r="17" fill="#fff" fillOpacity=".5" />
                <path
                  d="M14 125c0-27 16-41 36-41s36 14 36 41z"
                  fill="#fff"
                  fillOpacity=".5"
                />
              </svg>
            )}
          </div>
          <figcaption className="mt-3 text-[14px] text-[#a1a1aa]">
            {PROFILE.aboutCaption}
          </figcaption>
        </figure>

        <div>
          <h2 className="m-0 mb-10 text-balance font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.08] tracking-[-0.03em]">
            {PROFILE.aboutHeading}
          </h2>

          {PROFILE.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="m-0 mb-5 max-w-[62ch] text-[17px] leading-[1.7] text-[#c9c9d0]"
            >
              {paragraph}
            </p>
          ))}

          <ul className="mt-11 mb-0 list-none border-t border-white/10 p-0">
            {PROFILE.facts.map((fact) => {
              const isMailto = fact.href?.startsWith("mailto:");
              const isCopied = copiedValue === fact.value;

              return (
                <li
                  key={fact.label}
                  className="grid grid-cols-[7rem_1fr] items-center gap-4 border-b border-white/10 py-4 text-[16px] sm:grid-cols-[8.5rem_1fr]"
                >
                  <span className="text-[#a1a1aa]">{fact.label}</span>
                  {fact.href ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={fact.href}
                        className="underline decoration-[rgba(255,205,117,0.6)] decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[#ffcd75]"
                      >
                        {fact.value}
                      </a>
                      {isMailto && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(fact.value)}
                            aria-label={`Salin alamat email ${fact.value}`}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[12px] font-medium text-[#e4e4e7] transition-colors hover:bg-white/[0.12]"
                          >
                            {isCopied ? (
                              <>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffcd75" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M20 6L9 17l-5-5" />
                                </svg>
                                <span className="text-[#ffcd75]">Tersalin</span>
                              </>
                            ) : (
                              <>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="9" y="9" width="13" height="13" rx="2" />
                                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                          <span className="sr-only" role="status" aria-live="polite">
                            {isCopied ? `${fact.value} disalin ke papan klip` : ""}
                          </span>
                        </>
                      )}
                    </div>
                  ) : (
                    <span>{fact.value}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
