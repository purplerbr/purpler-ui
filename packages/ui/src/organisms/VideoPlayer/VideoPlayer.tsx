import {
  Captions,
  Check,
  Maximize,
  Minimize,
  Pause,
  Play,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { Button } from '../../atoms/Button';
import { Spinner } from '../../atoms/Spinner';
import { Alert, AlertDescription } from '../../molecules/Alert';
import { cn } from '../../utils/cn';
import { AUTO_QUALITY, useHlsSource, type VideoQuality } from './useHlsSource';
import {
  videoPlayerControlsVariants,
  videoPlayerMenuItemVariants,
  videoPlayerMenuVariants,
  videoPlayerRangeVariants,
  videoPlayerStageVariants,
  videoPlayerVariants,
} from './VideoPlayer.variants';

export const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] as const;
/** How often a playing video reports its progress. */
export const PROGRESS_INTERVAL_MS = 60_000;
const SEEK_STEP_SECONDS = 10;
const VOLUME_STEP = 0.1;

/** Whole seconds, ready for the playback endpoint. */
export interface VideoProgress {
  positionSeconds: number;
  durationSeconds: number;
}

export interface VideoCaptions {
  /** WebVTT file. */
  src: string;
  label?: string;
  srcLang?: string;
}

// The section's media onProgress and onEnded would merge into the player's own callbacks.
export type VideoPlayerProps = Omit<
  ComponentProps<'section'>,
  'title' | 'children' | 'onProgress' | 'onEnded'
> & {
  /** HLS master playlist. */
  src: string;
  /** Lesson name; the section is named "Vídeo: {title}". */
  title: string;
  poster?: string;
  /** Resume point, in seconds. */
  startAt?: number;
  captions?: VideoCaptions;
  /** Drawn over the video, inside the fullscreen container (the watermark). */
  overlay?: ReactNode;
  /** Every 60 s while playing, on pause, when the page hides or leaves, and when the source goes away. */
  onProgress?: (progress: VideoProgress) => void;
  onEnded?: () => void;
};

type Shortcut =
  | 'play'
  | 'back'
  | 'forward'
  | 'louder'
  | 'quieter'
  | 'mute'
  | 'fullscreen'
  | 'captions';

const SHORTCUTS: Readonly<Record<string, Shortcut>> = {
  ' ': 'play',
  k: 'play',
  ArrowLeft: 'back',
  ArrowRight: 'forward',
  ArrowUp: 'louder',
  ArrowDown: 'quieter',
  m: 'mute',
  f: 'fullscreen',
  c: 'captions',
};

const TYPING =
  'input:not([type="range"]),textarea,select,[contenteditable=""],[contenteditable="true"]';
// A focused control keeps its own keys: Space presses a button, the arrows move a slider or a menu.
const OWNS_SPACE = 'button,a[href],summary,[role="button"],[role="menuitemradio"]';
const OWNS_ARROWS = 'input[type="range"],[role="menu"]';

/** The shortcut a key press asks for, or null when the key belongs to something else on the page. */
function shortcutFor(event: KeyboardEvent, player: Element): Shortcut | null {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return null;
  const shortcut = SHORTCUTS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
  if (!shortcut) return null;
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(TYPING)) return null;
  if (shortcut === 'play' && event.key === ' ' && target?.closest(OWNS_SPACE)) return null;
  if (event.key.startsWith('Arrow') && target?.closest(OWNS_ARROWS)) return null;
  const blockedByModal = [...document.querySelectorAll('[aria-modal="true"]')].some(
    (modal) => !modal.contains(player)
  );
  return blockedByModal ? null : shortcut;
}

/** 83 → "1:23"; 3723 → "1:02:03". */
export function formatTime(seconds: number): string {
  const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = String(total % 60).padStart(2, '0');
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${secs}` : `${minutes}:${secs}`;
}

const formatRate = (rate: number) => `${rate.toLocaleString('pt-BR')}x`;
const formatQuality = (quality: VideoQuality) =>
  quality === AUTO_QUALITY ? 'Automático' : `${quality}p`;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function ChoiceMenu<T extends string | number>({
  label,
  trigger,
  value,
  options,
  format,
  onChange,
}: {
  label: string;
  trigger: ReactNode;
  value: T;
  options: readonly T[];
  format: (option: T) => string;
  onChange: (option: T) => void;
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label={`${label}: ${format(value)}`}>
          {trigger}
        </Button>
      </DropdownMenu.Trigger>
      {/* No portal: the menu must stay inside the fullscreen container to show. */}
      <DropdownMenu.Content
        side="top"
        align="end"
        sideOffset={4}
        className={videoPlayerMenuVariants()}
      >
        <DropdownMenu.Label className="px-3 py-1 text-small text-muted-foreground">
          {label}
        </DropdownMenu.Label>
        <DropdownMenu.RadioGroup
          value={String(value)}
          onValueChange={(next) => {
            const option = options.find((candidate) => String(candidate) === next);
            if (option !== undefined) onChange(option);
          }}
        >
          {options.map((option) => (
            <DropdownMenu.RadioItem
              key={option}
              value={String(option)}
              className={videoPlayerMenuItemVariants()}
            >
              {format(option)}
              <DropdownMenu.ItemIndicator className="absolute end-3 inline-flex">
                <Check aria-hidden="true" className="size-4" />
              </DropdownMenu.ItemIndicator>
            </DropdownMenu.RadioItem>
          ))}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

/** Lesson player: HLS (hls.js on demand, native on Safari), quality, speed, captions and shortcuts. */
export function VideoPlayer({
  className,
  src,
  title,
  poster,
  startAt = 0,
  captions,
  overlay,
  onProgress,
  onEnded,
  ...props
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const onProgressRef = useRef(onProgress);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [windowMode, setWindowMode] = useState(false);

  useEffect(() => {
    onProgressRef.current = onProgress;
  });

  const report = useCallback((video: HTMLVideoElement | null) => {
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    onProgressRef.current?.({
      positionSeconds: Math.floor(video.currentTime),
      durationSeconds: Math.round(video.duration),
    });
  }, []);

  // Before the source hook, so its cleanup reads the position before the source goes away.
  // The element is kept here because React clears the ref before an unmount cleanup runs.
  useEffect(() => {
    const video = videoRef.current;
    const onPageHide = () => {
      report(video);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') report(video);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      report(video);
    };
  }, [report, src]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      report(videoRef.current);
    }, PROGRESS_INTERVAL_MS);
    return () => {
      clearInterval(timer);
    };
  }, [playing, report]);

  const { qualities, quality, selectQuality, failed } = useHlsSource(videoRef, src, startAt);

  useEffect(() => {
    const track = videoRef.current?.querySelector('track')?.track;
    if (track) track.mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn, captions?.src]);

  useEffect(() => {
    const onChange = () => {
      setFullscreen(
        document.fullscreenElement !== null && document.fullscreenElement === containerRef.current
      );
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Blocked by the browser or no source yet: the play button stays.
    });
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = clamp(seconds, 0, video.duration);
  }, []);

  const changeVolume = useCallback((next: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = clamp(next, 0, 1);
    video.muted = video.volume === 0;
  }, []);

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (typeof container.requestFullscreen === 'function') {
      container.requestFullscreen().catch(() => undefined);
    } else {
      // iPhone has no element fullscreen; the native video one would hide the overlay (watermark).
      setWindowMode((on) => !on);
    }
  }, []);

  useEffect(() => {
    const player = containerRef.current;
    if (!player) return undefined;
    const actions: Record<Shortcut, (video: HTMLVideoElement) => void> = {
      play: togglePlay,
      back: (video) => {
        seekTo(video.currentTime - SEEK_STEP_SECONDS);
      },
      forward: (video) => {
        seekTo(video.currentTime + SEEK_STEP_SECONDS);
      },
      louder: (video) => {
        changeVolume(video.volume + VOLUME_STEP);
      },
      quieter: (video) => {
        changeVolume(video.volume - VOLUME_STEP);
      },
      mute: (video) => {
        video.muted = !video.muted;
      },
      fullscreen: toggleFullscreen,
      captions: () => {
        setCaptionsOn((on) => !on);
      },
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const video = videoRef.current;
      if (event.key === 'Escape') setWindowMode(false);
      const shortcut = shortcutFor(event, player);
      if (!video || !shortcut) return;
      event.preventDefault();
      actions[shortcut](video);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [togglePlay, seekTo, changeVolume, toggleFullscreen]);

  const expanded = fullscreen || windowMode;
  const shownVolume = muted ? 0 : volume;

  return (
    <section
      ref={containerRef}
      data-slot="video-player"
      aria-label={`Vídeo: ${title}`}
      className={cn(
        videoPlayerVariants({ mode: windowMode ? 'window' : fullscreen ? 'fullscreen' : 'inline' }),
        className
      )}
      {...props}
    >
      <div className={videoPlayerStageVariants({ expanded })}>
        {/* The <track> comes with `captions`; a lesson without a .vtt file still plays. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          ref={videoRef}
          poster={poster}
          playsInline
          preload="metadata"
          // The overlay (watermark) only shows in the container: no save, native fullscreen, PiP or cast.
          controlsList="nodownload nofullscreen noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          className="size-full object-contain"
          onClick={togglePlay}
          onContextMenu={(event) => {
            event.preventDefault();
          }}
          onPlay={() => {
            setPlaying(true);
          }}
          onPause={(event) => {
            setPlaying(false);
            setWaiting(false);
            report(event.currentTarget);
          }}
          onEnded={onEnded}
          onWaiting={() => {
            setWaiting(true);
          }}
          onPlaying={() => {
            setWaiting(false);
          }}
          onTimeUpdate={(event) => {
            setTime(event.currentTarget.currentTime);
          }}
          onDurationChange={(event) => {
            const { duration: next } = event.currentTarget;
            setDuration(Number.isFinite(next) ? next : 0);
          }}
          onVolumeChange={(event) => {
            setVolume(event.currentTarget.volume);
            setMuted(event.currentTarget.muted);
          }}
          onRateChange={(event) => {
            setRate(event.currentTarget.playbackRate);
          }}
        >
          {captions ? (
            <track
              kind="captions"
              src={captions.src}
              srcLang={captions.srcLang ?? 'pt-BR'}
              label={captions.label ?? 'Português'}
            />
          ) : null}
        </video>
        {waiting && !failed ? <Spinner label="Carregando o vídeo…" className="absolute" /> : null}
        {failed ? (
          <Alert variant="destructive" className="absolute inset-x-4 w-auto">
            <AlertDescription>
              Não foi possível carregar o vídeo. Tente de novo mais tarde.
            </AlertDescription>
          </Alert>
        ) : null}
        {overlay}
      </div>
      <div role="group" aria-label="Controles do vídeo" className={videoPlayerControlsVariants()}>
        <input
          type="range"
          aria-label="Posição no vídeo"
          aria-valuetext={`${formatTime(time)} de ${formatTime(duration)}`}
          min={0}
          max={duration}
          step={1}
          value={Math.min(time, duration)}
          disabled={duration === 0}
          onChange={(event) => {
            seekTo(Number(event.target.value));
          }}
          className={cn(videoPlayerRangeVariants(), 'w-full')}
        />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={playing ? 'Pausar' : 'Reproduzir'}
            onClick={togglePlay}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Sem som"
            aria-pressed={muted}
            onClick={() => {
              const video = videoRef.current;
              if (video) video.muted = !video.muted;
            }}
          >
            {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
          </Button>
          <input
            type="range"
            aria-label="Volume"
            aria-valuetext={`${String(Math.round(shownVolume * 100))}%`}
            min={0}
            max={1}
            step={0.05}
            value={shownVolume}
            onChange={(event) => {
              changeVolume(Number(event.target.value));
            }}
            className={cn(videoPlayerRangeVariants(), 'hidden w-20 sm:block')}
          />
          <span className="ms-1 text-small whitespace-nowrap tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <span className="flex-1" />
          {captions ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Legendas"
              aria-pressed={captionsOn}
              onClick={() => {
                setCaptionsOn((on) => !on);
              }}
            >
              <Captions aria-hidden="true" />
            </Button>
          ) : null}
          <ChoiceMenu<number>
            label="Velocidade"
            trigger={<span className="text-small">{formatRate(rate)}</span>}
            value={rate}
            options={PLAYBACK_RATES}
            format={formatRate}
            onChange={(next) => {
              if (videoRef.current) videoRef.current.playbackRate = next;
            }}
          />
          {qualities.length > 0 ? (
            <ChoiceMenu<VideoQuality>
              label="Qualidade"
              trigger={<Settings aria-hidden="true" />}
              value={quality}
              options={[AUTO_QUALITY, ...qualities]}
              format={formatQuality}
              onChange={selectQuality}
            />
          ) : null}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Tela cheia"
            aria-pressed={expanded}
            onClick={toggleFullscreen}
          >
            {expanded ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </section>
  );
}
