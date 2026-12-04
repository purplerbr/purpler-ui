import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';
import { Badge } from '../Badge/Badge';
import { Label } from '../Label/Label';
import {
  radioGroupDescriptionVariants,
  radioGroupFieldVariants,
  radioGroupItemVariants,
  radioGroupLabelVariants,
  radioGroupTextVariants,
  radioGroupVariants,
  type RadioGroupVariants,
} from './RadioGroup.variants';

type Variant = NonNullable<RadioGroupVariants['variant']>;
const GroupContext = createContext<{ variant: Variant; form?: string | undefined }>({
  variant: 'default',
});

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root> & RadioGroupVariants;

/** One choice among a few; name it with `aria-label`, `aria-labelledby` or a `FormField`. */
export function RadioGroup({ className, variant, style, ...props }: RadioGroupProps) {
  return (
    <GroupContext value={{ variant: variant ?? 'default', form: props.form }}>
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        className={cn(radioGroupVariants({ variant }), className)}
        // Drops Radix's inline `outline: none` (the class does it): a strict CSP blocks style attributes.
        style={{ outline: undefined, ...style }}
        {...props}
      />
    </GroupContext>
  );
}

export type RadioGroupItemProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive.Item>,
  'children'
> & {
  label: ReactNode;
  description?: ReactNode;
  /** Short tag next to the label, such as “Em breve”; read as part of the description. */
  badge?: ReactNode;
};

export function RadioGroupItem({
  className,
  label,
  description,
  badge,
  id,
  value,
  disabled,
  ...props
}: RadioGroupItemProps) {
  const { variant, form } = useContext(GroupContext);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [inForm, setInForm] = useState(false);
  const generatedId = useId();
  const itemId = id ?? generatedId;
  const badgeId = badge === undefined ? undefined : `${itemId}-badge`;
  const descriptionId = description === undefined ? undefined : `${itemId}-description`;
  const describedBy = [badgeId, descriptionId].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    setInForm(form !== undefined || fieldRef.current?.closest('form') != null);
  }, [form]);

  // Radix's Item renders its hidden form input, with an inline style, on the server too, which a
  // strict CSP blocks; these parts render it only after mounting, and only inside a form, as Radix.
  return (
    <div
      ref={fieldRef}
      data-slot="radio-group-field"
      className={cn(radioGroupFieldVariants({ variant }), className)}
    >
      <RadioGroupPrimitive.unstable_ItemProvider value={value} disabled={disabled}>
        <RadioGroupPrimitive.unstable_ItemTrigger
          data-slot="radio-group-item"
          id={itemId}
          aria-describedby={describedBy}
          className={radioGroupItemVariants({ variant })}
          {...props}
        >
          <RadioGroupPrimitive.Indicator className="size-2.5 rounded-full bg-primary" />
        </RadioGroupPrimitive.unstable_ItemTrigger>
        {inForm ? <RadioGroupPrimitive.unstable_ItemBubbleInput /> : null}
      </RadioGroupPrimitive.unstable_ItemProvider>
      <div className={radioGroupTextVariants()}>
        <Label htmlFor={itemId} className={radioGroupLabelVariants({ variant })}>
          {label}
        </Label>
        {description !== undefined && (
          <p id={descriptionId} className={radioGroupDescriptionVariants()}>
            {description}
          </p>
        )}
      </div>
      {badge !== undefined && (
        <Badge id={badgeId} variant="accent">
          {badge}
        </Badge>
      )}
    </div>
  );
}
