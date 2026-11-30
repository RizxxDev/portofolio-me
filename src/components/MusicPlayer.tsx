"use client";

import Image from "next/image";
import type { TrackData } from "@/types/portfolio";
import {
  formatTrackTime,
  useAudioPlayer,
} from "@/components/music/use-audio-player";

interface MusicPlayerProps {
  tracks: TrackData[];
}

export function MusicPlayer({ tracks }: MusicPlayerProps) {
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
    handleSeekInput,
    handleSeekCommit,
    handleVolumeChange,
  } = useAudioPlayer(tracks);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      id="mp"
      role="group"
      aria-label="Pemutar musik"
      className="w-full max-w-[360px] select-none rounded-[36px] border border-white/10 bg-[rgba(110,110,116,0.38)] px-[22px] pt-[22px] pb-[18px] text-white shadow-[0_30px_60px_rgba(0,0,0,0.35)] backdrop-blur-[24px]"
    >
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[22px] bg-gradient-to-br from-[#fafafa] to-[#a1a1aa] text-[#52525b]">
        {currentTrack.cover ? (
          <Image
            src={currentTrack.cover}
            alt={`Sampul album ${currentTrack.title}`}
            fill
            sizes="(max-width: 960px) 320px, 316px"
            className="object-cover"
            priority
          />
        ) : (
          <svg viewBox="0 0 24 24" className="h-[34%] w-[34%]" aria-hidden="true">
            <path
              d="M9 18V6l11-2v12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6.5" cy="18" r="3" fill="currentColor" />
            <circle cx="17.5" cy="16" r="3" fill="currentColor" />
          </svg>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 text-[12px] font-medium text-white/60">
        <span>
          {currentTrack.device}
          {totalTracks > 1 ? ` · ${trackIndex + 1}/${totalTracks}` : ""}
        </span>
        {!hasRealAudio && (
          <span className="text-white/55">Pratinjau visual · tanpa audio</span>
        )}
      </div>

      <div className="mt-[4px] mb-[14px] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate font-display text-[19px] font-bold leading-[1.2]">
            {currentTrack.title}
          </div>
          <div className="truncate text-[15px] text-white/65">
            {currentTrack.artist}
          </div>
        </div>
        {currentTrack.externalUrl ? (
          <a
            href={currentTrack.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Dengar di ${currentTrack.externalLabel ?? "platform musik"}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        ) : (
          <span className="grid shrink-0 text-white/70" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M5.5 17a8 8 0 1 1 13 0" />
              <path d="M8.7 17a4.5 4.5 0 1 1 6.6 0" />
              <path d="M12 14l5 6H7z" fill="currentColor" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>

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

      <div className="flex justify-between text-[12px] text-white/55 tabular-nums">
        <span>{formatTrackTime(currentTime)}</span>
        <span>{"\u2212" + formatTrackTime(duration - currentTime)}</span>
      </div>

      <div className="flex items-center justify-between px-[14px] pt-1 pb-[10px]">
        <button
          type="button"
          onClick={prevTrack}
          aria-label="Lagu sebelumnya"
          className="grid cursor-pointer place-items-center rounded-[14px] border-0 bg-transparent p-[10px] text-white transition-transform duration-150 active:scale-90 active:opacity-70"
        >
          <svg width="36" height="28" viewBox="0 0 36 28" className="fill-white" aria-hidden="true">
            <rect x="4" y="5" width="4" height="18" rx="1.5" />
            <path d="M10 14L29 4V24Z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda" : "Putar"}
          className="grid cursor-pointer place-items-center rounded-[14px] border-0 bg-transparent p-[10px] text-white transition-transform duration-150 active:scale-90 active:opacity-70"
        >
          {isPlaying ? (
            <svg width="34" height="40" viewBox="0 0 34 40" className="fill-white stroke-white" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="4" width="8" height="32" rx="2" />
              <rect x="21" y="4" width="8" height="32" rx="2" />
            </svg>
          ) : (
            <svg width="34" height="40" viewBox="0 0 34 40" className="fill-white stroke-white" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 5L30 20L7 35Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={nextTrack}
          aria-label="Lagu berikutnya"
          className="grid cursor-pointer place-items-center rounded-[14px] border-0 bg-transparent p-[10px] text-white transition-transform duration-150 active:scale-90 active:opacity-70"
        >
          <svg width="36" height="28" viewBox="0 0 36 28" className="fill-white" aria-hidden="true">
            <path d="M26 14L7 4V24Z" />
            <rect x="28" y="5" width="4" height="18" rx="1.5" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-3 text-white/60">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
          <path d="M3 9h4l5-4v14l-5-4H3z" />
        </svg>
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
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="shrink-0">
          <path d="M3 9h4l5-4v14l-5-4H3z" stroke="none" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" fill="none" />
        </svg>
      </div>
    </div>
  );
}
