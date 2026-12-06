import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  findLevelIndex,
  pickStartLevel,
  prefersNativeHls,
  qualitiesFromLevels,
  qualityOf,
} from './useHlsSource';

const level = (width: number, height: number, bitrate = 1) => ({ width, height, bitrate });
const LADDER = [level(1280, 720, 3), level(854, 480, 2), level(640, 360, 1)];

describe('hls levels', () => {
  it('names a level by its short side, so portrait renditions read like landscape ones', () => {
    expect(qualityOf(level(1280, 720))).toBe(720);
    expect(qualityOf(level(720, 1280))).toBe(720);
    expect(qualityOf(level(0, 480))).toBe(480);
    expect(qualityOf(level(0, 0))).toBe(0);
  });

  it('lists each known quality once, highest first', () => {
    expect(qualitiesFromLevels([...LADDER, level(854, 480, 5), level(0, 0)])).toEqual([
      720, 480, 360,
    ]);
  });

  it('finds the level of a quality, preferring the highest bit rate', () => {
    expect(findLevelIndex([...LADDER, level(854, 480, 5)], 480)).toBe(3);
    expect(findLevelIndex(LADDER, 1080)).toBe(-1);
  });

  it('starts at 480p, else the highest below it, else lets ABR choose', () => {
    expect(pickStartLevel(LADDER)).toBe(1);
    expect(pickStartLevel([level(1280, 720), level(640, 360)])).toBe(1);
    expect(pickStartLevel([level(1280, 720), level(0, 0)])).toBe(-1);
  });
});

describe('prefersNativeHls', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const video = (canPlay: CanPlayTypeResult) => {
    const element = document.createElement('video');
    vi.spyOn(element, 'canPlayType').mockReturnValue(canPlay);
    return element;
  };

  it('uses hls.js where the browser cannot play HLS', () => {
    expect(prefersNativeHls(video(''))).toBe(false);
  });

  it('plays natively on Safari', () => {
    vi.spyOn(navigator, 'vendor', 'get').mockReturnValue('Apple Computer, Inc.');
    vi.stubGlobal('MediaSource', function MediaSource() {});

    expect(prefersNativeHls(video('maybe'))).toBe(true);
  });

  it('keeps hls.js on Chrome even when it reports native HLS, unless there is no MSE', () => {
    vi.spyOn(navigator, 'vendor', 'get').mockReturnValue('Google Inc.');
    vi.stubGlobal('MediaSource', function MediaSource() {});
    expect(prefersNativeHls(video('maybe'))).toBe(false);

    vi.stubGlobal('MediaSource', undefined);
    expect(prefersNativeHls(video('maybe'))).toBe(true);
  });
});
