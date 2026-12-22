import { ChevronLeft } from 'lucide-react';
import type { ComponentProps, ReactNode, Ref } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import type { BadgeVariants } from '../../atoms/Badge/Badge.variants';
import { Button } from '../../atoms/Button/Button';
import { Heading } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import { renderAnchor, type RenderLink } from '../../utils/renderLink';
import { pageHeaderVariants } from './PageHeader.variants';

export type PageHeaderProps = Omit<ComponentProps<'div'>, 'children' | 'title'> & {
  back: { label: string; href: string };
  /** Decorative logo or `IconTile` beside the title. */
  media?: ReactNode;
  title: string;
  status?: { label: string; variant?: BadgeVariants['variant'] } | undefined;
  /** The `h1` takes programmatic focus through it. */
  headingRef?: Ref<HTMLHeadingElement>;
  renderLink?: RenderLink;
};

/** Way back, then the page title with its logo and status. */
export function PageHeader({
  className,
  back,
  media,
  title,
  status,
  headingRef,
  renderLink = renderAnchor,
  ...props
}: PageHeaderProps) {
  return (
    <div data-slot="page-header" className={cn(pageHeaderVariants(), className)} {...props}>
      <Button asChild variant="ghost" size="lg" className="self-start">
        {renderLink({
          href: back.href,
          children: (
            <>
              <ChevronLeft aria-hidden="true" />
              {back.label}
            </>
          ),
        })}
      </Button>
      <div className="flex flex-wrap items-center gap-3">
        {media}
        <Heading level={1} size="title-2" ref={headingRef} tabIndex={-1}>
          {title}
        </Heading>
        {status ? <Badge variant={status.variant}>{status.label}</Badge> : null}
      </div>
    </div>
  );
}
