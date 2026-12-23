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
  /** `bar` shows every step; `compact`, “Passo X de N”; `responsive`, compact below `md`. */
  variant?: 'bar' | 'compact' | 'responsive';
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

  const progress = `Passo ${index + 1} de ${steps.length}`;
  const compact = (
    <>
      <p className={stepperCompactHeaderVariants()}>
        <span>{progress}</span>
        <span className="font-medium text-muted-foreground">{steps[index]?.label}</span>
      </p>
      <Progress value={index + 1} max={steps.length} label={progress} />
    </>
  );

  if (variant === 'compact') {
    return (
      <nav
        aria-label={label}
        data-slot="stepper"
        className={cn(stepperCompactVariants(), className)}
        {...props}
      >
        {compact}
      </nav>
    );
  }

  return (
    <nav aria-label={label} data-slot="stepper" className={className} {...props}>
      {variant === 'responsive' ? (
        <div className={cn(stepperCompactVariants(), 'md:hidden')}>{compact}</div>
      ) : null}
      <ol className={cn(stepperVariants(), variant === 'responsive' && 'max-md:hidden')}>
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
