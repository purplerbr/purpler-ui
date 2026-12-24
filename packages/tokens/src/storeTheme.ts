import {
  BLACK,
  CONTRAST_MINIMUM,
  WHITE,
  clampToSrgb,
  contrastRatio,
  formatOklch,
  isInSrgbGamut,
  parseHexColor,
  parseOklch,
  pickForeground,
  relativeLuminance,
  toHex,
  toOklch,
  type Oklch,
} from './color';
import { fontStack, type FontFamilyId } from './fonts';
import { palette, type ScaleStep } from './palette';
import { semantic, type SemanticToken } from './semantic';

export const STORE_RADIUS = {
  none: { base: '0', button: '0' },
  sm: { base: '0.375rem', button: '0.375rem' },
  md: { base: '0.625rem', button: '0.625rem' },
  lg: { base: '0.875rem', button: '0.875rem' },
  full: { base: '1rem', button: '1.5rem' },
} as const;
export type StoreRadius = keyof typeof STORE_RADIUS;

/** Root font size of a store; every rem in the lib scales with it. */
export const STORE_FONT_SIZES = { default: '100%', large: '112.5%', extraLarge: '125%' } as const;
export type StoreFontSize = keyof typeof STORE_FONT_SIZES;

/** Scale of the store name and of the product title, picked apart from the root font size. */
export const STORE_TITLE_SIZES = { small: '0.75', default: '1', large: '1.25' } as const;
export type StoreTitleSize = keyof typeof STORE_TITLE_SIZES;

/** Curated list of the families a merchant can choose (all self-hosted in `fonts.css`). */
export const STORE_FONTS = [
  'figtree',
  'fredoka-one',
  'inter',
  'montserrat',
  'nunito',
  'lora',
  'space-grotesk',
] as const satisfies readonly FontFamilyId[];
export type StoreFont = (typeof STORE_FONTS)[number];

/** Colors a merchant can pick one by one, each with the token it paints. */
export const STORE_COLOR_TOKENS = {
  primary: 'primary',
  primaryForeground: 'primary-foreground',
  background: 'background',
  foreground: 'foreground',
  primarySoft: 'primary-soft',
  secondary: 'secondary',
  accent: 'accent',
} as const satisfies Record<string, SemanticToken>;
export type StoreColorKey = keyof typeof STORE_COLOR_TOKENS;
export type StoreCustomColors = Partial<Record<StoreColorKey, string | undefined>>;

export interface StoreThemeInput {
  primary: string;
  accent?: string | undefined;
  /** Exact six-digit accent surface for both schemes, with a contrasting foreground. */
  accentSurface?: string | undefined;
  /** Hue of the secondary surface (menu, footer); defaults to the primary. */
  secondary?: string | undefined;
  /** Hue and chroma (up to 0.08) of the text; its lightness is fitted to AA. */
  foreground?: string | undefined;
  radius?: StoreRadius | undefined;
  font?: StoreFont | undefined;
  fontSize?: StoreFontSize | undefined;
  titleSize?: StoreTitleSize | undefined;
  productTitleSize?: StoreTitleSize | undefined;
  /** Six-digit colors a preset takes literally in the light scheme, without the AA fit. */
  exact?: Partial<Record<SemanticToken, string>> | undefined;
  /** Six-digit colors picked by the merchant, taken literally in the light scheme over the preset. */
  colors?: StoreCustomColors | undefined;
}

export type StoreColors = Readonly<Record<SemanticToken, string>>;

export interface StoreTheme {
  light: StoreColors;
  dark: StoreColors;
  radius: string;
  buttonRadius: string;
  fontBody: string;
  fontHeading: string;
  /** Root `font-size`; absent at the default size. */
  fontSize?: string | undefined;
  /** Title scales; absent at the default size. */
  titleScale?: string | undefined;
  productTitleScale?: string | undefined;
  /** Light tokens taken literally from a preset or the merchant; the CSS renderer does not check their contrast. */
  exact?: readonly string[] | undefined;
}

type Direction = -1 | 1;
const DARKER: Direction = -1;
const LIGHTER: Direction = 1;
const TEXT = CONTRAST_MINIMUM.text;
const UI = CONTRAST_MINIMUM.ui;
const STEP = 0.005;
const MAX_TEXT_CHROMA = 0.08;

const tone = (h: number, l: number, c: number): Oklch => ({ l, c, h });
function render(color: Oklch): string {
  const mapped = clampToSrgb(color);
  // Rounding to 3 decimals can push a color on the gamut edge just outside sRGB.
  for (let c = Math.floor(mapped.c * 1000) / 1000; c > 0; c -= 0.001) {
    const value = formatOklch({ ...mapped, c });
    const parsed = parseOklch(value);
    if (parsed !== null && isInSrgbGamut(parsed)) return value;
  }
  return formatOklch({ ...mapped, c: 0 });
}

/** Moves lightness in one direction until the color reaches `minimum` against every background. */
function fit(color: Oklch, backgrounds: readonly string[], minimum: number, direction: Direction) {
  for (let l = Math.min(1, Math.max(0, color.l)); l >= 0 && l <= 1; l += direction * STEP) {
    const candidate = render({ ...color, l });
    if (backgrounds.every((background) => contrastRatio(background, candidate) >= minimum)) {
      return candidate;
    }
  }
  return direction === DARKER ? BLACK : WHITE;
}

function neutralScale(hue: number, chroma: number): (step: ScaleStep) => Oklch {
  const neutralChroma = Math.min(chroma * 0.06, 0.01);
  return (step) => tone(hue, toOklch(palette.neutral[step].oklch).l, neutralChroma);
}

function statusTokens(scheme: 'light' | 'dark') {
  const tokens = semantic[scheme];
  return {
    destructive: tokens.destructive.oklch,
    'destructive-foreground': tokens['destructive-foreground'].oklch,
    success: tokens.success.oklch,
    'success-foreground': tokens['success-foreground'].oklch,
    warning: tokens.warning.oklch,
    'warning-foreground': tokens['warning-foreground'].oklch,
    info: tokens.info.oklch,
    'info-foreground': tokens['info-foreground'].oklch,
  };
}

function buildLight(primary: Oklch, accent: Oklch, surface: Oklch, ink?: Oklch): StoreColors {
  const n = neutralScale(primary.h, primary.c);
  const background = render(n(50));
  const card = WHITE;
  const sidebar = render(n(100));
  const surfaces = [background, card];
  const foreground = fit(ink ?? n(950), surfaces, TEXT, DARKER);
  const brand = fit(primary, [...surfaces, sidebar], TEXT, DARKER);
  const brandForeground = pickForeground(brand, [WHITE, foreground]);
  // The brand hue as a light surface, close to the merchant's color before it was darkened for text.
  const soft = render(tone(primary.h, 0.8, Math.min(primary.c, 0.1)));
  const secondary = render(tone(surface.h, 0.94, Math.min(surface.c, 0.04)));
  const accentSurface = render(tone(accent.h, 0.96, Math.min(accent.c, 0.035)));
  const muted = render(n(100));
  const ring = fit(
    tone(primary.h, 0.61, Math.min(primary.c, 0.195)),
    [...surfaces, sidebar],
    UI,
    DARKER
  );

  return {
    background,
    foreground,
    card,
    'card-foreground': foreground,
    popover: card,
    'popover-foreground': foreground,
    primary: brand,
    'primary-foreground': brandForeground,
    'primary-soft': soft,
    'primary-soft-foreground': fit(
      ink ?? tone(primary.h, 0.32, Math.min(primary.c, 0.12)),
      [soft],
      TEXT,
      DARKER
    ),
    secondary,
    'secondary-foreground': fit(
      ink ?? tone(primary.h, 0.385, Math.min(primary.c, 0.15)),
      [secondary],
      TEXT,
      DARKER
    ),
    muted,
    'muted-foreground': fit(n(600), [...surfaces, muted], TEXT, DARKER),
    accent: accentSurface,
    'accent-foreground': fit(
      ink ?? tone(accent.h, 0.39, Math.min(accent.c, 0.1)),
      [accentSurface],
      TEXT,
      DARKER
    ),
    ...statusTokens('light'),
    border: render(n(200)),
    input: fit(n(500), surfaces, UI, DARKER),
    ring,
    'chart-1': brand,
    'chart-2': fit(tone(accent.h, 0.665, Math.min(accent.c, 0.154)), [card], UI, DARKER),
    'chart-3': semantic.light['chart-3'].oklch,
    'chart-4': semantic.light['chart-4'].oklch,
    'chart-5': fit(tone(primary.h, 0.385, Math.min(primary.c, 0.15)), [card], UI, DARKER),
    sidebar,
    'sidebar-foreground': fit(n(900), [sidebar], TEXT, DARKER),
    'sidebar-primary': brand,
    'sidebar-primary-foreground': brandForeground,
    'sidebar-accent': secondary,
    'sidebar-accent-foreground': fit(
      ink ?? tone(primary.h, 0.32, Math.min(primary.c, 0.12)),
      [secondary],
      TEXT,
      DARKER
    ),
    'sidebar-border': render(n(200)),
    'sidebar-ring': ring,
  };
}

function buildDark(primary: Oklch, accent: Oklch, surface: Oklch, ink?: Oklch): StoreColors {
  const n = neutralScale(primary.h, primary.c);
  // On dark surfaces the merchant's text color keeps its hue and chroma but not its lightness.
  const lit = (fallback: Oklch): Oklch =>
    ink === undefined ? fallback : { ...ink, l: fallback.l };
  const background = render(n(950));
  const card = render(n(900));
  const surfaces = [background, card];
  const foreground = fit(lit(n(50)), surfaces, TEXT, LIGHTER);
  const brand = fit(primary, surfaces, TEXT, LIGHTER);
  // Black always passes here: the brand already reaches 4.5:1 against the dark card.
  const brandForeground = pickForeground(brand, [
    render(tone(primary.h, 0.255, Math.min(primary.c, 0.09))),
    BLACK,
  ]);
  const secondary = render(tone(surface.h, 0.32, Math.min(surface.c, 0.12)));
  const soft = render(tone(primary.h, 0.4, Math.min(primary.c, 0.1)));
  const raised = render(n(800));

  return {
    background,
    foreground,
    card,
    'card-foreground': foreground,
    popover: card,
    'popover-foreground': foreground,
    primary: brand,
    'primary-foreground': brandForeground,
    'primary-soft': soft,
    'primary-soft-foreground': fit(
      lit(tone(primary.h, 0.94, Math.min(primary.c, 0.04))),
      [soft],
      TEXT,
      LIGHTER
    ),
    secondary,
    'secondary-foreground': fit(
      lit(tone(primary.h, 0.94, Math.min(primary.c, 0.04))),
      [secondary],
      TEXT,
      LIGHTER
    ),
    muted: raised,
    'muted-foreground': fit(n(400), [...surfaces, raised], TEXT, LIGHTER),
    accent: raised,
    'accent-foreground': fit(lit(n(50)), [raised], TEXT, LIGHTER),
    ...statusTokens('dark'),
    border: raised,
    input: fit(n(500), surfaces, UI, LIGHTER),
    ring: brand,
    'chart-1': brand,
    'chart-2': fit(tone(accent.h, 0.81, Math.min(accent.c, 0.146)), [card], UI, LIGHTER),
    'chart-3': semantic.dark['chart-3'].oklch,
    'chart-4': semantic.dark['chart-4'].oklch,
    'chart-5': fit(tone(primary.h, 0.88, Math.min(primary.c, 0.08)), [card], UI, LIGHTER),
    sidebar: card,
    'sidebar-foreground': fit(n(100), [card], TEXT, LIGHTER),
    'sidebar-primary': brand,
    'sidebar-primary-foreground': brandForeground,
    'sidebar-accent': raised,
    'sidebar-accent-foreground': fit(n(50), [raised], TEXT, LIGHTER),
    'sidebar-border': raised,
    'sidebar-ring': brand,
  };
}

// Below this luminance the page is dark: cards sit just above it instead of turning white.
const DARK_PAGE = 0.18;

function mix(from: string, to: string, amount: number): string {
  const [a, b] = [toHex(from), toHex(to)];
  const channel = (i: number): string => {
    const start = parseInt(a.slice(i, i + 2), 16);
    const value = Math.round(start + (parseInt(b.slice(i, i + 2), 16) - start) * amount);
    return value.toString(16).padStart(2, '0');
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

function parseCustomColors(colors: StoreCustomColors): StoreCustomColors {
  const parsed: StoreCustomColors = {};
  for (const key of Object.keys(STORE_COLOR_TOKENS) as StoreColorKey[]) {
    if (colors[key] === undefined) continue;
    const hex = parseHexColor(colors[key]);
    if (hex === null) throw new TypeError('Store colors must be six-digit hex colors');
    parsed[key] = hex;
  }
  return parsed;
}

type TokenOverrides = Partial<Record<SemanticToken, string>>;

function pageOverrides(base: StoreColors, { background, foreground }: StoreCustomColors) {
  if (background === undefined && foreground === undefined) return {};
  const out: TokenOverrides = {};
  if (background !== undefined) {
    const dark = relativeLuminance(background) < DARK_PAGE;
    const card = dark ? mix(background, WHITE, 0.06) : toHex(WHITE);
    Object.assign(out, { background, card, popover: card });
  }
  if (foreground !== undefined)
    Object.assign(out, {
      foreground,
      'card-foreground': foreground,
      'popover-foreground': foreground,
    });
  const page = out.background ?? base.background;
  const ink = out.foreground ?? base.foreground;
  const soft = [0.3, 0.2, 0.1].map((amount) => mix(ink, page, amount));
  return {
    ...out,
    muted: mix(page, ink, 0.05),
    border: mix(page, ink, 0.14),
    input: mix(page, ink, 0.55),
    'muted-foreground': soft.find((color) => contrastRatio(page, color) >= TEXT) ?? ink,
  };
}

/** Tokens that follow the picked colors; unpicked parts stay exactly as the theme draws them. */
function customOverrides(base: StoreColors, colors: StoreCustomColors): TokenOverrides {
  const { primary, primaryForeground, background } = colors;
  const out: TokenOverrides = pageOverrides(base, colors);
  const ink = out.foreground ?? base.foreground;
  const readableOn = (surface: string) => pickForeground(surface, [ink, WHITE, BLACK]);
  if (primary !== undefined) {
    out.primary = primary;
    out['primary-foreground'] = readableOn(primary);
  }
  if (primaryForeground !== undefined) out['primary-foreground'] = primaryForeground;
  const surfaces = [
    ['primary-soft', colors.primarySoft],
    ['secondary', colors.secondary],
    ['accent', colors.accent],
  ] as const;
  for (const [token, color] of surfaces) {
    if (color === undefined) continue;
    out[token] = color;
    out[`${token}-foreground`] = readableOn(color);
  }
  // The focus ring must stay visible on the picked page and follow the picked brand.
  if (primary !== undefined || background !== undefined) {
    const page = out.background ?? base.background;
    out.ring = fit(
      toOklch(out.primary ?? base.primary),
      [page, out.card ?? base.card],
      UI,
      relativeLuminance(page) < DARK_PAGE ? LIGHTER : DARKER
    );
  }
  return out;
}

function titleScales(title: StoreTitleSize, product: StoreTitleSize) {
  if (![title, product].every((size) => Object.hasOwn(STORE_TITLE_SIZES, size)))
    throw new TypeError('Unknown store title size');
  return {
    ...(title !== 'default' && { titleScale: STORE_TITLE_SIZES[title] }),
    ...(product !== 'default' && { productTitleScale: STORE_TITLE_SIZES[product] }),
  };
}

/**
 * Derives every semantic token of a store from the merchant's choices; all pairs meet WCAG AA, except literal ones.
 * Colors are validated and normalized, so raw input never reaches the CSS.
 */
export function buildStoreTheme({
  primary,
  accent,
  accentSurface,
  secondary,
  foreground,
  radius = 'lg',
  font = 'figtree',
  fontSize = 'default',
  titleSize = 'default',
  productTitleSize = 'default',
  exact = {},
  colors = {},
}: StoreThemeInput): StoreTheme {
  // Input may come from stored JSON, so the unions are checked at runtime too.
  if (!Object.hasOwn(STORE_RADIUS, radius)) throw new TypeError(`Unknown store radius: ${radius}`);
  if (!STORE_FONTS.includes(font)) throw new TypeError(`Unknown store font: ${font}`);
  if (!Object.hasOwn(STORE_FONT_SIZES, fontSize))
    throw new TypeError(`Unknown store font size: ${fontSize}`);
  const exactAccent = accentSurface === undefined ? undefined : parseHexColor(accentSurface);
  if (exactAccent === null)
    throw new TypeError('Store accent surface must be a six-digit hex color');
  if (Object.values(exact).some((color) => parseHexColor(color) === null))
    throw new TypeError('Store exact colors must be six-digit hex colors');
  const titles = titleScales(titleSize, productTitleSize);
  const brand = toOklch(primary);
  const highlight = accent === undefined ? brand : toOklch(accent);
  const surface = secondary === undefined ? brand : toOklch(secondary);
  const text = foreground === undefined ? undefined : toOklch(foreground);
  const ink = text && { ...text, c: Math.min(text.c, MAX_TEXT_CHROMA) };
  const shape = STORE_RADIUS[radius];
  const family = fontStack(font);
  const light = buildLight(brand, highlight, surface, ink);
  const dark = buildDark(brand, highlight, surface, ink);
  const accentOverride =
    exactAccent === undefined
      ? {}
      : {
          accent: exactAccent,
          'accent-foreground': pickForeground(exactAccent, [
            light['accent-foreground'],
            dark['accent-foreground'],
            BLACK,
            WHITE,
          ]),
        };
  const themed = { ...light, ...accentOverride, ...exact };
  const custom = customOverrides(themed, parseCustomColors(colors));
  const literal = Object.keys({ ...exact, ...custom });
  return {
    light: { ...themed, ...custom },
    dark: { ...dark, ...accentOverride },
    radius: shape.base,
    buttonRadius: shape.button,
    fontBody: family,
    fontHeading: family,
    ...(fontSize !== 'default' && { fontSize: STORE_FONT_SIZES[fontSize] }),
    ...titles,
    ...(literal.length > 0 && { exact: literal }),
  };
}

const WARNINGS = [
  ['primaryForeground', 'primary', 'primary', 'primary-foreground'],
  ['primary', 'background', 'background', 'primary'],
  ['foreground', 'background', 'background', 'foreground'],
] as const;

/** Picked colors that are hard to read, keyed by the field to warn on; it never blocks a theme. */
export function storeColorWarnings(input: StoreThemeInput): StoreColorKey[] {
  const { colors = {} } = input;
  const { light } = buildStoreTheme(input);
  return WARNINGS.filter(
    ([key, other, background, foreground]) =>
      (colors[key] !== undefined || colors[other] !== undefined) &&
      contrastRatio(light[background], light[foreground]) < TEXT
  ).map(([key]) => key);
}

export interface StoreThemePreset {
  id: string;
  name: string;
  description: string;
  input: StoreThemeInput;
}

export const STORE_THEME_PRESETS: readonly StoreThemePreset[] = [
  {
    id: 'oceano',
    name: 'Oceano',
    description: 'Serviços e tecnologia',
    input: { primary: '#0b6aa2', accent: '#f2a541', radius: 'md', font: 'inter' },
  },
  {
    id: 'floresta',
    name: 'Floresta',
    description: 'Natural e orgânico',
    input: { primary: '#2e6b3e', accent: '#d39b2a', radius: 'lg', font: 'nunito' },
  },
  {
    id: 'terracota',
    name: 'Terracota',
    description: 'Casa e artesanato',
    input: { primary: '#a94a32', accent: '#2f6b6b', radius: 'sm', font: 'lora' },
  },
  {
    id: 'rose',
    name: 'Rosê',
    description: 'Moda e beleza',
    input: { primary: '#b83b6f', accent: '#f0b27a', radius: 'full', font: 'montserrat' },
  },
  {
    id: 'grafite',
    name: 'Grafite',
    description: 'Minimalista',
    input: { primary: '#262626', accent: '#e4572e', radius: 'none', font: 'space-grotesk' },
  },
  {
    id: 'lavanda',
    name: 'Lavanda',
    description: 'Criativo e autoral',
    input: { primary: '#6a4bb5', accent: '#2fa192', radius: 'md', font: 'figtree' },
  },
  {
    id: 'cafe',
    name: 'Café',
    description: 'Cafeteria e gastronomia',
    input: { primary: '#6b4a33', accent: '#c08552', radius: 'lg', font: 'lora' },
  },
  {
    id: 'mostarda',
    name: 'Mostarda',
    description: 'Papelaria e infantil',
    input: { primary: '#8a5d00', accent: '#1f6f8b', radius: 'full', font: 'nunito' },
  },
  {
    id: 'algodao',
    name: 'Algodão',
    description: 'Infantil e artesanal',
    input: {
      primary: '#a2586f',
      accent: '#fff3b0',
      accentSurface: '#ffeaa5',
      secondary: '#c5e6f2',
      foreground: '#61321e',
      radius: 'full',
      font: 'nunito',
    },
  },
  {
    id: 'coruja',
    name: 'Coruja',
    description: 'Rosa e canela',
    input: {
      primary: '#f5b3ae',
      accent: '#e0a94e',
      accentSurface: '#f6d98c',
      foreground: '#a67c52',
      radius: 'full',
      font: 'nunito',
      // The client's palette as drawn; these pairs are below WCAG AA by their choice.
      exact: {
        background: '#ffffff',
        foreground: '#a67c52',
        'card-foreground': '#a67c52',
        'popover-foreground': '#a67c52',
        'primary-soft': '#f5b3ae',
        'primary-soft-foreground': '#ffffff',
        secondary: '#fbe1e0',
        'secondary-foreground': '#a67c52',
      },
    },
  },
];
