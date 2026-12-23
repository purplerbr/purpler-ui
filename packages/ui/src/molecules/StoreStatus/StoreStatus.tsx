import type { ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Text } from '../../atoms/Text/Text';
import { cn } from '../../utils/cn';
import { Alert, AlertDescription, AlertTitle } from '../Alert/Alert';
import { storeStatusVariants } from './StoreStatus.variants';

export type StoreStatusProps = Omit<ComponentProps<'div'>, 'children'> & {
  open: boolean;
  /** Next to the open badge, such as “Fecha às 22:00”. */
  detail?: string | undefined;
  /** Delivery, pickup and minimum order in one short line, written by the app. */
  info?: string | undefined;
  openLabel?: string;
  /** Such as “Fechado. Abre amanhã às 18:00”. */
  closedTitle?: string;
  closedDescription?: string | undefined;
};

/** Open or closed, without the store name: the header already shows it, so keep the page `h1` `sr-only`. */
export function StoreStatus({
  className,
  open,
  detail,
  info,
  openLabel = 'Aberto agora',
  closedTitle = 'Fechado',
  closedDescription,
  ...props
}: StoreStatusProps) {
  return (
    <div data-slot="store-status" className={cn(storeStatusVariants(), className)} {...props}>
      {open ? (
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="success">{openLabel}</Badge>
          {detail ? (
            <Text as="span" size="small" tone="muted">
              {detail}
            </Text>
          ) : null}
        </div>
      ) : (
        <Alert variant="warning">
          <AlertTitle>{closedTitle}</AlertTitle>
          {closedDescription ? <AlertDescription>{closedDescription}</AlertDescription> : null}
        </Alert>
      )}
      {info ? (
        <Text size="small" tone="muted">
          {info}
        </Text>
      ) : null}
    </div>
  );
}
