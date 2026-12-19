import { useId, type ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { Heading, type HeadingLevel } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import { formatMoney } from '../../utils/money';
import {
  renderStorefrontAnchor,
  type StorefrontRenderLink,
} from '../StorefrontHeader/StorefrontHeader';
import { planCardImageVariants, planCardVariants } from './PlanCard.variants';
import { safeImageSrc, safeSrcSet } from '../../utils/url';

export type PlanCardCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual';

export interface PlanCardPlan {
  name: string;
  /** Lowest price among the plan cycles, in integer cents. */
  minPriceCents: number;
  /** Cycle of that lowest price. */
  cycle: PlanCardCycle;
  imageSrc: string;
  /** Widths of the pipeline, such as `…/320.webp 320w, …/640.webp 640w`. */
  imageSrcSet?: string;
  /** Plan detail page; the “Assinar” link goes there. */
  href: string;
}

const CYCLE_LABELS: Record<PlanCardCycle, string> = {
  monthly: 'Mensal',
  quarterly: 'Trimestral',
  semiannual: 'Semestral',
  annual: 'Anual',
};

export type PlanCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  plan: PlanCardPlan;
  renderLink?: StorefrontRenderLink | undefined;
  headingLevel?: HeadingLevel;
  /** `sizes` of the image, matching the column width where the card sits. */
  imageSizes?: string;
  subscribeLabel?: string;
  /** Read before the price. */
  fromLabel?: string;
  cycleLabels?: Record<PlanCardCycle, string>;
};

/** A club plan: cover, name, lowest price with its cycle and the “Assinar” link, all from props. */
export function PlanCard({
  className,
  plan,
  renderLink = renderStorefrontAnchor,
  headingLevel = 3,
  imageSizes = '(min-width: 48rem) 33vw, 100vw',
  subscribeLabel = 'Assinar',
  fromLabel = 'A partir de',
  cycleLabels = CYCLE_LABELS,
  ...props
}: PlanCardProps) {
  const nameId = useId();

  return (
    <article
      data-slot="plan-card"
      aria-labelledby={nameId}
      className={cn(planCardVariants(), className)}
      {...props}
    >
      {/* The name already says what the cover shows. */}
      <img
        src={safeImageSrc(plan.imageSrc)}
        srcSet={safeSrcSet(plan.imageSrcSet)}
        sizes={imageSizes}
        alt=""
        loading="lazy"
        className={planCardImageVariants()}
      />
      <div className="flex grow flex-col gap-2">
        <Heading
          id={nameId}
          level={headingLevel}
          className="font-sans text-body font-semibold text-pretty"
        >
          {plan.name}
        </Heading>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-small text-muted-foreground">{fromLabel}</span>
          <span className="text-body-lg font-bold text-primary">
            {formatMoney(plan.minPriceCents)}
          </span>
          <Badge variant="secondary">{cycleLabels[plan.cycle]}</Badge>
        </p>
        <Button asChild className="mt-auto w-full">
          {renderLink({
            href: plan.href,
            className: '',
            'aria-label': `${subscribeLabel} ${plan.name}`,
            children: subscribeLabel,
          })}
        </Button>
      </div>
    </article>
  );
}
