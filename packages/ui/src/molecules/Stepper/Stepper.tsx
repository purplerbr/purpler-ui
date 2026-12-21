import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Progress } from '../../atoms/Progress/Progress';
import { cn } from '../../utils/cn';
import {
  stepperBarVariants,
  stepperCompactHeaderVariants,
  stepperCompactVariants,
  stepperHintVariants,
  stepperItemVariants,
  stepperMarkerVariants,
  stepperVariants,
} from './Stepper.variants';

export type StepperStep = { id: string; label: string; hint?: string };

export type StepperProps = Omit<ComponentProps<'nav'>, 'children' | 'onSelect'> & {
  steps: readonly StepperStep[];
  /** The `id` of the step in progress. */
  current: string;
  /** Ids of the finished steps; by default, the ones before `current`. */
  completed?: readonly string[];
  /** Makes finished steps buttons that go back to them; the others stay plain. */
  onSelect?: (id: string) => void;
  /** `bar` shows every step; `compact` shows “Passo X de N” and a progress bar. */
  variant?: 'bar' | 'compact';
  /** Names the nav landmark. */
  label?: string;
};

/** Steps of a flow: an ordered list with the current one marked, never by color alone. */
export function Stepper({
  className,
  steps,
  current,
  completed,
  onSelect,
  variant = 'bar',
  label = 'Passos',
  ...props
}: StepperProps) {
  const index = Math.max(
    steps.findIndex((step) => step.id === current),
    0
  );
  const isDone = (id: string, position: number) =>
    completed ? completed.includes(id) : position < index;

  if (variant === 'compact') {
    const step = steps[index];
    return (
      <nav
        aria-label={label}
        data-slot="stepper"
        className={cn(stepperCompactVariants(), className)}
        {...props}
      >
        <p className={stepperCompactHeaderVariants()}>
          <span>{`Passo ${index + 1} de ${steps.length}`}</span>
          <span className="font-medium text-muted-foreground">{step?.label}</span>
        </p>
        <Progress
          value={index + 1}
          max={steps.length}
          label={`Passo ${index + 1} de ${steps.length}`}
        />
      </nav>
    );
  }

  return (
    <nav aria-label={label} data-slot="stepper" className={className} {...props}>
      <ol className={stepperVariants()}>
        {steps.map((step, position) => {
          const done = isDone(step.id, position);
          const state = step.id === current ? 'current' : done ? 'completed' : 'upcoming';
          const content = (
            <>
              <span aria-hidden="true" className={stepperMarkerVariants({ state })}>
                {done && state !== 'current' ? <Check className="size-4" /> : position + 1}
              </span>
              {step.label}
              {step.hint ? <span className={stepperHintVariants()}>{step.hint}</span> : null}
              {done ? <span className="sr-only"> (concluído)</span> : null}
            </>
          );
          return (
            <li
              key={step.id}
              aria-current={state === 'current' ? 'step' : undefined}
              className={stepperItemVariants({ state })}
            >
              <div
                aria-hidden="true"
                className={stepperBarVariants({ filled: state !== 'upcoming' })}
              />
              {done && onSelect ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelect(step.id);
                  }}
                  className="w-full cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {content}
                </button>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
