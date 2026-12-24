import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { cn } from '../../utils/cn';
import { Alert } from '../Alert/Alert';
import { colorFieldSwatchVariants, colorFieldVariants } from './ColorField.variants';

export type ColorFieldProps = Omit<ComponentProps<'div'>, 'onChange' | 'children'> & {
  label: string;
  description?: ReactNode;
  /** Color in use, as `#rrggbb`. */
  value: string;
  /** Only complete colors arrive here, in lowercase `#rrggbb`. */
  onChange: (color: string) => void;
  /** Give it when the color is the user's own: it shows the way back to the theme. */
  onReset?: (() => void) | undefined;
  /** Legibility notice; it never blocks saving. */
  warning?: string | undefined;
  disabled?: boolean | undefined;
  pickerLabel?: string;
  codeLabel?: string;
  invalidLabel?: string;
  themeLabel?: string;
  customLabel?: string;
  resetLabel?: string;
};

const toColor = (text: string): string | null => {
  const color = `#${text.trim().replace(/^#/, '')}`.toLowerCase();
  return /^#[0-9a-f]{6}$/.test(color) ? color : null;
};

export function ColorField({
  className,
  label,
  description,
  value,
  onChange,
  onReset,
  warning,
  disabled,
  pickerLabel = 'escolher cor',
  codeLabel = 'código da cor',
  invalidLabel = 'Use um código como #A67C52.',
  themeLabel = 'Do tema',
  customLabel = 'Sua cor',
  resetLabel = 'Voltar ao tema',
  ...props
}: ColorFieldProps) {
  const id = useId();
  // What is being typed; outside editing the field shows `value`.
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && toColor(draft) === null;

  return (
    <div
      data-slot="color-field"
      role="group"
      aria-labelledby={`${id}-label`}
      className={cn(colorFieldVariants(), className)}
      {...props}
    >
      <input
        type="color"
        value={value.toLowerCase()}
        disabled={disabled}
        aria-label={`${label}: ${pickerLabel}`}
        className={colorFieldSwatchVariants()}
        onChange={(event) => {
          setDraft(null);
          onChange(event.target.value);
        }}
      />
      <div>
        <p id={`${id}-label`} className="text-body font-semibold">
          {label}
        </p>
        {description === undefined ? null : (
          <p className="text-small text-muted-foreground">{description}</p>
        )}
      </div>
      <Input
        value={draft ?? value.toUpperCase()}
        maxLength={7}
        spellCheck={false}
        disabled={disabled}
        aria-label={`${label}: ${codeLabel}`}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-invalid` : undefined}
        onChange={(event) => {
          setDraft(event.target.value);
          const color = toColor(event.target.value);
          if (color !== null) onChange(color);
        }}
        onBlur={() => {
          setDraft(null);
        }}
      />
      <div className="col-span-2 col-start-2 flex min-h-6 flex-wrap items-center gap-x-2 text-small text-muted-foreground">
        {onReset ? (
          <>
            {customLabel}
            <Button variant="link" size="sm" disabled={disabled} onClick={onReset}>
              {resetLabel}
              <span className="sr-only">: {label}</span>
            </Button>
          </>
        ) : (
          themeLabel
        )}
      </div>
      {invalid ? (
        <p id={`${id}-invalid`} className="col-span-full text-small text-foreground">
          {invalidLabel}
        </p>
      ) : null}
      {warning ? (
        <Alert variant="warning" className="col-span-full">
          <span>{warning}</span>
        </Alert>
      ) : null}
    </div>
  );
}
