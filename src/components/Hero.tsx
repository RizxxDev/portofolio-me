"use client";

import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { TRACKS } from "@/data/track";
import { MusicPlayer } from "@/components/MusicPlayer";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const prefersReduced = useReducedMotion();

  const riseStyle = (stepIndex: number): React.CSSProperties => {
    if (prefersReduced) {
      return { opacity: 1, transform: "none" };
    }
    return {
      opacity: 1,
      transform: ready ? "none" : "translateY(10px)",
      transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
      transitionDelay: `${stepIndex * 40}ms`,
    };
  };

  return (
    <section
      id="beranda"
      className="relative flex min-h-[100svh] items-center bg-[#09090b]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-24 pb-16 min-[960px]:pt-28 min-[960px]:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 min-[960px]:grid-cols-[7fr_5fr]">
          <div>
            <p
              style={riseStyle(0)}
              className="m-0 mb-4 text-[14px] font-medium text-[#9898a2]"
            >
              {PROFILE.name}
            </p>

            <h1
              style={riseStyle(1)}
              className="m-0 mb-6 font-display text-[clamp(36px,5.2vw,64px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#fafafa]"
            >
              {PROFILE.heroHeadline}
            </h1>

            <p
              style={riseStyle(2)}
              className="m-0 mb-8 max-w-[34rem] text-[18px] leading-[1.6] text-[#c4c4cc]"
            >
              {PROFILE.heroLead}
            </p>

            <div style={riseStyle(3)} className="flex flex-wrap gap-3">
              <a
                href={PROFILE.heroPrimaryCta.href}
                className={cn(buttonVariants({ variant: "solid" }), "no-underline")}
              >
                {PROFILE.heroPrimaryCta.label}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.heroSecondaryCta.href}
                className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
              >
                {PROFILE.heroSecondaryCta.label}
              </a>
            </div>
          </div>

          <div
            style={riseStyle(4)}
            className="w-full max-w-[360px] justify-self-center"
          >
            <MusicPlayer tracks={TRACKS} />
          </div>
        </div>
      </div>
    </section>
  );
}
