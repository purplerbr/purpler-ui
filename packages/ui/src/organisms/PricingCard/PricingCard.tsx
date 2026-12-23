import { useId, type ComponentProps, type ReactNode } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import type { HeadingLevel } from '../../atoms/Heading/Heading';
import { List, ListItem } from '../../atoms/List/List';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../molecules/Card/Card';
import { cn } from '../../utils/cn';
import { pricingCardVariants } from './PricingCard.variants';

export type PricingCardProps = ComponentProps<'div'> & {
  name: string;
  /** Already formatted by the app, such as “R$ 79,99” or “Grátis”; the lib never computes prices. */
  price: string;
  /** Shown after the price, such as “/mês”. */
  period?: string;
  description?: string;
  features: readonly string[];
  /** The default button, a link. */
  cta?: { href: string; label: string };
  /** Replaces the `cta` button, such as a router link; without both there is no footer. */
  action?: ReactNode;
  /** Badges that do not highlight the card, such as “Plano atual”. */
  badge?: ReactNode;
  /** Badge text, such as “Mais popular”; it also highlights the card. */
  highlight?: string;
  headingLevel?: HeadingLevel;
};

/** One plan: name, price, what it includes and its call to action, all from props. */
export function PricingCard({
  className,
  name,
  price,
  period,
  description,
  features,
  cta,
  action,
  badge,
  highlight,
  headingLevel = 3,
  ...props
}: PricingCardProps) {
  const titleId = useId();
  // Every card has the same CTA text, so the plan name completes it for screen readers.
  const button =
    action ??
    (cta ? (
      <Button
        asChild
        variant={highlight ? 'primary' : 'outline'}
        className="w-full"
        aria-describedby={titleId}
      >
        <a href={cta.href}>{cta.label}</a>
      </Button>
    ) : null);

  return (
    <Card
      data-slot="pricing-card"
      className={cn(pricingCardVariants({ highlighted: Boolean(highlight) }), className)}
      {...props}
    >
      <CardHeader>
        {highlight || badge ? (
          <div className="flex flex-wrap gap-2">
            {highlight ? <Badge>{highlight}</Badge> : null}
            {badge}
          </div>
        ) : null}
        <CardTitle id={titleId} level={headingLevel}>
          {name}
        </CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="grid gap-6">
        <p className="flex flex-wrap items-baseline gap-x-1">
          <span className="font-display text-title-1 font-bold">{price}</span>
          {period ? <span className="text-body text-muted-foreground">{period}</span> : null}
        </p>
        <List marker="check" className="gap-3 text-small">
          {features.map((feature) => (
            <ListItem key={feature}>{feature}</ListItem>
          ))}
        </List>
      </CardContent>
      {button ? <CardFooter className="mt-auto">{button}</CardFooter> : null}
    </Card>
  );
}
