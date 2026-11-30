"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PROFILE } from "@/data/profile";
import { TRACKS } from "@/data/track";
import { MusicPlayer } from "@/components/MusicPlayer";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax ranges calibrated to a ~900px hero viewport matching DESIGN.md speeds
  const o1Y = useTransform(scrollYProgress, [0, 1], [0, 315]);
  const o2Y = useTransform(scrollYProgress, [0, 1], [0, 162]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, 252]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 126]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const playerY = useTransform(scrollYProgress, [0, 1], [0, -198]);

  const riseStyle = (stepIndex: number): React.CSSProperties => {
    if (prefersReduced) {
      return { opacity: 1, transform: "none" };
    }
    return {
      opacity: 1,
      transform: ready ? "none" : "translateY(16px)",
      transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
      transitionDelay: `${stepIndex * 80}ms`,
    };
  };

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Ambient studio light & hairline ring parallax layer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.span
          className="absolute block h-[60vmax] w-[60vmax] rounded-full"
          style={{
            right: "-20vmax",
            top: "-25vmax",
            background:
              "radial-gradient(circle, rgba(255, 205, 117, 0.2), transparent 65%)",
            y: prefersReduced ? 0 : o1Y,
          }}
        />
        <motion.span
          className="absolute block h-[42vmax] w-[42vmax] rounded-full"
          style={{
            left: "-14vmax",
            bottom: "-4vmax",
            background:
              "radial-gradient(circle, rgba(120, 130, 255, 0.14), transparent 56%)",
            y: prefersReduced ? 0 : o2Y,
          }}
        />
        <motion.span
          className="absolute right-[6%] top-[16%] block aspect-square w-[min(46vmax,560px)] rounded-full border border-white/10"
          style={{
            y: prefersReduced ? 0 : ringY,
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-[88px] pb-[56px] min-[960px]:pt-[110px] min-[960px]:pb-[70px]">
        <div className="grid grid-cols-1 items-center gap-10 min-[960px]:grid-cols-[7fr_5fr]">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { y: copyY, opacity: copyOpacity }
            }
          >
            <h1
              style={riseStyle(2)}
              className="m-0 mb-[22px] font-display text-[clamp(44px,8vw,96px)] font-bold leading-[0.98] tracking-[-0.04em]"
            >
              {PROFILE.heroGreeting}{" "}
              <em className="not-italic bg-gradient-to-br from-white from-30% to-[#ffcd75] bg-clip-text text-transparent">
                {PROFILE.name}
              </em>
            </h1>

            <p
              style={riseStyle(3)}
              className="m-0 mb-8 max-w-[520px] text-[18px] leading-[1.6] text-[#a1a1aa]"
            >
              {PROFILE.heroLead}
            </p>

            <div style={riseStyle(4)} className="flex flex-wrap gap-3">
              <a
                href={PROFILE.heroPrimaryCta.href}
                className={cn(buttonVariants({ variant: "solid" }), "no-underline")}
              >
                {PROFILE.heroPrimaryCta.label}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>

              <a
                href={PROFILE.heroSecondaryCta.href}
                className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
              >
                {PROFILE.heroSecondaryCta.label}
              </a>
            </div>
          </motion.div>

          <motion.div
            className="w-full max-w-[360px] justify-self-center"
            style={prefersReduced ? undefined : { y: playerY }}
          >
            <div style={riseStyle(5)}>
              <MusicPlayer tracks={TRACKS} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
