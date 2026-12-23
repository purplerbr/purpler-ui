import { Check, Minus, Plus } from 'lucide-react';
import { createContext, use, type ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { listIconVariants, listVariants, type ListVariants } from './List.variants';

const ICONS = { check: Check, plus: Plus, minus: Minus } as const;
type IconMarker = keyof typeof ICONS;

const MarkerContext = createContext<IconMarker | null>(null);

const isIconMarker = (marker: ListVariants['marker']): marker is IconMarker =>
  marker === 'check' || marker === 'plus' || marker === 'minus';

export type ListProps = ComponentProps<'ul'> & ListVariants;

// Icon markers are decorative: the heading or label of the list says what plus and minus mean.
/** A bulleted, numbered (`ol`), icon-marked or unmarked list of `ListItem`s, aligned to the start even inside centered blocks. */
export function List({ className, marker, ...props }: ListProps) {
  // Typed as `ul` so the public ref stays one type; `ol` takes the same props.
  const Tag = (marker === 'decimal' ? 'ol' : 'ul') as 'ul';
  return (
    <MarkerContext value={isIconMarker(marker) ? marker : null}>
      {/* Safari + VoiceOver drop list semantics under `list-style: none`; the explicit role keeps them. */}
      <Tag
        role="list"
        data-slot="list"
        className={cn(listVariants({ marker }), className)}
        {...props}
      />
    </MarkerContext>
  );
}

export function ListItem({ className, children, ...props }: ComponentProps<'li'>) {
  const marker = use(MarkerContext);
  const Icon = marker ? ICONS[marker] : null;
  return (
    <li
      data-slot="list-item"
      className={cn(Icon && 'flex items-start gap-2', className)}
      {...props}
    >
      {Icon ? (
        <>
          <Icon aria-hidden="true" className={listIconVariants({ marker })} />
          <span className="min-w-0">{children}</span>
        </>
      ) : (
        children
      )}
    </li>
  );
}
