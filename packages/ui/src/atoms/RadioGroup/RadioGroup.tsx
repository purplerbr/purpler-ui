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
import { Lock } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Badge } from '../Badge/Badge';
import { Label } from '../Label/Label';
import {
  radioGroupDescriptionVariants,
  radioGroupFieldVariants,
  radioGroupIconVariants,
  radioGroupItemVariants,
  radioGroupLabelVariants,
  radioGroupLockLinkVariants,
  radioGroupMediaVariants,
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
  /** `card` only: a decorative icon, such as a lucide one, above the label. */
  icon?: ReactNode;
  /** `card` only: a decorative picture across the top of the card, such as a layout thumbnail. */
  media?: ReactNode;
  /** `card` only: a muted example line, such as “Ex.: e-book, planilha”. */
  example?: ReactNode;
  /** `card` only: a short name, such as “Plano Profissional”, that locks the item: it cannot be chosen. */
  lockedLabel?: string;
  /** `card` only: with `lockedLabel`, links to the upgrade; `upgradeLabel` is its text. */
  upgradeHref?: string;
  upgradeLabel?: string;
};

export function RadioGroupItem({
  className,
  label,
  description,
  badge,
  icon,
  media,
  example,
  lockedLabel,
  upgradeHref,
  upgradeLabel = 'Conhecer o plano',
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
  const isCard = variant === 'card';
  const locked = isCard && lockedLabel !== undefined;
  const badgeId = badge === undefined && !locked ? undefined : `${itemId}-badge`;
  const descriptionId = description === undefined ? undefined : `${itemId}-description`;
  const exampleId = example === undefined || !isCard ? undefined : `${itemId}-example`;
  const describedBy = [badgeId, descriptionId, exampleId].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    setInForm(form !== undefined || fieldRef.current?.closest('form') != null);
  }, [form]);

  // Radix's Item renders its hidden form input, with an inline style, on the server too, which a
  // strict CSP blocks; these parts render it only after mounting, and only inside a form, as Radix.
  return (
    <div
      ref={fieldRef}
      data-slot="radio-group-field"
      className={cn(
        radioGroupFieldVariants({ variant }),
        // A locked card keeps its title readable, unlike a plain disabled item.
        locked && '[&:has(:disabled)_label]:opacity-100',
        className
      )}
    >
      {isCard && media !== undefined && (
        <div aria-hidden="true" className={radioGroupMediaVariants()}>
          {media}
        </div>
      )}
      <RadioGroupPrimitive.unstable_ItemProvider value={value} disabled={disabled || locked}>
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
      <div className={radioGroupTextVariants({ withIcon: isCard && icon !== undefined })}>
        {isCard && icon !== undefined && (
          <span aria-hidden="true" className={radioGroupIconVariants()}>
            {icon}
          </span>
        )}
        <div className="grid gap-1">
          <Label htmlFor={itemId} className={radioGroupLabelVariants({ variant })}>
            {label}
          </Label>
          {description !== undefined && (
            <p id={descriptionId} className={radioGroupDescriptionVariants()}>
              {description}
            </p>
          )}
          {exampleId !== undefined && (
            <p id={exampleId} className={radioGroupDescriptionVariants()}>
              {example}
            </p>
          )}
          {locked && (
            <>
              <Badge id={badgeId} variant="warning" className="mt-1">
                <Lock aria-hidden="true" />
                {lockedLabel}
              </Badge>
              {upgradeHref !== undefined && (
                <a href={upgradeHref} className={radioGroupLockLinkVariants()}>
                  {upgradeLabel}
                </a>
              )}
            </>
          )}
        </div>
      </div>
      {badge !== undefined && !locked && (
        <Badge id={badgeId} variant="accent">
          {badge}
        </Badge>
      )}
    </div>
  );
}
