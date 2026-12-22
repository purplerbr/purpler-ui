import { useId, type ComponentProps } from 'react';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { Input } from '../../atoms/Input/Input';
import { Text } from '../../atoms/Text/Text';
import {
  WEEKDAY_LABELS,
  WEEKDAYS,
  type BusinessHours,
  type DayHours,
  type Weekday,
} from '../../utils/businessHours';
import { cn } from '../../utils/cn';
import {
  businessHoursEditorDayVariants,
  businessHoursEditorErrorVariants,
  businessHoursEditorVariants,
} from './BusinessHoursEditor.variants';

export type BusinessHoursEditorProps = Omit<ComponentProps<'div'>, 'children' | 'onChange'> & {
  value: BusinessHours;
  onChange: (value: BusinessHours) => void;
  /** Message per day, decided by the app; it is announced and marks the day's fields invalid. */
  errors?: Partial<Record<Weekday, string>> | undefined;
  /** Names the group for screen readers. */
  label?: string;
  disabled?: boolean;
};

/** One open range per day of the week. */
export function BusinessHoursEditor({
  className,
  value,
  onChange,
  errors,
  label = 'Horário de funcionamento',
  disabled = false,
  ...props
}: BusinessHoursEditorProps) {
  const id = useId();
  const set = (day: Weekday, patch: Partial<DayHours>) => {
    onChange({ ...value, [day]: { ...value[day], ...patch } });
  };

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="business-hours-editor"
      className={className}
      {...props}
    >
      <ul className={cn(businessHoursEditorVariants())}>
        {WEEKDAYS.map((day) => {
          const hours = value[day];
          const name = WEEKDAY_LABELS[day];
          const error = errors?.[day];
          const errorId = error ? `${id}-${day}-error` : undefined;
          const field = {
            type: 'time',
            disabled,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': errorId,
          } as const;
          return (
            <li key={day} className={businessHoursEditorDayVariants()}>
              <Checkbox
                label={name}
                checked={hours.open}
                disabled={disabled}
                aria-describedby={errorId}
                onCheckedChange={(checked) => {
                  set(day, { open: checked === true });
                }}
              />
              {hours.open ? (
                <div className="flex items-center gap-2">
                  <Input
                    {...field}
                    aria-label={`Abre ${name}`}
                    value={hours.from}
                    onChange={(event) => {
                      set(day, { from: event.target.value });
                    }}
                  />
                  <Text as="span">às</Text>
                  <Input
                    {...field}
                    aria-label={`Fecha ${name}`}
                    value={hours.to}
                    onChange={(event) => {
                      set(day, { to: event.target.value });
                    }}
                  />
                </div>
              ) : (
                <Text as="span" size="small" tone="muted">
                  Fechado
                </Text>
              )}
              {error ? (
                <Text
                  id={errorId}
                  role="alert"
                  size="small"
                  className={businessHoursEditorErrorVariants()}
                >
                  {error}
                </Text>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
