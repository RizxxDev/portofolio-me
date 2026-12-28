"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { useLoaderSession } from "@/components/MotionProvider";

const STORAGE_KEY = "portfolio_loader_seen";

interface LoaderProps {
  onReady: () => void;
}

export function Loader({ onReady }: LoaderProps) {
  const { hasPlayed, markPlayed } = useLoaderSession();
  const [phase, setPhase] = useState<"loading" | "lifting" | "hidden">(() =>
    hasPlayed ? "hidden" : "loading"
  );
  const countRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    if (hasPlayed) {
      onReadyRef.current();
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seenInSession =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(STORAGE_KEY) === "1";
    const hasSectionHash =
      window.location.hash.length > 1 && window.location.hash !== "#beranda";

    if (seenInSession || hasSectionHash || prefersReduced) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore private browsing storage restrictions
      }
      const raf = requestAnimationFrame(() => {
        setPhase("hidden");
        markPlayed();
        onReadyRef.current();
      });
      return () => cancelAnimationFrame(raf);
    }

    document.body.style.overflow = "hidden";
    const duration = 250;
    let startTime: number | null = null;
    let frameId = 0;
    let holdTimer = 0;
    let readyTimer = 0;
    let hideTimer = 0;

    const finish = () => {
      setPhase("lifting");
      document.body.style.overflow = "";
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }

      readyTimer = window.setTimeout(() => {
        onReadyRef.current();
      }, 30);

      hideTimer = window.setTimeout(() => {
        setPhase("hidden");
        markPlayed();
      }, 240);
    };

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * 100);

      if (countRef.current) countRef.current.textContent = String(value);
      if (barRef.current) barRef.current.style.width = `${value}%`;

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(finish, 0);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(readyTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, [hasPlayed, markPlayed]);

  if (hasPlayed || phase === "hidden") return null;

  return (
    <div
      id="loader"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090b] text-[#fafafa] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        paddingTop: "max(32px, env(safe-area-inset-top, 0px))",
        paddingBottom: "max(32px, env(safe-area-inset-bottom, 0px))",
        paddingLeft: "32px",
        paddingRight: "32px",
        transform: phase === "lifting" ? "translateY(-100%)" : "translateY(0)",
      }}
    >
      <div className="font-display text-[15px] font-medium text-[#9898a2]">
        {PROFILE.loaderLabel}
      </div>
      <div>
        <div
          ref={countRef}
          className="font-display text-[clamp(88px,24vw,220px)] font-medium leading-[0.88] tracking-[-0.04em] tabular-nums"
        >
          0
        </div>
        <div className="mt-4 h-[2px] w-full bg-white/[0.10]">
          <span ref={barRef} className="block h-full w-0 bg-[#ffcd75]" />
        </div>
      </div>
    </div>
  );
}
