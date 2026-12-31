import { TableKit } from '@tiptap/extension-table';
import { TextStyle } from '@tiptap/extension-text-style';
import StarterKit from '@tiptap/starter-kit';
import { FONT_SIZES } from './contract';

const RGB = /^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/;

const COLOR_RULE = /(?:^|;)\s*color\s*:([^;]+)/i;
const SIZE_RULE = /(?:^|;)\s*font-size\s*:([^;]+)/i;

// Read from the attribute text: a strict CSP empties `element.style` of parsed HTML.
const styleOf = (element: HTMLElement, rule: RegExp) =>
  rule
    .exec(element.getAttribute('style') ?? '')?.[1]
    ?.trim()
    .toLowerCase() ?? '';

/** One with transparency, a name or a variable is dropped. */
function toHexColor(element: HTMLElement): string | null {
  const color = styleOf(element, COLOR_RULE);
  if (/^#[\da-f]{6}$/.test(color)) return color;
  const channels = RGB.exec(color)?.slice(1);
  if (!channels) return null;
  return `#${channels.map((channel) => Number(channel).toString(16).padStart(2, '0')).join('')}`;
}

const toFontSize = (element: HTMLElement) =>
  FONT_SIZES.find((item) => item.value === styleOf(element, SIZE_RULE))?.value ?? null;

// A pasted span keeps only a color and one of our sizes.
const RichTextStyle = TextStyle.extend({
  parseHTML() {
    return [
      {
        tag: 'span',
        consuming: false,
        getAttrs: (element) => (toHexColor(element) || toFontSize(element) ? {} : false),
      },
    ];
  },
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: toHexColor,
        renderHTML: ({ color }) => (color ? { style: `color: ${String(color)}` } : {}),
      },
      fontSize: {
        default: null,
        parseHTML: toFontSize,
        renderHTML: ({ fontSize }) => (fontSize ? { style: `font-size: ${String(fontSize)}` } : {}),
      },
    };
  },
});

/** With no node for images or embeds, a pasted one is dropped. */
export const EXTENSIONS = [
  StarterKit.configure({
    blockquote: false,
    code: false,
    codeBlock: false,
    heading: false,
    horizontalRule: false,
    link: {
      autolink: false,
      openOnClick: false,
      linkOnPaste: false,
      isAllowedUri: (url) => /^https:\/\//i.test(url),
    },
  }),
  RichTextStyle,
  TableKit,
];
