import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import before from '../test/fixtures/storeThemePresets.json' with { type: 'json' };
import { CONTRAST_MINIMUM, contrastRatio, isInSrgbGamut, parseOklch, toOklch } from './color';
import { renderStoreThemeCss } from './css';
import { fontStack } from './fonts';
import { SEMANTIC_PAIRS, SEMANTIC_TOKENS } from './semantic';
import {
  STORE_COLOR_TOKENS,
  STORE_FONTS,
  STORE_RADIUS,
  STORE_THEME_PRESETS,
  buildStoreTheme,
  storeColorWarnings,
  type StoreRadius,
  type StoreTheme,
  type StoreThemeInput,
} from './storeTheme';

// Simulates data from storage or the network, which the compiler cannot check.
const fromJson = (json: string): StoreThemeInput => JSON.parse(json) as StoreThemeInput;

const BEFORE = new Map(Object.entries(before));

// Tokens added after the fixture was saved; every other value must stay byte for byte.
const ADDED = new Set(['primary-soft', 'primary-soft-foreground']);
const savedColors = (colors: Record<string, string>) =>
  Object.fromEntries(Object.entries(colors).filter(([token]) => !ADDED.has(token)));
const savedCss = (css: string) => css.replace(/^ {2}--primary-soft(-foreground)?: .*\n/gm, '');

const RADII = Object.keys(STORE_RADIUS).filter((key): key is StoreRadius =>
  Object.hasOwn(STORE_RADIUS, key)
);

function failingPairs(theme: StoreTheme): string[] {
  return (['light', 'dark'] as const).flatMap((scheme) =>
    SEMANTIC_PAIRS.filter(
      ({ background, foreground, level }) =>
        contrastRatio(theme[scheme][background], theme[scheme][foreground]) <
        CONTRAST_MINIMUM[level]
    ).map(({ background, foreground }) => `${scheme}: ${background} × ${foreground}`)
  );
}

function invalidColors(theme: StoreTheme): string[] {
  return (['light', 'dark'] as const).flatMap((scheme) =>
    SEMANTIC_TOKENS.filter((token) => {
      const value = theme[scheme][token];
      if (token === 'accent' && /^#[0-9a-f]{6}$/.test(value)) return false;
      const color = parseOklch(value);
      return color === null || !isInSrgbGamut(color);
    }).map((token) => `${scheme}: ${token}`)
  );
}

const hexColor = fc
  .tuple(
    fc.integer({ min: 0, max: 255 }),
    fc.integer({ min: 0, max: 255 }),
    fc.integer({ min: 0, max: 255 })
  )
  .map((rgb) => `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`);

describe('STORE_THEME_PRESETS', () => {
  it('ships between 6 and 10 presets with unique ids', () => {
    expect(STORE_THEME_PRESETS.length).toBeGreaterThanOrEqual(6);
    expect(STORE_THEME_PRESETS.length).toBeLessThanOrEqual(10);
    expect(new Set(STORE_THEME_PRESETS.map(({ id }) => id)).size).toBe(STORE_THEME_PRESETS.length);
  });

  it.each(STORE_THEME_PRESETS.filter(({ input }) => !input.exact))(
    '$name meets WCAG AA on every pair, light and dark',
    ({ input }) => {
      const theme = buildStoreTheme(input);

      expect(failingPairs(theme)).toEqual([]);
      expect(invalidColors(theme)).toEqual([]);
    }
  );

  it.each(STORE_THEME_PRESETS.filter(({ input }) => !input.exact))(
    '$name keeps its brand color unchanged in the light theme',
    ({ input }) => {
      const theme = buildStoreTheme(input);

      expect(contrastRatio(theme.light.primary, input.primary)).toBeLessThan(1.02);
    }
  );

  it('takes the Coruja colors exactly as the client drew them, in the light scheme only', () => {
    const preset = STORE_THEME_PRESETS.find(({ id }) => id === 'coruja');
    const theme = buildStoreTheme(preset?.input ?? { primary: '#000000' });
    expect(theme.light).toMatchObject({ ...preset?.input.exact });
    expect(theme.dark['primary-soft']).not.toBe('#f5b3ae');
  });

  it('renders the Coruja CSS, and checks contrast again without its exact list', () => {
    const preset = STORE_THEME_PRESETS.find(({ id }) => id === 'coruja');
    const theme = buildStoreTheme(preset?.input ?? { primary: '#000000' });
    expect(renderStoreThemeCss(theme)).toContain('--primary-soft: #f5b3ae;');
    expect(() => renderStoreThemeCss({ ...theme, exact: undefined })).toThrow(/WCAG AA/);
  });

  it('writes the root font size only away from the default, from the allowlist', () => {
    const css = (fontSize?: 'default' | 'large' | 'extraLarge') =>
      renderStoreThemeCss(buildStoreTheme({ primary: '#262626', fontSize }));
    expect(css('default')).toBe(css());
    expect(css()).not.toContain('font-size');
    expect(css('large')).toContain('font-size: 112.5%;');
    expect(css('extraLarge')).toContain('font-size: 125%;');
    expect(() => buildStoreTheme({ primary: '#262626', fontSize: 'huge' as 'large' })).toThrow(
      'Unknown store font size'
    );
    const theme = buildStoreTheme({ primary: '#262626' });
    expect(() => renderStoreThemeCss({ ...theme, fontSize: '1%}body{' })).toThrow(TypeError);
  });

  it('writes each title scale only away from the default, from the allowlist', () => {
    const theme = buildStoreTheme({ primary: '#262626' });
    expect(renderStoreThemeCss(theme)).not.toContain('title-scale');
    const css = renderStoreThemeCss(
      buildStoreTheme({ primary: '#262626', titleSize: 'small', productTitleSize: 'large' })
    );
    expect(css).toContain('--store-title-scale: 0.75;');
    expect(css).toContain('--store-product-title-scale: 1.25;');
    expect(() => buildStoreTheme({ primary: '#262626', titleSize: 'huge' as 'large' })).toThrow(
      'Unknown store title size'
    );
    expect(() => renderStoreThemeCss({ ...theme, titleScale: '1}body{' })).toThrow(TypeError);
  });

  it('uses the exact Algodão accent while preserving the rest of the palette', () => {
    const preset = STORE_THEME_PRESETS.find(({ id }) => id === 'algodao');
    if (preset === undefined) throw new Error('Algodão preset is missing');
    const derived = buildStoreTheme({ ...preset.input, accentSurface: undefined });
    const theme = buildStoreTheme(preset.input);
    for (const scheme of ['light', 'dark'] as const) {
      expect(theme[scheme]).toEqual({
        ...derived[scheme],
        accent: '#ffeaa5',
        'accent-foreground': derived.light['accent-foreground'],
      });
    }
    expect(renderStoreThemeCss(theme).match(/--accent: #ffeaa5;/g)).toHaveLength(2);
  });

  // The fixture was saved before `secondary` and `foreground` existed.
  it('still ships every preset saved in the fixture', () => {
    const ids = STORE_THEME_PRESETS.map(({ id }) => id);

    expect(Object.keys(before).filter((id) => !ids.includes(id))).toEqual([]);
  });

  it.each(STORE_THEME_PRESETS.filter(({ id }) => BEFORE.has(id)))(
    '$id renders byte for byte as before the secondary and foreground fields',
    ({ id, input }) => {
      const saved = BEFORE.get(id);
      const built = buildStoreTheme(input);

      const kept = { ...built, light: savedColors(built.light), dark: savedColors(built.dark) };

      expect(input).toEqual(saved?.input);
      expect(JSON.stringify(kept)).toBe(JSON.stringify(saved?.theme));
      expect(savedCss(renderStoreThemeCss(built))).toBe(saved?.css);
    }
  );
});

describe('buildStoreTheme', () => {
  it('always produces AA pairs for random colors, radii and fonts (property)', () => {
    fc.assert(
      fc.property(
        hexColor,
        fc.option(hexColor, { nil: undefined }),
        fc.option(hexColor, { nil: undefined }),
        fc.option(hexColor, { nil: undefined }),
        fc.option(hexColor, { nil: undefined }),
        fc.constantFrom(...RADII),
        fc.constantFrom(...STORE_FONTS),
        (primary, accent, secondary, foreground, accentSurface, radius, font) => {
          const theme = buildStoreTheme({
            primary,
            accent,
            secondary,
            foreground,
            accentSurface,
            radius,
            font,
          });
          expect(failingPairs(theme)).toEqual([]);
          expect(invalidColors(theme)).toEqual([]);
        }
      ),
      { numRuns: 400, seed: 20261123 }
    );
  });

  it.each(['#ffffff', '#000000', '#808080', '#ffff00', '#00ffff', '#ff00ff', '#ffd400', '#7f7f00'])(
    'handles the extreme brand color %s',
    (primary) => {
      const theme = buildStoreTheme({ primary });
      expect(failingPairs(theme)).toEqual([]);
      expect(invalidColors(theme)).toEqual([]);
    }
  );

  it('darkens a light brand color for the light theme and lightens a dark one for the dark theme', () => {
    const yellow = buildStoreTheme({ primary: '#ffd400' });
    const navy = buildStoreTheme({ primary: '#0a1a4f' });

    expect(contrastRatio(yellow.light.background, yellow.light.primary)).toBeGreaterThanOrEqual(
      4.5
    );
    expect(contrastRatio(navy.dark.background, navy.dark.primary)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(navy.light.primary, '#0a1a4f')).toBeLessThan(1.02);
    expect(contrastRatio(yellow.light.primary, '#ffd400')).toBeGreaterThan(2);
  });

  it('moves a light primary only until it reaches AA on background, card and sidebar (property)', () => {
    fc.assert(
      fc.property(hexColor, (primary) => {
        const { light } = buildStoreTheme({ primary });
        if (contrastRatio(light.primary, primary) < 1.02) return;
        const surfaces = [light.background, light.card, light.sidebar];
        const worst = Math.min(...surfaces.map((surface) => contrastRatio(surface, light.primary)));
        const input = toOklch(primary);
        const output = toOklch(light.primary);

        expect(worst).toBeGreaterThanOrEqual(CONTRAST_MINIMUM.text);
        // Each lightness step moves the ratio by under 0.1, so a minimal fit stays below 4.7:1.
        expect(worst).toBeLessThan(4.7);
        expect(output.l).toBeLessThan(input.l);
        if (output.c > 0.02) expect(Math.abs(output.h - input.h)).toBeLessThanOrEqual(0.06);
      }),
      { numRuns: 400, seed: 20261124 }
    );
  });

  it('uses the defaults: lg radius, Figtree and the primary as accent', () => {
    const theme = buildStoreTheme({ primary: '#0b6aa2' });
    const withAccent = buildStoreTheme({ primary: '#0b6aa2', accent: '#0b6aa2' });

    expect(theme.radius).toBe(STORE_RADIUS.lg.base);
    expect(theme.buttonRadius).toBe(STORE_RADIUS.lg.button);
    expect(theme.fontBody).toBe(fontStack('figtree'));
    expect(theme.fontHeading).toBe(fontStack('figtree'));
    expect(theme).toEqual(withAccent);
  });

  it('takes the secondary surface hue and the text hue from their own fields', () => {
    const theme = buildStoreTheme({
      primary: '#a2586f',
      secondary: '#c5e6f2',
      foreground: '#61321e',
    });
    const text = toOklch(theme.light.foreground);

    expect(toOklch(theme.light.secondary).h).toBeCloseTo(toOklch('#c5e6f2').h, 0);
    expect(theme.light['sidebar-accent']).toBe(theme.light.secondary);
    expect(text.h).toBeCloseTo(toOklch('#61321e').h, 0);
    expect(contrastRatio(theme.light.foreground, '#61321e')).toBeLessThan(1.02);
    expect(theme.light['secondary-foreground']).toBe(theme.light.foreground);
    expect(theme.light['accent-foreground']).toBe(theme.light.foreground);
  });

  it('keeps the secondary and text hues in the dark scheme and lights the text up to AA', () => {
    const input = { primary: '#a2586f', secondary: '#c5e6f2', foreground: '#61321e' };
    const { dark, light } = buildStoreTheme(input);
    const textHue = toOklch('#61321e').h;

    expect(toOklch(dark.secondary).h).toBeCloseTo(toOklch('#c5e6f2').h, 0);
    expect(toOklch(dark.foreground).h).toBeCloseTo(textHue, 0);
    expect(toOklch(dark['secondary-foreground']).h).toBeCloseTo(textHue, 0);
    expect(toOklch(dark.foreground).l).toBeGreaterThan(toOklch('#61321e').l);
    expect(dark['card-foreground']).toBe(dark.foreground);
    expect(light['sidebar-accent-foreground']).toBe(light.foreground);
    expect(dark).not.toEqual(buildStoreTheme({ primary: '#a2586f' }).dark);
  });

  it('derives a light primary surface with the text color as its foreground', () => {
    const { light } = buildStoreTheme({ primary: '#a2586f', foreground: '#61321e' });

    expect(contrastRatio(light['primary-soft'], '#f2a0b7')).toBeLessThan(1.05);
    expect(light['primary-soft-foreground']).toBe(light.foreground);
    expect(contrastRatio(light['primary-soft'], light.primary)).toBeGreaterThan(1.5);
  });

  it('caps the text chroma at 0.08 and darkens a light text color until AA', () => {
    const theme = buildStoreTheme({ primary: '#0b6aa2', foreground: '#ff3b00' });
    const text = toOklch(theme.light.foreground);

    expect(text.c).toBeLessThanOrEqual(0.08 + 0.001);
    expect(text.l).toBeLessThan(toOklch('#ff3b00').l);
    expect(failingPairs(theme)).toEqual([]);
  });

  it('maps the radius preset and the font', () => {
    const theme = buildStoreTheme({ primary: '#b83b6f', radius: 'full', font: 'lora' });

    expect(theme.radius).toBe('1rem');
    expect(theme.buttonRadius).toBe('1.5rem');
    expect(theme.fontBody).toBe("'Lora', ui-serif, Georgia, 'Times New Roman', serif");
  });

  it('rejects input outside the contract instead of emitting it', () => {
    expect(() => buildStoreTheme({ primary: 'red' })).toThrow(TypeError);
    expect(() => buildStoreTheme({ primary: '#0b6aa2', accent: 'url(x)' })).toThrow(TypeError);
    expect(() => buildStoreTheme(fromJson('{"primary":"#0b6aa2","radius":"huge"}'))).toThrow(
      'Unknown store radius: huge'
    );
    expect(() => buildStoreTheme(fromJson('{"primary":"#0b6aa2","font":"Comic Sans"}'))).toThrow(
      'Unknown store font: Comic Sans'
    );
  });
});

describe('store custom colors', () => {
  const PICKED = ['#ffffff', '#000000', '#f2c94c', '#777777', '#ff0000'];

  it('keeps every preset CSS identical without a picked color', () => {
    for (const { input } of STORE_THEME_PRESETS) {
      const css = renderStoreThemeCss(buildStoreTheme(input));
      expect(renderStoreThemeCss(buildStoreTheme({ ...input, colors: {} }))).toBe(css);
      expect(
        renderStoreThemeCss(buildStoreTheme({ ...input, colors: { primary: undefined } }))
      ).toBe(css);
    }
  });

  it('renders any picked color, alone or together, over every preset', () => {
    const keys = Object.keys(STORE_COLOR_TOKENS);
    for (const { input } of STORE_THEME_PRESETS)
      for (const color of PICKED) {
        for (const key of keys)
          expect(() =>
            renderStoreThemeCss(buildStoreTheme({ ...input, colors: { [key]: color } }))
          ).not.toThrow();
        const all = Object.fromEntries(keys.map((key) => [key, color]));
        expect(() => renderStoreThemeCss(buildStoreTheme({ ...input, colors: all }))).not.toThrow();
      }
  });

  it('takes picked colors literally in the light scheme only', () => {
    const colors = {
      primary: '#F2C94C',
      primaryForeground: '#ffffff',
      background: '#101010',
      foreground: '#eeeeee',
      primarySoft: '#123456',
      secondary: '#234567',
      accent: '#345678',
    };
    const { light, dark } = buildStoreTheme({ primary: '#0b6aa2', colors });

    for (const [key, token] of Object.entries(STORE_COLOR_TOKENS))
      expect(light[token]).toBe(colors[key as keyof typeof colors].toLowerCase());
    expect(dark).toEqual(buildStoreTheme({ primary: '#0b6aa2' }).dark);
    expect(contrastRatio(light.background, light.ring)).toBeGreaterThanOrEqual(3);
    expect(light.card).not.toBe(light.background);
  });

  it('computes a readable button text when only the button color is picked', () => {
    for (const color of PICKED) {
      const { light } = buildStoreTheme({ primary: '#0b6aa2', colors: { primary: color } });
      expect(contrastRatio(light.primary, light['primary-foreground'])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('warns about the picked pairs that are hard to read, and only about them', () => {
    const warnings = (colors: StoreThemeInput['colors']) =>
      storeColorWarnings({ primary: '#0b6aa2', colors });

    expect(warnings(undefined)).toEqual([]);
    expect(warnings({ primary: '#f2c94c' })).toEqual(['primary']);
    expect(warnings({ primaryForeground: '#0b6aa2' })).toEqual(['primaryForeground']);
    expect(warnings({ foreground: '#eeeeee' })).toEqual(['foreground']);
    const coruja = STORE_THEME_PRESETS.find(({ id }) => id === 'coruja');
    expect(coruja && storeColorWarnings(coruja.input)).toEqual([]);
  });

  it('rejects a picked color that is not six-digit hex', () => {
    for (const color of ['"red"', '"#fff"', 'null', '"#000000;}"'])
      expect(() =>
        buildStoreTheme(fromJson(`{"primary":"#0b6aa2","colors":{"accent":${color}}}`))
      ).toThrow(TypeError);
  });
});
