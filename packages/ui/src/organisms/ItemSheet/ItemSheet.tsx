import { useEffect, useRef, useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Text } from '../../atoms/Text/Text';
import { Textarea } from '../../atoms/Textarea/Textarea';
import { FormField } from '../../molecules/FormField/FormField';
import { QuantityStepper } from '../../molecules/QuantityStepper/QuantityStepper';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../../molecules/Sheet/Sheet';
import { formatMoney } from '../../utils/money';
import { safeImageSrc, safeSrcSet } from '../../utils/url';
import { itemSheetFooterVariants, itemSheetVariants } from './ItemSheet.variants';
import { ItemSheetGroup, type ItemSheetOptionGroup } from './ItemSheetGroup';

export interface ItemSheetItem {
  name: string;
  priceCents: number;
  /** `priceCents` is the lowest of the variants: “A partir de” goes before it. */
  priceFrom?: boolean | undefined;
  description?: string | undefined;
  imageSrc?: string | undefined;
  imageSrcSet?: string | undefined;
}

export type ItemSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: ItemSheetItem;
  /** Add-on groups; a product variant is a group with `min` and `max` 1. */
  groups?: readonly ItemSheetOptionGroup[] | undefined;
  /** Chosen option ids by group id. */
  selected?: Readonly<Record<string, readonly string[]>>;
  onSelectedChange?: ((selected: Record<string, readonly string[]>) => void) | undefined;
  /** Message by group id; the first invalid group takes the focus. */
  errors?: Readonly<Record<string, string | undefined>> | undefined;
  /** Given: shows the note field. */
  onNoteChange?: ((note: string) => void) | undefined;
  note?: string;
  noteMaxLength?: number;
  quantity?: number;
  /** Given: shows the quantity stepper; leave it out for a fixed quantity. */
  onQuantityChange?: ((quantity: number) => void) | undefined;
  maxQuantity?: number | undefined;
  /** Price shown on the button, computed by the app. */
  totalCents: number;
  onAdd: () => void;
  addLabel?: string;
  /** Such as “Fechado agora”: turns the button off and takes its text. */
  unavailableLabel?: string | undefined;
  closeLabel?: string;
  /** Read before the price of an item with `priceFrom`. */
  fromLabel?: string;
};

const NO_GROUPS: readonly ItemSheetOptionGroup[] = [];

/** Bottom sheet of one item: add-on groups, note, quantity and add. Fully controlled. */
export function ItemSheet({
  open,
  onOpenChange,
  item,
  groups = NO_GROUPS,
  selected = {},
  onSelectedChange,
  errors,
  onNoteChange,
  note = '',
  noteMaxLength = 140,
  quantity = 1,
  onQuantityChange,
  maxQuantity,
  totalCents,
  onAdd,
  addLabel = 'Adicionar',
  unavailableLabel,
  closeLabel,
  fromLabel = 'A partir de',
}: ItemSheetProps) {
  const content = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement>(null);
  const firstInvalid = groups.find((group) => errors?.[group.id])?.id;
  // Focus moves only after an add attempt, never while the buyer is choosing.
  const attempted = useRef(false);
  const [, setAttempts] = useState(0);
  useEffect(() => {
    if (!attempted.current || firstInvalid === undefined) return;
    attempted.current = false;
    content.current?.querySelector<HTMLElement>('[data-invalid] button:not(:disabled)')?.focus();
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        ref={content}
        side="bottom"
        size="md"
        {...(closeLabel !== undefined && { closeLabel })}
        className={itemSheetVariants()}
        {...(!item.description && { 'aria-describedby': undefined })}
        // There is no Radix trigger here, so the sheet remembers who opened it.
        onOpenAutoFocus={() => {
          opener.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          opener.current?.focus();
        }}
      >
        {item.imageSrc ? (
          <img
            src={safeImageSrc(item.imageSrc)}
            srcSet={safeSrcSet(item.imageSrcSet)}
            sizes="(min-width: 48rem) 32rem, 100vw"
            alt=""
            className="h-40 w-full shrink-0 object-contain"
          />
        ) : null}
        <SheetHeader>
          <SheetTitle>{item.name}</SheetTitle>
          {item.description ? <SheetDescription>{item.description}</SheetDescription> : null}
          <Text as="p" className="font-bold text-primary">
            {item.priceFrom ? (
              <span className="text-small font-normal text-muted-foreground">{fromLabel} </span>
            ) : null}
            {formatMoney(item.priceCents)}
          </Text>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4 pb-4">
          {groups.map((group) => (
            <ItemSheetGroup
              key={group.id}
              group={group}
              selected={selected[group.id] ?? []}
              error={errors?.[group.id]}
              onChange={(ids) => {
                attempted.current = false;
                onSelectedChange?.({ ...selected, [group.id]: ids });
              }}
            />
          ))}
          {onNoteChange ? (
            <FormField label="Observação" description="Opcional. Ex.: sem cebola.">
              <Textarea
                rows={2}
                maxLength={noteMaxLength}
                value={note}
                onChange={(event) => {
                  onNoteChange(event.target.value);
                }}
              />
            </FormField>
          ) : null}
        </div>
        <div className={itemSheetFooterVariants()}>
          {onQuantityChange ? (
            <QuantityStepper
              value={quantity}
              onValueChange={onQuantityChange}
              itemName={item.name}
              {...(maxQuantity !== undefined && { max: maxQuantity })}
            />
          ) : null}
          <Button
            size="lg"
            className="flex-1"
            disabled={unavailableLabel !== undefined}
            onClick={() => {
              attempted.current = true;
              setAttempts((count) => count + 1);
              onAdd();
            }}
          >
            {unavailableLabel ?? `${addLabel} ${formatMoney(totalCents)}`}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
