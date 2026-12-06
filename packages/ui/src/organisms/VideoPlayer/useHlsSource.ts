import type { default as Hls, HlsConfig } from 'hls.js';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/** Lets the player pick the rendition (ABR); the default choice. */
export const AUTO_QUALITY = 'auto';

/** Automatic, or a rendition by its short side in pixels (480 for 480p, portrait included). */
export type VideoQuality = typeof AUTO_QUALITY | number;

const HLS_MIME_TYPE = 'application/vnd.apple.mpegurl';
const START_QUALITY = 480;

// Loading waits for the start level; captions come from the sidecar <track>, not the stream.
// No blob: Worker, so the store CSP stays without worker-src; fMP4 needs no transmuxing.
export const HLS_CONFIG: Partial<HlsConfig> = {
  autoStartLoad: false,
  enableWorker: false,
  capLevelToPlayerSize: true,
  maxBufferLength: 30,
  maxMaxBufferLength: 60,
  enableWebVTT: false,
  enableIMSC1: false,
  enableCEA708Captions: false,
};

/** The part of an hls.js level this module reads. */
export interface LevelInfo {
  width: number;
  height: number;
  bitrate: number;
}

/** Short side of a level, so a portrait 720×1280 rendition reads as 720p; 0 when unknown. */
export const qualityOf = (level: LevelInfo): number =>
  level.width > 0 && level.height > 0 ? Math.min(level.width, level.height) : level.height;

/** Qualities for the menu, highest first, each one once. */
export const qualitiesFromLevels = (levels: readonly LevelInfo[]): number[] =>
  [...new Set(levels.map(qualityOf).filter((quality) => quality > 0))].sort((a, b) => b - a);

/** Index of the level that plays a quality (highest bit rate on a tie), or -1. */
export const findLevelIndex = (levels: readonly LevelInfo[], quality: number): number =>
  levels.reduce(
    (best, level, index) =>
      qualityOf(level) === quality && (best === -1 || level.bitrate > (levels[best]?.bitrate ?? 0))
        ? index
        : best,
    -1
  );

/** 480p when it exists, else the highest below it; -1 lets ABR choose the start. */
export const pickStartLevel = (levels: readonly LevelInfo[]): number => {
  const below = levels.map(qualityOf).filter((quality) => quality > 0 && quality <= START_QUALITY);
  return below.length ? findLevelIndex(levels, Math.max(...below)) : -1;
};

/** Safari (every iOS browser) plays HLS natively; elsewhere hls.js drives MSE and the quality menu. */
export const prefersNativeHls = (video: HTMLMediaElement): boolean => {
  if (video.canPlayType(HLS_MIME_TYPE) === '') return false;
  const isAppleWebKit = globalThis.navigator.vendor.startsWith('Apple');
  const hasMediaSource =
    typeof globalThis.MediaSource === 'function' || 'ManagedMediaSource' in globalThis;
  return isAppleWebKit || !hasMediaSource;
};

interface SourceState {
  src: string;
  qualities: number[];
  quality: VideoQuality;
  failed: boolean;
}

const initialState = (src: string): SourceState => ({
  src,
  qualities: [],
  quality: AUTO_QUALITY,
  failed: false,
});

interface HlsStart {
  video: HTMLVideoElement;
  src: string;
  startAt: () => number;
  isActive: () => boolean;
  update: (patch: Partial<SourceState>) => void;
}

/** Imports hls.js on demand (its own chunk) and attaches it; resolves null when it should not play. */
async function startHlsJs({
  video,
  src,
  startAt,
  isActive,
  update,
}: HlsStart): Promise<Hls | null> {
  const { default: HlsPlayer } = await import('hls.js');
  if (!isActive()) return null;
  if (!HlsPlayer.isSupported()) {
    update({ failed: true });
    return null;
  }

  const hls = new HlsPlayer(HLS_CONFIG);
  let triedMediaRecovery = false;
  hls.on(HlsPlayer.Events.MANIFEST_PARSED, (_event, data) => {
    hls.startLevel = pickStartLevel(data.levels);
    const start = startAt();
    hls.startLoad(start > 0 ? start : -1);
    update({ qualities: qualitiesFromLevels(data.levels) });
  });
  hls.on(HlsPlayer.Events.ERROR, (_event, data) => {
    // hls.js retries non-fatal errors itself; a media error gets one recovery before giving up.
    if (!data.fatal) return;
    if (data.type === HlsPlayer.ErrorTypes.MEDIA_ERROR && !triedMediaRecovery) {
      triedMediaRecovery = true;
      hls.recoverMediaError();
      return;
    }
    update({ failed: true });
  });
  hls.loadSource(src);
  hls.attachMedia(video);
  return hls;
}

export interface HlsSource {
  /** Qualities for the menu, highest first; empty hides the menu (native HLS picks by itself). */
  qualities: number[];
  quality: VideoQuality;
  selectQuality: (quality: VideoQuality) => void;
  /** The source could not play. */
  failed: boolean;
}

/** Plays an HLS master playlist in the video: hls.js (lazy) or native HLS, starting at `startAt`. */
export function useHlsSource(
  videoRef: RefObject<HTMLVideoElement | null>,
  src: string,
  startAt: number
): HlsSource {
  const [stored, setStored] = useState(() => initialState(src));
  // A new source starts from scratch in this same render, never with the previous one's menu.
  const state = stored.src === src ? stored : initialState(src);
  const hlsRef = useRef<Hls | null>(null);
  const startAtRef = useRef(startAt);

  useEffect(() => {
    startAtRef.current = startAt;
  }, [startAt]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let active = true;
    const update = (patch: Partial<SourceState>) => {
      if (!active) return;
      setStored((previous) => ({
        ...(previous.src === src ? previous : initialState(src)),
        ...patch,
      }));
    };
    const fail = () => {
      update({ failed: true });
    };

    if (prefersNativeHls(video)) {
      const seekToStart = () => {
        if (startAtRef.current > 0) video.currentTime = startAtRef.current;
      };
      video.addEventListener('loadedmetadata', seekToStart, { once: true });
      video.addEventListener('error', fail);
      video.src = src;
      return () => {
        active = false;
        video.removeEventListener('loadedmetadata', seekToStart);
        video.removeEventListener('error', fail);
        video.removeAttribute('src');
      };
    }

    startHlsJs({ video, src, startAt: () => startAtRef.current, isActive: () => active, update })
      .then((hls) => {
        if (active) hlsRef.current = hls;
        else hls?.destroy();
      })
      // The chunk did not load (offline, or a deploy replaced it).
      .catch(fail);
    return () => {
      active = false;
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [videoRef, src]);

  const selectQuality = useCallback(
    (quality: VideoQuality) => {
      const hls = hlsRef.current;
      if (!hls) return;
      if (quality === AUTO_QUALITY) {
        // Back to ABR from the next segment, keeping the buffer.
        hls.nextLevel = -1;
      } else {
        const index = findLevelIndex(hls.levels, quality);
        if (index === -1) return;
        hls.currentLevel = index;
      }
      setStored((previous) => (previous.src === src ? { ...previous, quality } : previous));
    },
    [src]
  );

  return {
    qualities: state.qualities,
    quality: state.quality,
    selectQuality,
    failed: state.failed,
  };
}
