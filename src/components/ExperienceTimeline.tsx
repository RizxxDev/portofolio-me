"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { EXPERIENCE_HEADER, EXPERIENCE_ITEMS } from "@/data/experience";

const RAIL_TOP_OFFSET = 28;

export function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState<number>(0);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    const fillEl = fillRef.current;
    if (!timelineEl || !fillEl) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (mq.matches) {
        fillEl.style.height = `calc(100% - ${RAIL_TOP_OFFSET}px)`;
        setActiveCount(EXPERIENCE_ITEMS.length);
        return;
      }

      const rect = timelineEl.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(window.innerHeight * 0.6 - rect.top, rect.height)
      );
      fillEl.style.height = `${Math.max(0, progress - RAIL_TOP_OFFSET)}px`;

      let count = 0;
      for (let i = 0; i < itemRefs.current.length; i++) {
        const li = itemRefs.current[i];
        if (li && li.offsetTop + 20 <= progress) {
          count = i + 1;
        }
      }
      setActiveCount((prev) => (prev === count ? prev : count));
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    mq.addEventListener("change", requestUpdate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      mq.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <section
      id="pengalaman"
      aria-labelledby="exp-h"
      className="border-t border-white/10"
    >
      <div className="mx-auto w-full max-w-[860px] px-6 pt-[100px] pb-[120px]">
        <h2
          id="exp-h"
          className="m-0 max-w-[22ch] text-balance font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]"
        >
          {EXPERIENCE_HEADER.heading}
        </h2>

        <div
          ref={timelineRef}
          className="relative mt-[56px] [--tl-x:18px] min-[601px]:[--tl-x:28px]"
        >
          {/* Base hairline track */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 w-[2px] -translate-x-1/2 bg-white/10"
            style={{ left: "var(--tl-x)", top: `${RAIL_TOP_OFFSET}px` }}
          />
          {/* Scroll-driven Safelight Amber progress line */}
          <span
            ref={fillRef}
            aria-hidden="true"
            className="pointer-events-none absolute w-[2px] -translate-x-1/2 rounded-[2px] bg-[#ffcd75]"
            style={{ left: "var(--tl-x)", top: `${RAIL_TOP_OFFSET}px`, height: 0 }}
          />

          <ol className="m-0 list-none p-0">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isActive = idx < activeCount;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative pb-16 last:pb-0"
                  style={{
                    paddingLeft: "calc(var(--tl-x) * 2 + 28px)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -translate-x-1/2 bg-[#09090b] px-[6px] py-2 font-display text-[18px] font-semibold tabular-nums transition-colors duration-400"
                    style={{
                      left: "var(--tl-x)",
                      color: isActive ? "#ffcd75" : "#71717a",
                    }}
                  >
                    {numLabel}
                  </span>

                  <div className="mb-[18px] flex items-center gap-[14px]">
                    <div className="grid h-[54px] w-[54px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-white/[0.07] font-display text-[22px] font-bold text-[#ffcd75]">
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={`Logo ${item.company}`}
                          width={36}
                          height={36}
                          className="h-9 w-9 object-contain"
                        />
                      ) : (
                        item.company.charAt(0)
                      )}
                    </div>
                    <div>
                      <p className="m-0 text-[14px] text-[#a1a1aa]">
                        {item.company}
                      </p>
                      <h3 className="m-0 mt-[2px] font-display text-[clamp(20px,3vw,26px)] font-bold leading-[1.15] tracking-[-0.02em]">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <p className="m-0 mb-3 flex items-start gap-[10px] text-[15px]">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-[2px] h-5 w-5 shrink-0 fill-none stroke-[#ffcd75]"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
                      <path d="M3.5 10h17M8 3v4M16 3v4" />
                    </svg>
                    <span>{item.period}</span>
                  </p>

                  <div className="m-0 mb-3 flex items-start gap-[10px] text-[15px]">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-[2px] h-5 w-5 shrink-0 fill-none stroke-[#ffcd75]"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l9 5-9 5-9-5z" />
                      <path d="M3 13l9 5 9-5" />
                    </svg>
                    <ul
                      aria-label="Keahlian"
                      className="m-0 flex list-none flex-wrap gap-2 p-0"
                    >
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-white/[0.08] px-3 py-[3px] text-[13px] font-medium text-[#e4e4e7]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="m-0 mb-3 flex items-start gap-[10px] text-[15px] font-medium">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-[2px] h-5 w-5 shrink-0 fill-none stroke-[#ffcd75]"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                    </svg>
                    <span>{item.highlight}</span>
                  </p>

                  <p className="m-0 mt-4 max-w-[60ch] leading-[1.7] text-[#a1a1aa]">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
