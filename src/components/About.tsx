"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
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
      className="border-t border-white/[0.09]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-12 px-6 py-24 min-[900px]:grid-cols-[4fr_7fr] min-[900px]:gap-20 min-[900px]:py-28">
        <figure
          className="m-0 w-full max-w-[380px] min-[900px]:sticky min-[900px]:top-24"
          style={{
            clipPath:
              shutterState === "armed"
                ? "inset(0 0 100% 0)"
                : "inset(0 0 0% 0)",
            transition:
              shutterState === "revealed"
                ? "clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
          }}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-white/[0.09] bg-[#121215]">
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
                <circle cx="50" cy="50" r="17" fill="#fff" fillOpacity=".35" />
                <path
                  d="M14 125c0-27 16-41 36-41s36 14 36 41z"
                  fill="#fff"
                  fillOpacity=".35"
                />
              </svg>
            )}
          </div>
          <figcaption className="mt-3 text-[13px] text-[#9898a2]">
            {PROFILE.aboutCaption}
          </figcaption>
        </figure>

        <div>
          <h2 className="m-0 mb-8 text-balance font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#fafafa]">
            {PROFILE.aboutHeading}
          </h2>

          {PROFILE.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="m-0 mb-4 max-w-[62ch] text-[16px] leading-[1.7] text-[#c4c4cc]"
            >
              {paragraph}
            </p>
          ))}

          <ul className="mt-10 mb-0 list-none border-t border-white/[0.09] p-0">
            {PROFILE.facts.map((fact) => {
              const isMailto = fact.href?.startsWith("mailto:");
              const isCopied = copiedValue === fact.value;

              return (
                <li
                  key={fact.label}
                  className="grid grid-cols-[7rem_1fr] items-center gap-4 border-b border-white/[0.09] py-4 text-[15px] sm:grid-cols-[8rem_1fr]"
                >
                  <span className="text-[#9898a2]">{fact.label}</span>
                  {fact.href ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={fact.href}
                        className="underline decoration-[rgba(255,205,117,0.6)] decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[#ffcd75]"
                      >
                        {fact.value}
                      </a>
                      {isMailto && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(fact.value)}
                            aria-label={`Salin alamat email ${fact.value}`}
                            className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-[8px] border border-white/[0.09] bg-[#1a1a1f] px-3 text-[12px] font-medium text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-[#232329] active:scale-[0.98]"
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  size={16}
                                  strokeWidth={1.5}
                                  className="text-[#ffcd75]"
                                  aria-hidden="true"
                                />
                                <span className="text-[#ffcd75]">Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  size={16}
                                  strokeWidth={1.5}
                                  className="text-[#9898a2]"
                                  aria-hidden="true"
                                />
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
