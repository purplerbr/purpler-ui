import { Switch as SwitchPrimitive } from 'radix-ui';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { switchFieldVariants, switchThumbVariants, switchVariants } from './Switch.variants';

export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root> & {
  /** Visible label in a bordered row; without it, name the switch with `aria-label`. */
  label?: ReactNode;
  /** Help text under the label, read after it; only shown with a `label`. */
  description?: ReactNode;
};

export function Switch({ className, label, description, id, ...props }: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const descriptionId = `${switchId}-description`;
  const described = label !== undefined && description !== undefined;
  const control = (
    <SwitchPrimitive.Root
      data-slot="switch"
      id={switchId}
      aria-describedby={described ? descriptionId : undefined}
      className={cn(switchVariants(), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className={switchThumbVariants()} />
    </SwitchPrimitive.Root>
  );

  if (label === undefined) return control;

  return (
    <div data-slot="switch-field" className={switchFieldVariants()}>
      <div className="grid gap-1">
        <label htmlFor={switchId} className="cursor-pointer text-body font-semibold">
          {label}
        </label>
        {described ? (
          <p id={descriptionId} className="text-small text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {control}
    </div>
  );
}
