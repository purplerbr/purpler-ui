import { Plus, Trash2 } from 'lucide-react';
import { useId, useRef, type ComponentProps } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { Input } from '../../atoms/Input/Input';
import { Text } from '../../atoms/Text/Text';
import {
  dayShifts,
  endsNextDay,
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

const MAX_SHIFTS = 3;

type DayShiftsProps = {
  day: Weekday;
  hours: DayHours;
  onChange: (hours: DayHours) => void;
  errorId: string | undefined;
  disabled: boolean;
};

function DayShifts({ day, hours, onChange, errorId, disabled }: DayShiftsProps) {
  const id = useId();
  const addRef = useRef<HTMLButtonElement>(null);
  const name = WEEKDAY_LABELS[day];
  const shifts = dayShifts(hours);
  const full = shifts.length >= MAX_SHIFTS;
  const save = ([first = { from: '', to: '' }, ...extra]: typeof shifts) => {
    onChange({ open: hours.open, ...first, ...(extra.length > 0 && { extra }) });
  };

  return (
    <div className="flex flex-col gap-2">
      {shifts.map((shift, index) => {
        const suffix = index > 0 ? `, turno ${String(index + 1)}` : '';
        const nextDayId = endsNextDay(shift) ? `${id}-${String(index)}-next-day` : undefined;
        const field = {
          type: 'time',
          className: 'min-w-0',
          disabled,
          'aria-invalid': errorId ? true : undefined,
          'aria-describedby': [nextDayId, errorId].filter(Boolean).join(' ') || undefined,
        } as const;
        const set = (patch: Partial<typeof shift>) => {
          save(shifts.map((item, at) => (at === index ? { ...item, ...patch } : item)));
        };
        return (
          // Shifts have no id and every field is controlled, so the position is a safe key.
          <div key={index} className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Input
                {...field}
                aria-label={`Abre ${name}${suffix}`}
                value={shift.from}
                onChange={(event) => {
                  set({ from: event.target.value });
                }}
              />
              <Text as="span">às</Text>
              <Input
                {...field}
                aria-label={`Fecha ${name}${suffix}`}
                value={shift.to}
                onChange={(event) => {
                  set({ to: event.target.value });
                }}
              />
              {shifts.length > 1 ? (
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={disabled}
                  aria-label={`Remover turno ${String(index + 1)} de ${name}`}
                  onClick={() => {
                    // This button leaves the page, so the focus moves to one that stays.
                    addRef.current?.focus();
                    save(shifts.filter((_, at) => at !== index));
                  }}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              ) : (
                // Keeps the fields aligned with the days that show the remove button.
                <span className="hidden size-10 shrink-0 sm:block" />
              )}
            </div>
            {nextDayId ? (
              <Text id={nextDayId} size="small" tone="muted">
                Termina no dia seguinte
              </Text>
            ) : null}
          </div>
        );
      })}
      {/* Stays mounted at the limit so the keyboard focus is never lost. */}
      <Button
        ref={addRef}
        variant="ghost"
        size="sm"
        className="self-start"
        disabled={disabled}
        aria-disabled={full || undefined}
        aria-label={`Adicionar turno: ${name}`}
        onClick={() => {
          if (!full) save([...shifts, { from: '', to: '' }]);
        }}
      >
        <Plus aria-hidden="true" />
        Adicionar turno
      </Button>
    </div>
  );
}

/** Up to three shifts per day of the week. */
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
  const set = (day: Weekday, hours: DayHours) => {
    onChange({ ...value, [day]: hours });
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
          return (
            <li key={day} className={businessHoursEditorDayVariants()}>
              {/* Matches the field height, to line up with the first shift. */}
              <div className="flex items-center sm:min-h-10">
                <Checkbox
                  label={name}
                  checked={hours.open}
                  disabled={disabled}
                  aria-describedby={errorId}
                  onCheckedChange={(checked) => {
                    set(day, { ...hours, open: checked === true });
                  }}
                />
              </div>
              {hours.open ? (
                <DayShifts
                  day={day}
                  hours={hours}
                  errorId={errorId}
                  disabled={disabled}
                  onChange={(next) => {
                    set(day, next);
                  }}
                />
              ) : (
                <Text as="span" size="small" tone="muted" className="sm:self-center">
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
