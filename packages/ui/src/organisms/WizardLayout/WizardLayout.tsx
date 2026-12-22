import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Stepper, type StepperStep } from '../../molecules/Stepper/Stepper';
import {
  WizardActionBar,
  type WizardActionBarAction,
} from '../../molecules/WizardActionBar/WizardActionBar';
import { cn } from '../../utils/cn';
import {
  wizardLayoutBodyVariants,
  wizardLayoutContentVariants,
  wizardLayoutMenuVariants,
  wizardLayoutVariants,
} from './WizardLayout.variants';

export type WizardLayoutStep<T extends string = string> = StepperStep & { id: T };

export type WizardLayoutProps<T extends string = string> = ComponentProps<'div'> & {
  /** Labels already resolved for the mode (create or edit). */
  steps: readonly WizardLayoutStep<T>[];
  current: T;
  onStepChange: (step: T) => void;
  /** Swaps the stepper for a menu with every step open. */
  editing?: boolean;
  /** Without `label`: “Salvar alterações” on edit, “Concluir” on the last step, else “Continuar”. */
  primary: { label?: string | undefined; onClick: () => void; loading?: boolean };
  secondary?: WizardActionBarAction | undefined;
  /** Names the edit menu, such as “Passos do produto”. */
  menuLabel: string;
  /** Names the stepper, such as “Etapas do cadastro”. */
  stepperLabel: string;
  /** Spacing of the app on the bar, such as clearing a floating button. */
  actionBarClassName?: string;
};

function defaultPrimaryLabel(editing: boolean, last: boolean) {
  if (editing) return 'Salvar alterações';
  return last ? 'Concluir' : 'Continuar';
}

/** A wizard step between its navigation (stepper on create, menu on edit) and the action bar. */
export function WizardLayout<T extends string = string>({
  className,
  steps,
  current,
  onStepChange,
  editing = false,
  primary,
  secondary,
  menuLabel,
  stepperLabel,
  actionBarClassName,
  children,
  ...props
}: WizardLayoutProps<T>) {
  const index = steps.findIndex((step) => step.id === current);
  const previous = editing ? undefined : steps[index - 1];
  const select = (id: string) => {
    const found = steps.find((step) => step.id === id);
    if (found) onStepChange(found.id);
  };
  const stepper = { steps, current, onSelect: select, label: stepperLabel };

  return (
    <div data-slot="wizard-layout" className={cn(wizardLayoutVariants(), className)} {...props}>
      {editing ? null : (
        <>
          <Stepper {...stepper} className="hidden md:block" />
          <Stepper {...stepper} variant="compact" className="md:hidden" />
        </>
      )}
      <div className={wizardLayoutBodyVariants({ editing })}>
        {editing ? (
          <nav aria-label={menuLabel} className={wizardLayoutMenuVariants()}>
            {steps.map(({ id, label }) => (
              <Button
                key={id}
                type="button"
                variant={id === current ? 'secondary' : 'ghost'}
                size="lg"
                className="max-w-full justify-start text-left"
                aria-current={id === current ? 'step' : undefined}
                onClick={() => {
                  onStepChange(id);
                }}
              >
                {id === current ? null : <Check aria-hidden="true" />}
                {label}
              </Button>
            ))}
          </nav>
        ) : null}
        <div className={wizardLayoutContentVariants({ editing })}>{children}</div>
      </div>
      <WizardActionBar
        position="static"
        stackOnMobile={Boolean(secondary)}
        className={actionBarClassName}
        {...(previous
          ? {
              onBack: () => {
                onStepChange(previous.id);
              },
            }
          : {})}
        primary={{
          label: primary.label ?? defaultPrimaryLabel(editing, index === steps.length - 1),
          onClick: primary.onClick,
          loading: primary.loading ?? false,
        }}
        {...(secondary ? { secondary } : {})}
      />
    </div>
  );
}
