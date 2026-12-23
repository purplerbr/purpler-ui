import { Tooltip as TooltipPrimitive } from 'radix-ui';
import { createContext, use, useRef, useState, type ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import { tooltipContentVariants, tooltipTriggerVariants } from './Tooltip.variants';

export type TooltipProps = Omit<
  ComponentProps<typeof TooltipPrimitive.Root>,
  'open' | 'defaultOpen' | 'onOpenChange'
> & {
  /** Milliseconds the pointer rests on the trigger before it opens. */
  delayDuration?: number;
};
export type TooltipTriggerProps = ComponentProps<typeof TooltipPrimitive.Trigger> & {
  /** The child has its own action, such as a link: a tap runs it, and no trigger style is added. */
  action?: boolean;
};
export type TooltipContentProps = ComponentProps<typeof TooltipPrimitive.Content>;

const TooltipContext = createContext<{ open: boolean; setOpen: (open: boolean) => void } | null>(
  null
);

/** Hint on Radix Tooltip: opens on hover and focus, closes on Esc. A tap toggles it, since Radix
 * ignores touch. The trigger keeps its own name; the content is only a description of it. */
export function Tooltip({ delayDuration = 300, children, ...props }: TooltipProps) {
  const [open, setOpen] = useState(false);
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root data-slot="tooltip" open={open} onOpenChange={setOpen} {...props}>
        <TooltipContext value={{ open, setOpen }}>{children}</TooltipContext>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

export function TooltipTrigger({
  action = false,
  className,
  onPointerDown,
  onClick,
  ...props
}: TooltipTriggerProps) {
  const context = use(TooltipContext);
  // Radix closes on pointerdown, so what the tap toggles is the state from before it.
  const tap = useRef<{ wasOpen: boolean } | null>(null);
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      className={cn(!action && tooltipTriggerVariants(), className)}
      onPointerDown={(event) => {
        tap.current =
          !action && event.pointerType === 'touch' ? { wasOpen: context?.open ?? false } : null;
        onPointerDown?.(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!tap.current) return;
        event.preventDefault();
        context?.setOpen(!tap.current.wasOpen);
        tap.current = null;
      }}
      {...props}
    />
  );
}

export function TooltipContent({ className, sideOffset = 6, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(tooltipContentVariants(), className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
