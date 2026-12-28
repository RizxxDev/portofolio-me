"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TrackData } from "@/types/portfolio";

export function formatTrackTime(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function useAudioPlayer(tracks: TrackData[]) {
  const [trackIndex, setTrackIndex] = useState(0);
  const currentTrack = tracks[trackIndex] ?? tracks[0];
  const hasRealAudio = Boolean(currentTrack?.src);

  const [loadedDuration, setLoadedDuration] = useState<{
    trackId: string;
    duration: number;
  } | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(
    hasRealAudio ? 0 : (currentTrack?.initialTime ?? 0)
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(80);

  const duration =
    loadedDuration?.trackId === currentTrack?.id
      ? loadedDuration.duration
      : (currentTrack?.dur ?? 180);

  const isSeekingRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(volume);
  const shouldResumeOnSwitchRef = useRef(false);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    if (!currentTrack?.src) {
      audioRef.current = null;
      return;
    }

    const trackId = currentTrack.id;
    const audio = new Audio(currentTrack.src);
    audio.volume = volumeRef.current / 100;
    audioRef.current = audio;

    const handleLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setLoadedDuration({ trackId, duration: audio.duration });
      }
    };
    const handleTimeUpdate = () => {
      if (!isSeekingRef.current) setCurrentTime(audio.currentTime);
    };
    const handleEnded = () => {
      if (tracks.length > 1) {
        shouldResumeOnSwitchRef.current = true;
        setTrackIndex((prev) => {
          const nextIdx = (prev + 1) % tracks.length;
          const nextTrackItem = tracks[nextIdx];
          setCurrentTime(
            nextTrackItem?.src ? 0 : (nextTrackItem?.initialTime ?? 0)
          );
          return nextIdx;
        });
      } else {
        setIsPlaying(false);
        setCurrentTime(0);
      }
    };

    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    if (shouldResumeOnSwitchRef.current) {
      shouldResumeOnSwitchRef.current = false;
      audio.play().catch(() => setIsPlaying(false));
    }

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, [currentTrack, tracks]);

  useEffect(() => {
    if (hasRealAudio || !isPlaying) return;
    const interval = window.setInterval(() => {
      if (isSeekingRef.current) return;
      setCurrentTime((prev) => {
        const next = prev + 0.25;
        return next >= duration ? 0 : next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [hasRealAudio, isPlaying, duration]);

  const togglePlay = useCallback(() => {
    const next = !isPlaying;
    setIsPlaying(next);
    const audio = audioRef.current;
    if (audio) {
      if (next) {
        audio.play().catch(() => setIsPlaying(false));
      } else {
        audio.pause();
      }
    }
  }, [isPlaying]);

  const switchTrack = useCallback(
    (delta: number) => {
      if (tracks.length <= 1) return;
      shouldResumeOnSwitchRef.current = isPlaying;
      const nextIdx = (trackIndex + delta + tracks.length) % tracks.length;
      const nextTrackItem = tracks[nextIdx];
      setTrackIndex(nextIdx);
      setCurrentTime(nextTrackItem?.src ? 0 : (nextTrackItem?.initialTime ?? 0));
    },
    [isPlaying, trackIndex, tracks]
  );

  const selectTrack = useCallback(
    (index: number) => {
      if (index < 0 || index >= tracks.length || index === trackIndex) return;
      shouldResumeOnSwitchRef.current = isPlaying;
      const nextTrackItem = tracks[index];
      setTrackIndex(index);
      setCurrentTime(nextTrackItem?.src ? 0 : (nextTrackItem?.initialTime ?? 0));
    },
    [isPlaying, trackIndex, tracks]
  );

  const handleSeekInput = useCallback((value: number) => {
    isSeekingRef.current = true;
    setCurrentTime(value);
  }, []);

  const handleSeekCommit = useCallback(
    (value: number) => {
      isSeekingRef.current = false;
      const clamped = Math.min(duration, Math.max(0, value));
      setCurrentTime(clamped);
      if (audioRef.current) audioRef.current.currentTime = clamped;
    },
    [duration]
  );

  const handleVolumeChange = useCallback((value: number) => {
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value / 100;
  }, []);

  return {
    currentTrack,
    trackIndex,
    totalTracks: tracks.length,
    duration,
    currentTime,
    isPlaying,
    volume,
    hasRealAudio,
    togglePlay,
    prevTrack: () => switchTrack(-1),
    nextTrack: () => switchTrack(1),
    selectTrack,
    handleSeekInput,
    handleSeekCommit,
    handleVolumeChange,
  };
}
