import { useId } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { RadioGroup, RadioGroupItem } from '../../atoms/RadioGroup/RadioGroup';
import { Text } from '../../atoms/Text/Text';
import { formatMoney } from '../../utils/money';

export interface ItemSheetOption {
  id: string;
  name: string;
  /** Added to the item; zero shows no price. */
  priceCents: number;
  soldOut?: boolean | undefined;
}

export interface ItemSheetOptionGroup {
  id: string;
  name: string;
  /** Above zero the group shows “Obrigatório”; the app validates it. */
  min: number;
  max: number;
  options: readonly ItemSheetOption[];
}

function groupRule({ min, max }: ItemSheetOptionGroup) {
  if (min === 0) return `Escolha até ${String(max)}`;
  return min === max ? `Escolha ${String(min)}` : `Escolha de ${String(min)} a ${String(max)}`;
}

function optionLabel({ name, priceCents, soldOut }: ItemSheetOption) {
  const price = priceCents > 0 ? ` (+ ${formatMoney(priceCents)})` : '';
  return `${name}${price}${soldOut ? ' (esgotado)' : ''}`;
}

export function ItemSheetGroup({
  group,
  selected,
  error,
  onChange,
}: {
  group: ItemSheetOptionGroup;
  selected: readonly string[];
  error: string | undefined;
  onChange: (selected: string[]) => void;
}) {
  const id = useId();
  const { min, max } = group;
  const describedBy = [`${id}-rule`, `${id}-badge`, error && `${id}-error`]
    .filter(Boolean)
    .join(' ');
  const full = max > 1 && selected.length >= max;

  return (
    <div
      role="group"
      aria-labelledby={`${id}-name`}
      aria-describedby={describedBy}
      data-slot="item-sheet-group"
      data-invalid={error ? true : undefined}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <Text as="p" id={`${id}-name`} className="font-bold">
            {group.name}
          </Text>
          <Text id={`${id}-rule`} size="small" tone="muted">
            {groupRule(group)}
          </Text>
        </div>
        <Badge id={`${id}-badge`} variant={min > 0 ? 'primary' : 'secondary'}>
          {min > 0 ? 'Obrigatório' : 'Opcional'}
        </Badge>
      </div>
      {min === 1 && max === 1 ? (
        <RadioGroup
          aria-labelledby={`${id}-name`}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-required
          value={selected[0] ?? ''}
          onValueChange={(value) => {
            onChange([value]);
          }}
        >
          {group.options.map((option) => (
            <RadioGroupItem
              key={option.id}
              value={option.id}
              label={optionLabel(option)}
              disabled={option.soldOut}
            />
          ))}
        </RadioGroup>
      ) : (
        group.options.map((option) => {
          const checked = selected.includes(option.id);
          return (
            <Checkbox
              key={option.id}
              label={optionLabel(option)}
              checked={checked}
              disabled={option.soldOut === true || (full && !checked)}
              aria-invalid={error ? true : undefined}
              onCheckedChange={(next) => {
                if (next !== true) onChange(selected.filter((item) => item !== option.id));
                // With room for one, another choice replaces it instead of being blocked.
                else onChange(max === 1 ? [option.id] : [...selected, option.id]);
              }}
            />
          );
        })
      )}
      {error ? (
        <Text id={`${id}-error`} role="alert" size="small" tone="destructive">
          {error}
        </Text>
      ) : null}
    </div>
  );
}
