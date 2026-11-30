"use client";

import { useState } from "react";
import Image from "next/image";
import type { SocialAccount, SocialPlatformId } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface FlipCardProps {
  account: SocialAccount;
}

function formatStatCount(value: number): string {
  if (value >= 10000) return `${Math.round(value / 1000)} rb`;
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(".", ",").replace(",0", "")} rb`;
  }
  return String(value);
}

function PlatformIcon({
  id,
  className,
}: {
  id: SocialPlatformId;
  className?: string;
}) {
  if (id === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3c.3 2.3 1.7 3.8 3.8 4v3.2c-1.4 0-2.8-.4-3.8-1.2v6.2a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.3a2.5 2.5 0 1 0 1.7 2.3V3z" />
    </svg>
  );
}

export function FlipCard({ account }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    setFlipped((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    if (e.key === " ") {
      e.preventDefault();
    } else if (e.key === "Enter") {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    if (e.key === " ") {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
  };

  const avatarGradient =
    account.id === "instagram"
      ? "linear-gradient(45deg, #f58529, #dd2a7b 55%, #8134af)"
      : "linear-gradient(135deg, #25f4ee, #161618 45%, #fe2c55)";

  return (
    <div
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`Kartu ${account.label} ${account.name}. Tekan Enter atau Spasi untuk membalik kartu.`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={cn(
        "flip-card h-[330px] w-[250px] cursor-pointer rounded-[20px]",
        flipped && "is-flipped"
      )}
    >
      <div className="flip-card-inner relative h-full w-full">
        {/* Front Face */}
        <div
          className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[20px] border border-white/10 px-[22px] py-7"
          style={{
            background: "linear-gradient(135deg, #1c1c21, #0f0f12)",
          }}
        >
          <div
            className="relative mb-5 grid h-24 w-24 place-items-center overflow-hidden rounded-full text-white shadow-[0_0_0_3px_rgba(255,255,255,0.12)]"
            style={{ background: avatarGradient }}
          >
            {account.img ? (
              <Image
                src={account.img}
                alt={`Foto profil ${account.name}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            ) : (
              <PlatformIcon id={account.id} className="h-[42px] w-[42px]" />
            )}
          </div>
          <h3 className="m-0 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
            {account.name}
          </h3>
          <p className="m-0 mt-1 text-[15px] text-[#a1a1aa]">@{account.user}</p>
        </div>

        {/* Back Face */}
        <div
          className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-between rounded-[20px] border border-white/10 px-[22px] py-7"
          style={{
            background: "linear-gradient(315deg, #1c1c21, #0f0f12)",
          }}
        >
          <p className="m-0 text-[14px] leading-[1.6] text-[#c9c9d0]">
            {account.bio}
          </p>

          <div className="flex w-full justify-between px-[6px]">
            <div>
              <b className="block font-display text-[18px] font-bold tabular-nums">
                {formatStatCount(account.stats.following)}
              </b>
              <span className="text-[12px] text-[#a1a1aa]">Mengikuti</span>
            </div>
            <div>
              <b className="block font-display text-[18px] font-bold tabular-nums">
                {formatStatCount(account.stats.followers)}
              </b>
              <span className="text-[12px] text-[#a1a1aa]">Pengikut</span>
            </div>
            <div>
              <b className="block font-display text-[18px] font-bold tabular-nums">
                {formatStatCount(account.stats.posts)}
              </b>
              <span className="text-[12px] text-[#a1a1aa]">
                {account.postLabel}
              </span>
            </div>
          </div>

          <a
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-[11px] text-[14px] font-medium text-[#09090b] no-underline transition-all duration-200 hover:scale-[1.03] hover:bg-[#e4e4e7]"
          >
            <PlatformIcon id={account.id} className="h-[18px] w-[18px]" />
            Ikuti di {account.label}
          </a>
        </div>
      </div>
    </div>
  );
}
