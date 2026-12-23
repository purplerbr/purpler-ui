import { Copy } from 'lucide-react';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { Button, type ButtonProps } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { cn } from '../../utils/cn';
import { FormField } from '../FormField/FormField';
import { copyFieldVariants, type CopyFieldVariants } from './CopyField.variants';

const COPY_STATUS = {
  copied: 'Copiado.',
  failed: 'Não foi possível copiar. Selecione o texto e copie.',
} as const;

export type CopyFieldProps = Omit<ComponentProps<'div'>, 'children'> &
  CopyFieldVariants & {
    label: string;
    value: string;
    /** What goes to the clipboard, such as a document without the mask; `value` by default. */
    copyValue?: string;
    /** Without it there is no button. In `row` it names the “Copiar” button, so start with “Copiar”. */
    actionLabel?: string;
    description?: ReactNode;
    buttonSize?: ButtonProps['size'];
  };

/** A value to paste elsewhere: in a `row`, or in a read-only `input` for long codes. */
export function CopyField({
  className,
  layout,
  label,
  value,
  copyValue = value,
  actionLabel,
  description,
  buttonSize,
  ...props
}: CopyFieldProps) {
  const [status, setStatus] = useState<keyof typeof COPY_STATUS | null>(null);
  const input = layout === 'input';

  // Some webviews and insecure pages have no clipboard at all, which throws before any promise.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const button = actionLabel ? (
    <Button
      variant="outline"
      size={buttonSize}
      className={input ? 'self-start' : 'shrink-0'}
      aria-label={input ? undefined : actionLabel}
      onClick={() => void copy()}
    >
      {input ? (
        actionLabel
      ) : (
        <>
          <Copy aria-hidden="true" />
          Copiar
        </>
      )}
    </Button>
  ) : null;
  const feedback = actionLabel ? (
    <span role="status" className="text-small text-muted-foreground">
      {status ? COPY_STATUS[status] : ''}
    </span>
  ) : null;

  return (
    <div data-slot="copy-field" className={cn(copyFieldVariants({ layout }), className)} {...props}>
      {input ? (
        <>
          <FormField label={label} description={description}>
            <Input
              readOnly
              value={value}
              onFocus={(event) => {
                event.currentTarget.select();
              }}
            />
          </FormField>
          {button}
          {feedback}
        </>
      ) : (
        <>
          <div className="flex min-w-0 flex-col">
            <span className="text-small text-muted-foreground">{label}</span>
            <span className="wrap-anywhere">{value}</span>
            {description ? (
              <span className="text-small wrap-anywhere text-muted-foreground">{description}</span>
            ) : null}
            {feedback}
          </div>
          {button}
        </>
      )}
    </div>
  );
}
