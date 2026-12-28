"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
} from "lucide-react";
import { TRACKS } from "@/data/track";
import {
  formatTrackTime,
  useAudioPlayer,
} from "@/components/music/use-audio-player";
import { cn } from "@/lib/utils";

export function ListeningRoom() {
  const {
    currentTrack,
    trackIndex,
    totalTracks,
    duration,
    currentTime,
    isPlaying,
    volume,
    hasRealAudio,
    togglePlay,
    prevTrack,
    nextTrack,
    selectTrack,
    handleSeekInput,
    handleSeekCommit,
    handleVolumeChange,
  } = useAudioPlayer(TRACKS);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      id="musik"
      aria-labelledby="musik-h"
      className="mx-auto w-full max-w-[1040px] px-6 py-20 md:py-24"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h2
          id="musik-h"
          className="m-0 font-normal text-[clamp(24px,3vw,32px)] leading-[1.2] tracking-[-0.015em] text-[#efece6]"
        >
          Ruang dengar
        </h2>
        <p className="m-0 text-[14px] text-[#969086]">
          {hasRealAudio
            ? "Daftar putar lokal"
            : "Mode pratinjau visual · belum ada berkas audio"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 rounded-[12px] border border-[rgba(239,236,230,0.12)] bg-[#181816] p-6 lg:grid-cols-[auto_1fr_17rem] lg:items-center">
        {/* Album cover */}
        <div className="relative grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-[8px] border border-[rgba(239,236,230,0.12)] bg-[#22211e] text-[#969086] sm:h-32 sm:w-32">
          {currentTrack.cover ? (
            <Image
              src={currentTrack.cover}
              alt={`Sampul ${currentTrack.title}`}
              fill
              sizes="128px"
              className="object-cover"
            />
          ) : (
            <Music size={28} strokeWidth={1.5} aria-hidden="true" />
          )}
        </div>

        {/* Now playing + controls */}
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-[18px] font-medium text-[#efece6]">
                {currentTrack.title}
              </div>
              <div className="mt-0.5 truncate text-[14px] text-[#969086]">
                {currentTrack.artist} ·{" "}
                <span className="tabular-nums">
                  {trackIndex + 1}/{totalTracks}
                </span>
              </div>
            </div>

            {currentTrack.externalUrl && (
              <a
                href={currentTrack.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Dengar di ${currentTrack.externalLabel ?? "platform musik"}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-[rgba(239,236,230,0.12)] bg-[#22211e] text-[#b4aea4] transition-colors hover:border-[rgba(239,236,230,0.24)] hover:text-[#efece6]"
              >
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="mt-4">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.5}
              value={currentTime}
              onChange={(e) => handleSeekInput(Number(e.target.value))}
              onMouseUp={(e) =>
                handleSeekCommit(Number((e.target as HTMLInputElement).value))
              }
              onTouchEnd={(e) =>
                handleSeekCommit(Number((e.target as HTMLInputElement).value))
              }
              onKeyUp={(e) =>
                handleSeekCommit(Number((e.target as HTMLInputElement).value))
              }
              aria-label="Posisi lagu"
              className="mp-range"
              style={{ "--p": `${progressPercent}%` } as React.CSSProperties}
            />
            <div className="mt-1 flex justify-between text-[12px] tabular-nums text-[#969086]">
              <span>{formatTrackTime(currentTime)}</span>
              <span>{"\u2212" + formatTrackTime(duration - currentTime)}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTrack}
                aria-label="Lagu sebelumnya"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.10)] bg-transparent text-[#b4aea4] transition-colors hover:border-[rgba(239,236,230,0.24)] hover:text-[#efece6]"
              >
                <SkipBack size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Jeda" : "Putar"}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[8px] bg-[#efece6] px-4 text-[13px] font-medium text-[#111110] transition-colors hover:bg-[#ded9ce]"
              >
                {isPlaying ? (
                  <>
                    <Pause size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Jeda</span>
                  </>
                ) : (
                  <>
                    <Play size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Putar</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                aria-label="Lagu berikutnya"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-[8px] border border-[rgba(239,236,230,0.10)] bg-transparent text-[#b4aea4] transition-colors hover:border-[rgba(239,236,230,0.24)] hover:text-[#efece6]"
              >
                <SkipForward size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex w-full max-w-[160px] items-center gap-2 text-[#969086]">
              <Volume1 size={15} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="mp-range mp-vol"
                style={{ "--p": `${volume}%` } as React.CSSProperties}
              />
              <Volume2 size={15} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
            </div>
          </div>
        </div>

        {/* Clickable track list */}
        <div className="border-t border-[rgba(239,236,230,0.10)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <ul
            aria-label="Daftar lagu"
            className="m-0 flex list-none flex-col gap-1 p-0"
          >
            {TRACKS.map((track, idx) => {
              const isCurrent = idx === trackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => selectTrack(idx)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] border-0 px-3 py-2 text-left transition-colors duration-150",
                      isCurrent
                        ? "bg-[#22211e] text-[#efece6]"
                        : "bg-transparent text-[#969086] hover:bg-[#22211e]/60 hover:text-[#efece6]"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          isCurrent ? "bg-[#d9a65e]" : "bg-transparent"
                        )}
                      />
                      <span className="truncate text-[14px] font-medium">
                        {track.title}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] tabular-nums text-[#969086]">
                      {formatTrackTime(track.dur)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
