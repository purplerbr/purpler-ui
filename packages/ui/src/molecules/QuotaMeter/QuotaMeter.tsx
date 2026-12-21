import type { ComponentProps, ReactNode } from 'react';
import { Progress } from '../../atoms/Progress/Progress';
import { cn } from '../../utils/cn';
import {
  quotaMeterLinkVariants,
  quotaMeterMessageVariants,
  quotaMeterVariants,
} from './QuotaMeter.variants';

export type QuotaMeterProps = Omit<ComponentProps<'div'>, 'children'> & {
  used: number;
  limit: number;
  /** What was used, such as “Você usou 62 de 100 interações este mês”; also names the bar. */
  label: string;
  /** Share of the limit (0 to 1) where the warning starts. */
  warnAt?: number;
  /** Shown in the warning state, such as “Restam só 15”. */
  warningMessage?: ReactNode;
  /** Shown when the limit is reached; it must not repeat the remaining count. */
  exhaustedMessage: ReactNode;
  upgradeHref?: string;
  upgradeLabel?: string;
};

/** Usage against a limit, as ok, warning or exhausted; the limits come from the app. */
export function QuotaMeter({
  className,
  used,
  limit,
  label,
  warnAt = 0.8,
  warningMessage,
  exhaustedMessage,
  upgradeHref,
  upgradeLabel = 'Ver planos',
  ...props
}: QuotaMeterProps) {
  const exhausted = limit <= 0 || used >= limit;
  const warning = !exhausted && used / limit >= warnAt;
  const message = exhausted ? exhaustedMessage : warningMessage;

  return (
    <div data-slot="quota-meter" className={cn(quotaMeterVariants(), className)} {...props}>
      <p className="text-foreground">{label}</p>
      <Progress
        value={used}
        max={Math.max(limit, 1)}
        label={label}
        tone={exhausted || warning ? 'warning' : 'default'}
      />
      {exhausted || warning ? (
        <p role="status" className={quotaMeterMessageVariants()}>
          {message}
          {upgradeHref ? (
            <>
              {' '}
              <a href={upgradeHref} className={quotaMeterLinkVariants()}>
                {upgradeLabel}
              </a>
            </>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
