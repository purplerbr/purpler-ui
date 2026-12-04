import { Minus, Plus } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Text } from '../../atoms/Text/Text';
import { cn } from '../../utils/cn';
import { quantityStepperValueVariants, quantityStepperVariants } from './QuantityStepper.variants';

export type QuantityStepperProps = Omit<ComponentProps<'div'>, 'children' | 'onChange'> & {
  value: number;
  onValueChange: (value: number) => void;
  /** Names the group and both buttons, such as “Aumentar a quantidade de Matriz Ursinho”. */
  itemName: string;
  min?: number;
  max?: number;
  /** Turns off both buttons, such as before hydration, while the cart does not exist yet. */
  disabled?: boolean;
};

/** − / quantity / + for one item; the quantity is read aloud when it changes. */
export function QuantityStepper({
  className,
  value,
  onValueChange,
  itemName,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
  disabled = false,
  ...props
}: QuantityStepperProps) {
  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div
      role="group"
      aria-label={`Quantidade de ${itemName}`}
      data-slot="quantity-stepper"
      className={cn(quantityStepperVariants(), className)}
      {...props}
    >
      {/* aria-disabled at a limit, not disabled: the button keeps the focus that pressed it. */}
      <Button
        variant="outline"
        size="icon"
        aria-label={`Diminuir a quantidade de ${itemName}`}
        aria-disabled={atMin || undefined}
        disabled={disabled}
        onClick={() => {
          if (!atMin) onValueChange(value - 1);
        }}
      >
        <Minus aria-hidden="true" />
      </Button>
      <Text as="span" aria-live="polite" className={quantityStepperValueVariants()}>
        {value}
        <span className="sr-only">{value === 1 ? ' unidade' : ' unidades'}</span>
      </Text>
      <Button
        variant="outline"
        size="icon"
        aria-label={`Aumentar a quantidade de ${itemName}`}
        aria-disabled={atMax || undefined}
        disabled={disabled}
        onClick={() => {
          if (!atMax) onValueChange(value + 1);
        }}
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}
