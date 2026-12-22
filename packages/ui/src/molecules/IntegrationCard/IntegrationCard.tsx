import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import type { BadgeVariants } from '../../atoms/Badge/Badge.variants';
import { Button } from '../../atoms/Button/Button';
import type { ButtonVariants } from '../../atoms/Button/Button.variants';
import { cn } from '../../utils/cn';
import { renderAnchor, type RenderLink } from '../../utils/renderLink';
import { Card, CardContent, CardTitle } from '../Card/Card';
import { integrationCardVariants } from './IntegrationCard.variants';

export type IntegrationCardProps = Omit<ComponentProps<'div'>, 'children' | 'title'> & {
  /** Decorative logo or `IconTile`. */
  media: ReactNode;
  title: string;
  status: { label: string; variant?: BadgeVariants['variant'] };
  /** Details between the status and the action, such as accepted methods. */
  meta?: ReactNode;
  /** The link is named “label title”, such as “Conectar Pagar.me”. */
  action: { label: string; href: string; variant?: ButtonVariants['variant'] };
  renderLink?: RenderLink;
};

/** One service the store can connect: identity, status and a single action. */
export function IntegrationCard({
  className,
  media,
  title,
  status,
  meta,
  action,
  renderLink = renderAnchor,
  ...props
}: IntegrationCardProps) {
  return (
    <Card className={cn(integrationCardVariants(), className)} {...props}>
      <CardContent className="flex h-full flex-col gap-4">
        <div className="flex items-center gap-3">
          {media}
          <CardTitle level={3} size="title-3">
            {title}
          </CardTitle>
        </div>
        <div>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
        {meta}
        <Button asChild variant={action.variant} className="mt-auto w-full">
          {renderLink({
            href: action.href,
            'aria-label': `${action.label} ${title}`,
            children: action.label,
          })}
        </Button>
      </CardContent>
    </Card>
  );
}
