export const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

export type Weekday = (typeof WEEKDAYS)[number];

type Shift = { from: string; to: string };

/** `from` and `to` are "HH:mm"; `extra` holds up to 2 more shifts of the same day. */
export type DayHours = Shift & { open: boolean; extra?: Shift[] };

export const dayShifts = ({ from, to, extra = [] }: DayHours): Shift[] => [{ from, to }, ...extra];

/** A shift closing earlier than it opens ends the next day. */
export const endsNextDay = ({ from, to }: Shift): boolean => to !== '' && to < from;

export type BusinessHours = Record<Weekday, DayHours>;

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  mon: 'Segunda-feira',
  tue: 'Terça-feira',
  wed: 'Quarta-feira',
  thu: 'Quinta-feira',
  fri: 'Sexta-feira',
  sat: 'Sábado',
  sun: 'Domingo',
};
