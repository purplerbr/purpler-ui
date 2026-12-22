import { Clock, MapPin } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Text } from '../../atoms/Text/Text';
import { BusinessHoursList } from '../../molecules/BusinessHoursList/BusinessHoursList';
import type { BusinessHours } from '../../utils/businessHours';
import { cn } from '../../utils/cn';
import { pickupDetailsMapVariants, pickupDetailsVariants } from './PickupDetails.variants';

export type PickupDetailsProps = ComponentProps<'div'> & {
  /** Already formatted in one line. */
  address?: string;
  /** Already formatted, such as “01310-100”. */
  zipCode?: string;
  hours?: BusinessHours;
  /** Plain text to search on the map; without it there is no map. */
  mapQuery?: string;
};

/** Where and when to collect an order: address, weekly hours, the app's notes and the map. */
export function PickupDetails({
  className,
  address,
  zipCode,
  hours,
  mapQuery,
  children,
  ...props
}: PickupDetailsProps) {
  return (
    <div data-slot="pickup-details" className={cn(pickupDetailsVariants(), className)} {...props}>
      <div className="flex flex-col gap-4">
        {address ? (
          <div className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div className="flex flex-col">
              <Text as="span">{address}</Text>
              {zipCode ? (
                <Text as="span" size="small">
                  CEP {zipCode}
                </Text>
              ) : null}
            </div>
          </div>
        ) : null}
        {hours ? (
          <div className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <BusinessHoursList hours={hours} />
          </div>
        ) : null}
        {children}
      </div>
      {mapQuery ? (
        <iframe
          title="Mapa com a localização da loja"
          src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className={pickupDetailsMapVariants()}
        />
      ) : null}
    </div>
  );
}
