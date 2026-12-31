import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { richTextContentTableVariants, richTextContentVariants } from './RichTextContent.variants';

export type RichTextContentProps = Omit<
  ComponentProps<'div'>,
  'children' | 'dangerouslySetInnerHTML'
> & {
  /** Trusted HTML: it is not sanitized here, so pass only what the server has sanitized. */
  html: string;
};

// The table stays a table inside a scrolling region. A string replace renders the same on the server;
// regions are numbered because landmarks need distinct names.
function wrapTables(html: string): string {
  let count = 0;
  return html
    .replace(/<table\b[^>]*>/g, (table) => {
      count += 1;
      const label = count === 1 ? 'Tabela' : `Tabela ${String(count)}`;
      return `<div class="${richTextContentTableVariants()}" role="region" aria-label="${label}" tabindex="0">${table}`;
    })
    .replaceAll('</table>', '</table></div>');
}

/** Shows the HTML of `RichTextEditor`, without loading the editor. */
export function RichTextContent({ html, className, ...props }: RichTextContentProps) {
  return (
    <div
      data-slot="rich-text-content"
      className={cn(richTextContentVariants(), className)}
      {...props}
      dangerouslySetInnerHTML={{ __html: wrapTables(html) }}
    />
  );
}
