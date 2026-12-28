"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Disc3,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
} from "lucide-react";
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
      className="w-full max-w-[360px] select-none rounded-[24px] border border-white/[0.09] bg-[#141418] p-4 text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[8px] border border-white/[0.08] bg-[#1a1a1f] text-[#9898a2]">
        {currentTrack.cover ? (
          <Image
            src={currentTrack.cover}
            alt={`Sampul album ${currentTrack.title}`}
            fill
            sizes="(max-width: 960px) 320px, 326px"
            className="object-cover"
            priority
          />
        ) : (
          <Music size={32} strokeWidth={1.5} aria-hidden="true" />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 text-[12px] text-[#9898a2] tabular-nums">
        <span>
          {currentTrack.device}
          {totalTracks > 1 ? ` · ${trackIndex + 1}/${totalTracks}` : ""}
        </span>
        {!hasRealAudio && <span>Pratinjau visual · tanpa audio</span>}
      </div>

      <div className="mt-2 mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate font-display text-[18px] font-medium leading-[1.25] text-[#fafafa]">
            {currentTrack.title}
          </div>
          <div className="truncate text-[14px] text-[#9898a2]">
            {currentTrack.artist}
          </div>
        </div>
        {currentTrack.externalUrl ? (
          <a
            href={currentTrack.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Dengar di ${currentTrack.externalLabel ?? "platform musik"}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border border-white/[0.09] bg-[#1a1a1f] text-[#c4c4cc] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:text-[#fafafa]"
          >
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        ) : (
          <span className="grid shrink-0 text-[#9898a2]" aria-hidden="true">
            <Disc3 size={18} strokeWidth={1.5} />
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

      <div className="mt-1 flex justify-between text-[12px] text-[#9898a2] tabular-nums">
        <span>{formatTrackTime(currentTime)}</span>
        <span>{"\u2212" + formatTrackTime(duration - currentTime)}</span>
      </div>

      <div className="mt-3 mb-3 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prevTrack}
          aria-label="Lagu sebelumnya"
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-[8px] border-0 bg-transparent text-[#c4c4cc] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.06] hover:text-[#fafafa] active:scale-[0.98]"
        >
          <SkipBack size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda" : "Putar"}
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-[10px] border border-white/[0.09] bg-[#1a1a1f] text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-[#232329] active:scale-[0.98]"
        >
          {isPlaying ? (
            <Pause size={20} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Play size={20} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={nextTrack}
          aria-label="Lagu berikutnya"
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-[8px] border-0 bg-transparent text-[#c4c4cc] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.06] hover:text-[#fafafa] active:scale-[0.98]"
        >
          <SkipForward size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center gap-3 text-[#9898a2]">
        <Volume1 size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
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
        <Volume2 size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
      </div>
    </div>
  );
}
