import { Slot } from 'radix-ui';
import { useId, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { Label } from '../../atoms/Label/Label';
import { labelVariants } from '../../atoms/Label/Label.variants';
import { cn } from '../../utils/cn';
import {
  formFieldDescriptionVariants,
  formFieldErrorVariants,
  formFieldVariants,
} from './FormField.variants';

type FormFieldBaseProps = Omit<ComponentProps<'div'>, 'id' | 'children'> & {
  label: ReactNode;
  /** Help text under the control, read after its name. */
  description?: ReactNode;
  /** Error message; when set the control gets `aria-invalid` and the message is announced. */
  error?: string | undefined;
  /** Id of the control (of the group in group mode); generated when missing. */
  id?: string | undefined;
};

export type FormFieldProps = FormFieldBaseProps &
  (
    | {
        group?: false;
        /** One control (`Input`, `RadioGroup`…); it receives the id and the ARIA links. */
        children: ReactElement<{ id?: string | undefined }>;
      }
    | {
        /** Several controls, each with its own name, under one label and error. */
        group: true;
        children: ReactNode;
      }
  );

export function FormField({
  className,
  label,
  description,
  error,
  id,
  group,
  children,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  // Slot lets the child's id win, so the label must point at that id too.
  const controlId = (group ? undefined : children.props.id) ?? id ?? generatedId;
  const labelId = `${controlId}-label`;
  const descriptionId = description === undefined ? undefined : `${controlId}-description`;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div
      data-slot="form-field"
      data-invalid={error ? true : undefined}
      className={cn(formFieldVariants(), className)}
      {...(group && {
        id: controlId,
        role: 'group',
        'aria-labelledby': labelId,
        'aria-describedby': describedBy,
      })}
      {...props}
    >
      {group ? (
        <>
          <span id={labelId} className={labelVariants()}>
            {label}
          </span>
          {children}
        </>
      ) : (
        <>
          <Label id={labelId} htmlFor={controlId}>
            {label}
          </Label>
          {/* aria-labelledby also names a RadioGroup, which a <label for> cannot; Slot puts the
              child's own aria-describedby first and adds the help text and error after it. */}
          <Slot.Root
            id={controlId}
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
          >
            {children}
          </Slot.Root>
        </>
      )}
      {description !== undefined && (
        <p
          id={descriptionId}
          data-slot="form-field-description"
          className={formFieldDescriptionVariants()}
        >
          {description}
        </p>
      )}
      {/* role="alert" announces the message once when it shows; the control's description rereads it on focus. */}
      {error && (
        <p
          id={errorId}
          role="alert"
          data-slot="form-field-error"
          className={formFieldErrorVariants()}
        >
          {error}
        </p>
      )}
    </div>
  );
}
