import { TableKit } from '@tiptap/extension-table';
import { TextStyle } from '@tiptap/extension-text-style';
import StarterKit from '@tiptap/starter-kit';
import { FONT_SIZES } from './contract';

const RGB = /^rgb\((\d+), (\d+), (\d+)\)$/;

/** The browser reads any color back as rgb(); one with transparency or a name is dropped. */
function toHexColor(color: string): string | null {
  const channels = RGB.exec(color)?.slice(1);
  if (!channels) return null;
  return `#${channels.map((channel) => Number(channel).toString(16).padStart(2, '0')).join('')}`;
}

const toFontSize = (size: string) => FONT_SIZES.find((item) => item.value === size)?.value ?? null;

// A pasted span keeps only a color and one of our sizes.
const RichTextStyle = TextStyle.extend({
  parseHTML() {
    return [
      {
        tag: 'span',
        consuming: false,
        getAttrs: ({ style }) =>
          toHexColor(style.color) || toFontSize(style.fontSize) ? {} : false,
      },
    ];
  },
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: ({ style }) => toHexColor(style.color),
        renderHTML: ({ color }) => (color ? { style: `color: ${String(color)}` } : {}),
      },
      fontSize: {
        default: null,
        parseHTML: ({ style }) => toFontSize(style.fontSize),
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
      isAllowedUri: (url) => /^https:\/\//i.test(url),
    },
  }),
  RichTextStyle,
  TableKit,
];
