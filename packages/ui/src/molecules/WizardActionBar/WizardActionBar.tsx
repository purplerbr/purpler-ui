import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../../atoms/Button/Button';
import { cn } from '../../utils/cn';
import {
  wizardActionBarGroupVariants,
  wizardActionBarStatusVariants,
  wizardActionBarVariants,
} from './WizardActionBar.variants';

export type WizardActionBarAction = { label: string; onClick: () => void };

export type WizardActionBarProps = Omit<ComponentProps<'div'>, 'children'> &
  VariantProps<typeof wizardActionBarVariants> & {
    onBack?: () => void;
    backLabel?: string;
    /** `describedBy` points to the text that explains the action, such as why it is disabled. */
    primary: WizardActionBarAction & {
      loading?: boolean;
      disabled?: boolean;
      describedBy?: string;
    };
    secondary?: WizardActionBarAction;
    /** A quiet note, such as “Rascunho salvo”; it is announced when it changes. */
    status?: ReactNode;
    /** Names the group for screen readers. */
    label?: string;
  };

/** Back, secondary and primary actions of a wizard step; the labels come from the app. */
export function WizardActionBar({
  className,
  onBack,
  backLabel = 'Voltar',
  primary,
  secondary,
  status,
  label = 'Ações do passo',
  position,
  stackOnMobile,
  ...props
}: WizardActionBarProps) {
  return (
    <div
      role="group"
      aria-label={label}
      data-slot="wizard-action-bar"
      className={cn(wizardActionBarVariants({ position, stackOnMobile }), className)}
      {...props}
    >
      {onBack ? (
        <Button
          size="lg"
          variant="ghost"
          onClick={onBack}
          className="bg-background max-md:flex-none"
        >
          {backLabel}
        </Button>
      ) : null}
      {status ? (
        <p role="status" className={wizardActionBarStatusVariants({ stackOnMobile })}>
          {status}
        </p>
      ) : null}
      <div className={cn('ml-auto', wizardActionBarGroupVariants({ stackOnMobile }))}>
        {secondary ? (
          <Button size="lg" variant="outline" onClick={secondary.onClick}>
            {secondary.label}
          </Button>
        ) : null}
        <Button
          size="lg"
          loading={primary.loading ?? false}
          disabled={primary.disabled}
          aria-describedby={primary.describedBy}
          onClick={primary.onClick}
        >
          {primary.label}
        </Button>
      </div>
    </div>
  );
}
