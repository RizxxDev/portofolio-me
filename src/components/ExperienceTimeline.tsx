"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Calendar, Flag, Layers } from "lucide-react";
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
        fillEl.style.transform = "translateX(-50%) scaleY(1)";
        setActiveCount(EXPERIENCE_ITEMS.length);
        return;
      }

      const rect = timelineEl.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(window.innerHeight * 0.6 - rect.top, rect.height)
      );
      const railSpan = Math.max(1, rect.height - RAIL_TOP_OFFSET);
      const scale = Math.max(
        0,
        Math.min(1, (progress - RAIL_TOP_OFFSET) / railSpan)
      );
      fillEl.style.transform = `translateX(-50%) scaleY(${scale})`;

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
      className="border-t border-white/[0.09]"
    >
      <div className="mx-auto w-full max-w-[860px] px-6 py-24 min-[720px]:py-28">
        <h2
          id="exp-h"
          className="m-0 max-w-[24ch] text-balance font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#fafafa]"
        >
          {EXPERIENCE_HEADER.heading}
        </h2>

        <div
          ref={timelineRef}
          className="relative mt-14 [--tl-x:20px] min-[601px]:[--tl-x:28px]"
        >
          {/* Base hairline track */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 w-[2px] -translate-x-1/2 bg-white/[0.09]"
            style={{ left: "var(--tl-x)", top: `${RAIL_TOP_OFFSET}px` }}
          />
          {/* Scroll-driven Safelight Amber progress line */}
          <span
            ref={fillRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 w-[2px] rounded-[2px] bg-[#ffcd75]"
            style={{
              left: "var(--tl-x)",
              top: `${RAIL_TOP_OFFSET}px`,
              transformOrigin: "top",
              transform: "translateX(-50%) scaleY(0)",
            }}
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
                    paddingLeft: "calc(var(--tl-x) * 2 + 24px)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -translate-x-1/2 bg-[#09090b] px-2 py-2 font-display text-[16px] font-medium tabular-nums transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: "var(--tl-x)",
                      color: isActive ? "#ffcd75" : "#85858f",
                    }}
                  >
                    {numLabel}
                  </span>

                  <div className="mb-4 flex items-center gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-white/[0.09] bg-[#16161a] font-display text-[18px] font-medium text-[#fafafa]">
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={`Logo ${item.company}`}
                          width={32}
                          height={32}
                          className="h-8 w-8 object-contain"
                        />
                      ) : (
                        item.company.charAt(0)
                      )}
                    </div>
                    <div>
                      <p className="m-0 text-[14px] text-[#9898a2]">
                        {item.company}
                      </p>
                      <h3 className="m-0 mt-1 font-display text-[20px] font-medium leading-[1.25] text-[#fafafa]">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <p className="m-0 mb-3 flex items-start gap-3 text-[15px] text-[#c4c4cc] tabular-nums">
                    <Calendar
                      size={16}
                      strokeWidth={1.5}
                      className="mt-1 h-4 w-4 shrink-0 text-[#9898a2]"
                      aria-hidden="true"
                    />
                    <span>{item.period}</span>
                  </p>

                  <div className="m-0 mb-3 flex items-start gap-3 text-[15px]">
                    <Layers
                      size={16}
                      strokeWidth={1.5}
                      className="mt-1.5 h-4 w-4 shrink-0 text-[#9898a2]"
                      aria-hidden="true"
                    />
                    <ul
                      aria-label="Keahlian"
                      className="m-0 flex list-none flex-wrap gap-2 p-0"
                    >
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-[6px] border border-white/[0.08] bg-[#16161a] px-3 py-1 text-[12px] font-medium text-[#c4c4cc]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="m-0 mb-3 flex items-start gap-3 text-[15px] font-medium text-[#fafafa]">
                    <Flag
                      size={16}
                      strokeWidth={1.5}
                      className="mt-1 h-4 w-4 shrink-0 text-[#9898a2]"
                      aria-hidden="true"
                    />
                    <span>{item.highlight}</span>
                  </p>

                  <p className="m-0 mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-[#9898a2]">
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
