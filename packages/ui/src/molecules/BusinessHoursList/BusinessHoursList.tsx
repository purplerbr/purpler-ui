import type { ComponentProps } from 'react';
import { WEEKDAY_LABELS, WEEKDAYS, type BusinessHours } from '../../utils/businessHours';
import { cn } from '../../utils/cn';
import { businessHoursListVariants } from './BusinessHoursList.variants';

export type BusinessHoursListProps = Omit<ComponentProps<'dl'>, 'children'> & {
  hours: BusinessHours;
  label?: string;
};

/** The week's opening hours, read only. */
export function BusinessHoursList({
  className,
  hours,
  label = 'Horário de funcionamento',
  ...props
}: BusinessHoursListProps) {
  return (
    <dl
      aria-label={label}
      data-slot="business-hours-list"
      className={cn(businessHoursListVariants(), className)}
      {...props}
    >
      {WEEKDAYS.map((day) => (
        <div key={day} className="contents">
          <dt>{WEEKDAY_LABELS[day]}</dt>
          <dd className="text-muted-foreground">
            {hours[day].open ? `${hours[day].from} às ${hours[day].to}` : 'Fechado'}
          </dd>
        </div>
      ))}
    </dl>
  );
}
