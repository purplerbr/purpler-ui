import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import {
  formatTime,
  PROGRESS_INTERVAL_MS,
  VideoPlayer,
  type VideoPlayerProps,
  type VideoProgress,
} from './VideoPlayer';

type Handler = (event: string, data: unknown) => void;

// hls.js double: records what the player asks for and lets the test emit its events.
const { MockHls } = vi.hoisted(() => {
  class MockHls {
    static instances: MockHls[] = [];
    static supported = true;
    static isSupported = () => MockHls.supported;
    static Events = { MANIFEST_PARSED: 'hlsManifestParsed', ERROR: 'hlsError' } as const;
    static ErrorTypes = { MEDIA_ERROR: 'mediaError', NETWORK_ERROR: 'networkError' } as const;
    handlers = new Map<string, Handler>();
    levels: { width: number; height: number; bitrate: number }[] = [];
    startLevel = -1;
    currentLevel = -1;
    nextLevel = -1;
    loadSource = vi.fn();
    attachMedia = vi.fn();
    startLoad = vi.fn();
    recoverMediaError = vi.fn();
    destroy = vi.fn();
    constructor(public config: unknown) {
      MockHls.instances.push(this);
    }
    on(event: string, handler: Handler) {
      this.handlers.set(event, handler);
    }
    emit(event: string, data: unknown) {
      this.handlers.get(event)?.(event, data);
    }
    parseManifest(levels: MockHls['levels']) {
      this.levels = levels;
      this.emit(MockHls.Events.MANIFEST_PARSED, { levels });
    }
  }
  return { MockHls };
});

vi.mock('hls.js', () => ({ default: MockHls }));

const SRC = 'https://cdn.example.com/videos/aula-1/master.m3u8';
const LEVELS = [
  { width: 1280, height: 720, bitrate: 3 },
  { width: 854, height: 480, bitrate: 2 },
  { width: 640, height: 360, bitrate: 1 },
];

/** jsdom does not play media: this element keeps its state and fires the events a browser would. */
function fakeMedia(video: HTMLVideoElement, duration = 600) {
  const media = { currentTime: 0, duration, paused: true, volume: 1, muted: false, rate: 1 };
  const fire = (type: string) => {
    fireEvent(video, new Event(type));
  };
  const props: Record<string, PropertyDescriptor> = {
    currentTime: {
      get: () => media.currentTime,
      set: (value: number) => {
        media.currentTime = value;
      },
    },
    duration: { get: () => media.duration },
    paused: { get: () => media.paused },
    volume: {
      get: () => media.volume,
      set: (value: number) => {
        media.volume = value;
        fire('volumechange');
      },
    },
    muted: {
      get: () => media.muted,
      set: (value: boolean) => {
        media.muted = value;
        fire('volumechange');
      },
    },
    playbackRate: {
      get: () => media.rate,
      set: (value: number) => {
        media.rate = value;
        fire('ratechange');
      },
    },
  };
  for (const [name, descriptor] of Object.entries(props)) {
    Object.defineProperty(video, name, { configurable: true, ...descriptor });
  }
  vi.spyOn(video, 'play').mockImplementation(() => {
    media.paused = false;
    fire('play');
    return Promise.resolve();
  });
  vi.spyOn(video, 'pause').mockImplementation(() => {
    media.paused = true;
    fire('pause');
  });
  fire('durationchange');
  return media;
}

function renderPlayer(props: Partial<VideoPlayerProps> = {}) {
  const view = render(<VideoPlayer src={SRC} title="Aula 1" {...props} />);
  const video = view.container.querySelector('video');
  if (!video) throw new Error('no video');
  const media = fakeMedia(video);
  return { ...view, video, media };
}

const lastHls = () => {
  const hls = MockHls.instances.at(-1);
  if (!hls) throw new Error('hls.js was not created');
  return hls;
};

const button = (name: string | RegExp) => screen.getByRole('button', { name });

beforeAll(() => {
  // Radix positions the menu with ResizeObserver and pointer capture, which jsdom lacks.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
  );
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = () => undefined;
  Element.prototype.scrollIntoView = () => undefined;
});

beforeEach(() => {
  MockHls.instances = [];
  MockHls.supported = true;
});

afterEach(() => {
  vi.useRealTimers();
});

describe('VideoPlayer', () => {
  it('is a named region with labelled controls and no axe violations', async () => {
    const { container } = renderPlayer();

    const region = screen.getByRole('region', { name: 'Vídeo: Aula 1' });
    const controls = within(region).getByRole('group', { name: 'Controles do vídeo' });
    expect(within(controls).getByRole('button', { name: 'Reproduzir' })).toBeInTheDocument();
    expect(within(controls).getByRole('slider', { name: 'Posição no vídeo' })).toHaveAttribute(
      'aria-valuetext',
      '0:00 de 10:00'
    );
    expect(within(controls).getByRole('slider', { name: 'Volume' })).toBeInTheDocument();
    expect(within(controls).getByRole('button', { name: 'Velocidade: 1x' })).toBeInTheDocument();
    expect(button('Tela cheia')).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('button', { name: 'Legendas' })).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('keeps the video out of save, native fullscreen, picture-in-picture and casting', () => {
    const { video } = renderPlayer();

    expect(video).toHaveAttribute('controlslist', 'nodownload nofullscreen noremoteplayback');
    expect(video).toHaveAttribute('disablepictureinpicture');
    expect(video).toHaveAttribute('disableremoteplayback');
    expect(fireEvent.contextMenu(video)).toBe(false);
  });

  it('types onProgress with the progress only, not the section media event', () => {
    const onProgress: VideoPlayerProps['onProgress'] = (progress) => {
      expectTypeOf(progress).toEqualTypeOf<VideoProgress>();
    };
    expect(onProgress).toBeTypeOf('function');
    expectTypeOf<VideoPlayerProps['onEnded']>().toEqualTypeOf<(() => void) | undefined>();
  });

  it('loads hls.js on demand and starts at 480p from the resume point', async () => {
    const { video } = renderPlayer({ startAt: 125 });
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(1);
    });
    const hls = lastHls();

    expect(hls.loadSource).toHaveBeenCalledWith(SRC);
    expect(hls.attachMedia).toHaveBeenCalledWith(video);
    expect(hls.config).toMatchObject({ autoStartLoad: false, enableWorker: false });
    act(() => {
      hls.parseManifest(LEVELS);
    });
    expect(hls.startLevel).toBe(1);
    expect(hls.startLoad).toHaveBeenCalledWith(125);
  });

  it('lets ABR pick the start position when there is no resume point', async () => {
    renderPlayer();
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(1);
    });
    act(() => {
      lastHls().parseManifest(LEVELS);
    });

    expect(lastHls().startLoad).toHaveBeenCalledWith(-1);
  });

  it('switches quality: a fixed one through currentLevel, Automático through nextLevel', async () => {
    const user = userEvent.setup();
    renderPlayer();
    expect(screen.queryByRole('button', { name: /Qualidade/ })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(1);
    });
    const hls = lastHls();
    act(() => {
      hls.parseManifest(LEVELS);
    });

    await user.click(button('Qualidade: Automático'));
    const items = screen.getAllByRole('menuitemradio');
    expect(items.map((item) => item.textContent)).toEqual(['Automático', '720p', '480p', '360p']);
    await user.click(screen.getByRole('menuitemradio', { name: '720p' }));
    expect(hls.currentLevel).toBe(0);
    expect(button('Qualidade: 720p')).toBeInTheDocument();

    hls.nextLevel = 2;
    await user.click(button('Qualidade: 720p'));
    await user.click(screen.getByRole('menuitemradio', { name: 'Automático' }));
    expect(hls.nextLevel).toBe(-1);
  });

  it('tries one media recovery, then shows an error on the next fatal error', async () => {
    renderPlayer();
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(1);
    });
    const hls = lastHls();

    act(() => {
      hls.emit(MockHls.Events.ERROR, { fatal: false, type: 'networkError' });
      hls.emit(MockHls.Events.ERROR, { fatal: true, type: 'mediaError' });
    });
    expect(hls.recoverMediaError).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    act(() => {
      hls.emit(MockHls.Events.ERROR, { fatal: true, type: 'mediaError' });
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível carregar o vídeo.');
  });

  it('shows the error when the browser supports neither hls.js nor native HLS', async () => {
    MockHls.supported = false;
    renderPlayer();

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(MockHls.instances).toHaveLength(0);
  });

  it('destroys hls.js when the source changes or the player goes away', async () => {
    const { rerender, unmount } = renderPlayer();
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(1);
    });
    const first = lastHls();

    rerender(<VideoPlayer src="/aula-2/master.m3u8" title="Aula 2" />);
    expect(first.destroy).toHaveBeenCalled();
    await waitFor(() => {
      expect(MockHls.instances).toHaveLength(2);
    });
    unmount();
    expect(lastHls().destroy).toHaveBeenCalled();
  });

  it('plays natively on Safari, seeks to the resume point and has no quality menu', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'canPlayType').mockReturnValue('maybe');
    const { video } = renderPlayer({ startAt: 42 });

    expect(video).toHaveAttribute('src', SRC);
    fireEvent(video, new Event('loadedmetadata'));
    expect(video.currentTime).toBe(42);
    fireEvent(video, new Event('error'));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(MockHls.instances).toHaveLength(0);
    expect(screen.queryByRole('button', { name: /Qualidade/ })).not.toBeInTheDocument();
  });

  it('plays, pauses, mutes, changes volume, speed and position from the controls', async () => {
    const user = userEvent.setup();
    const { video, media } = renderPlayer();

    await user.click(button('Reproduzir'));
    expect(media.paused).toBe(false);
    await user.click(button('Pausar'));
    expect(media.paused).toBe(true);

    await user.click(button('Sem som'));
    expect(button('Sem som')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.change(screen.getByRole('slider', { name: 'Volume' }), { target: { value: '0.5' } });
    expect(media.volume).toBe(0.5);
    expect(media.muted).toBe(false);
    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuetext', '50%');

    await user.click(button('Velocidade: 1x'));
    await user.click(screen.getByRole('menuitemradio', { name: '1,5x' }));
    expect(media.rate).toBe(1.5);
    expect(button('Velocidade: 1,5x')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('slider', { name: 'Posição no vídeo' }), {
      target: { value: '83' },
    });
    expect(media.currentTime).toBe(83);
    fireEvent(video, new Event('timeupdate'));
    expect(screen.getByText('1:23 / 10:00')).toBeInTheDocument();
  });

  it('shows a loading state while the video waits for data', () => {
    const { video } = renderPlayer();

    fireEvent(video, new Event('waiting'));
    expect(screen.getByRole('status', { name: 'Carregando o vídeo…' })).toBeInTheDocument();
    fireEvent(video, new Event('playing'));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('answers the keyboard shortcuts', async () => {
    const user = userEvent.setup();
    const { media } = renderPlayer({ captions: { src: '/aula-1.vtt' } });
    media.currentTime = 100;

    await user.keyboard(' ');
    expect(media.paused).toBe(false);
    await user.keyboard('k');
    expect(media.paused).toBe(true);
    await user.keyboard('{ArrowRight}');
    expect(media.currentTime).toBe(110);
    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(media.currentTime).toBe(90);
    await user.keyboard('{ArrowDown}');
    expect(media.volume).toBeCloseTo(0.9);
    await user.keyboard('{ArrowUp}{ArrowUp}');
    expect(media.volume).toBe(1);
    await user.keyboard('M');
    expect(media.muted).toBe(true);
    await user.keyboard('c');
    expect(button('Legendas')).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('f');
    expect(button('Tela cheia')).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{Escape}');
    expect(button('Tela cheia')).toHaveAttribute('aria-pressed', 'false');
  });

  it('ignores the shortcuts while typing, with modifiers, behind a modal and on a focused button', async () => {
    const user = userEvent.setup();
    render(
      <>
        <label>
          Busca <input />
        </label>
        <VideoPlayer src={SRC} title="Aula 1" />
      </>
    );
    const video = document.querySelector('video');
    if (!video) throw new Error('no video');
    const media = fakeMedia(video);

    await user.type(screen.getByRole('textbox', { name: 'Busca' }), 'k m');
    await user.keyboard('{Control>}k{/Control}');
    expect(media.paused).toBe(true);
    expect(media.muted).toBe(false);

    button('Sem som').focus();
    await user.keyboard(' ');
    expect(media.paused).toBe(true);
    expect(media.muted).toBe(true);

    const modal = document.createElement('div');
    modal.setAttribute('aria-modal', 'true');
    document.body.append(modal);
    await user.keyboard('k');
    expect(media.paused).toBe(true);
    modal.remove();
  });

  it('asks the browser for fullscreen on the container, which holds the overlay', async () => {
    const user = userEvent.setup();
    const requestFullscreen = vi.fn(() => Promise.resolve());
    Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreen,
    });
    try {
      renderPlayer({ overlay: <span data-testid="watermark">Ana · a***@gmail.com</span> });
      const region = screen.getByRole('region', { name: 'Vídeo: Aula 1' });

      expect(within(region).getByTestId('watermark')).toBeInTheDocument();
      await user.click(button('Tela cheia'));
      expect(requestFullscreen.mock.contexts[0]).toBe(region);

      Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: region });
      fireEvent(document, new Event('fullscreenchange'));
      expect(button('Tela cheia')).toHaveAttribute('aria-pressed', 'true');

      const exitFullscreen = vi.fn(() => Promise.resolve());
      Object.defineProperty(document, 'exitFullscreen', {
        configurable: true,
        value: exitFullscreen,
      });
      await user.click(button('Tela cheia'));
      expect(exitFullscreen).toHaveBeenCalled();
    } finally {
      Reflect.deleteProperty(HTMLElement.prototype, 'requestFullscreen');
      Reflect.deleteProperty(document, 'fullscreenElement');
      Reflect.deleteProperty(document, 'exitFullscreen');
    }
  });

  it('turns the captions track on and off', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <VideoPlayer src={SRC} title="Aula 1" captions={{ src: '/aula-1.vtt', label: 'Legenda' }} />
    );
    const track = container.querySelector('track');
    if (!track) throw new Error('no track');
    const textTrack = { mode: 'hidden' };
    Object.defineProperty(track, 'track', { value: textTrack });

    expect(track).toHaveAttribute('src', '/aula-1.vtt');
    expect(track).toHaveAttribute('srclang', 'pt-BR');
    expect(track).toHaveAttribute('label', 'Legenda');
    await user.click(button('Legendas'));
    expect(textTrack.mode).toBe('showing');
    await user.click(button('Legendas'));
    expect(textTrack.mode).toBe('hidden');
  });

  it('reports progress every minute while playing, on pause, when hidden, on pagehide and on unmount', () => {
    vi.useFakeTimers();
    const onProgress = vi.fn();
    const onEnded = vi.fn();
    const { video, media, unmount } = renderPlayer({ onProgress, onEnded });
    media.duration = 600.4;

    act(() => {
      void video.play();
    });
    media.currentTime = 61.9;
    act(() => {
      vi.advanceTimersByTime(PROGRESS_INTERVAL_MS);
    });
    expect(onProgress).toHaveBeenLastCalledWith({ positionSeconds: 61, durationSeconds: 600 });

    act(() => {
      video.pause();
    });
    act(() => {
      vi.advanceTimersByTime(PROGRESS_INTERVAL_MS);
    });
    expect(onProgress).toHaveBeenCalledTimes(2);

    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    fireEvent(document, new Event('visibilitychange'));
    fireEvent(window, new Event('pagehide'));
    expect(onProgress).toHaveBeenCalledTimes(4);

    fireEvent(video, new Event('ended'));
    expect(onEnded).toHaveBeenCalledTimes(1);
    unmount();
    expect(onProgress).toHaveBeenCalledTimes(5);
  });

  it('reports the previous lesson to its own callback when the source changes', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { media, rerender } = renderPlayer({ onProgress: first });
    media.currentTime = 300;

    rerender(<VideoPlayer src="/aula-2/master.m3u8" title="Aula 2" onProgress={second} />);
    expect(first).toHaveBeenCalledWith({ positionSeconds: 300, durationSeconds: 600 });
    expect(second).not.toHaveBeenCalled();
  });

  it('reports nothing while the duration is unknown', () => {
    const onProgress = vi.fn();
    const { video, media } = renderPlayer({ onProgress });
    media.duration = Number.NaN;

    fireEvent(video, new Event('pause'));
    expect(onProgress).not.toHaveBeenCalled();
  });
});

describe('formatTime', () => {
  it('formats minutes and hours, and shows 0:00 for unknown time', () => {
    expect(formatTime(83.7)).toBe('1:23');
    expect(formatTime(3723)).toBe('1:02:03');
    expect(formatTime(Number.NaN)).toBe('0:00');
  });
});
