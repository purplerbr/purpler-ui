import type { VariantProps } from 'class-variance-authority';
import { Check } from 'lucide-react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { Heading } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import {
  salesChecklistItemVariants,
  salesChecklistVariants,
  salesCtaActionVariants,
  salesCtaBandVariants,
  salesHeroActionVariants,
  salesHeroContentVariants,
  salesHeroVariants,
} from './SalesPage.variants';

export type SalesHeroProps = Omit<ComponentProps<'div'>, 'children' | 'title'> & {
  /** Such as “Curso em vídeo · Pré-venda”. */
  eyebrow?: string | undefined;
  /** The product name, the page `h1`. */
  title: string;
  lead?: string | undefined;
  /** Such as the rating; it sits on a light pill, so any color stays readable. */
  meta?: ReactNode;
  /** The buy button; use `variant="outline"`, which stays readable on the primary color. */
  action: ReactNode;
  /** The photo or gallery, beside the text from `md` up. */
  media?: ReactNode;
};

export function SalesHero({
  className,
  eyebrow,
  title,
  lead,
  meta,
  action,
  media,
  ...props
}: SalesHeroProps) {
  return (
    <div data-slot="sales-hero" className={cn(salesHeroVariants(), className)} {...props}>
      <div className={salesHeroContentVariants()}>
        <div className="flex min-w-0 flex-col items-start gap-4">
          {eyebrow ? <p className="text-small font-bold uppercase">{eyebrow}</p> : null}
          <Heading level={1} className="text-inherit">
            {title}
          </Heading>
          {lead ? <p className="text-body">{lead}</p> : null}
          {meta ? (
            <div className="rounded-full bg-background px-3 py-1 text-foreground">{meta}</div>
          ) : null}
          <div className={salesHeroActionVariants()}>{action}</div>
        </div>
        {media ? (
          <div className="min-w-0 rounded-lg bg-background text-foreground">{media}</div>
        ) : null}
      </div>
    </div>
  );
}

export type SalesChecklistItem = { title: string; text?: string | undefined };

export type SalesChecklistProps = Omit<ComponentProps<'section'>, 'children' | 'title'> & {
  items: readonly SalesChecklistItem[];
  title?: string;
  /** Steps in order, such as “Como funciona”: a numbered list in one column. */
  numbered?: boolean;
};

export function SalesChecklist({
  className,
  items,
  title = 'O que você recebe',
  numbered = false,
  ...props
}: SalesChecklistProps) {
  const titleId = useId();
  if (items.length === 0) return null;
  const Items = numbered ? 'ol' : 'ul';
  return (
    <section
      data-slot="sales-checklist"
      aria-labelledby={titleId}
      className={cn('flex flex-col gap-3 font-sans', className)}
      {...props}
    >
      <Heading level={2} size="title-3" id={titleId}>
        {title}
      </Heading>
      <Items role="list" className={salesChecklistVariants({ numbered })}>
        {items.map((item, index) => (
          <li key={item.title} className={salesChecklistItemVariants()}>
            {numbered ? (
              <span aria-hidden="true" className="shrink-0 font-bold text-primary">
                {index + 1}
              </span>
            ) : (
              <Check aria-hidden="true" className="size-5 shrink-0 text-primary" />
            )}
            <span className="min-w-0">
              <strong className="block">{item.title}</strong>
              {item.text ? (
                <span className="text-small text-muted-foreground">{item.text}</span>
              ) : null}
            </span>
          </li>
        ))}
      </Items>
    </section>
  );
}

export type SalesCtaBandProps = Omit<ComponentProps<'div'>, 'children' | 'title'> &
  VariantProps<typeof salesCtaBandVariants> & {
    title: string;
    price?: string | undefined;
    /** The buy button; on `tone="primary"` use `variant="outline"`. */
    action: ReactNode;
  };

/** Repeats the call to buy between the blocks of a sales page. */
export function SalesCtaBand({
  className,
  title,
  price,
  action,
  tone,
  ...props
}: SalesCtaBandProps) {
  return (
    <div
      data-slot="sales-cta-band"
      className={cn(salesCtaBandVariants({ tone }), className)}
      {...props}
    >
      <Heading level={2} size="title-3" className="text-inherit">
        {title}
      </Heading>
      {price ? <p className="text-title-2 font-bold">{price}</p> : null}
      <div className={salesCtaActionVariants({ tone })}>{action}</div>
    </div>
  );
}
