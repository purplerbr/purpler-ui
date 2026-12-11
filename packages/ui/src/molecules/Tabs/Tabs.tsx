import { Tabs as TabsPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import {
  tabsContentVariants,
  tabsListVariants,
  tabsTriggerVariants,
  tabsVariants,
} from './Tabs.variants';

export type TabsProps = ComponentProps<typeof TabsPrimitive.Root>;
export type TabsListProps = ComponentProps<typeof TabsPrimitive.List>;
export type TabsTriggerProps = ComponentProps<typeof TabsPrimitive.Trigger>;
/** `forceMount` keeps an inactive panel in the DOM, hidden, so its state survives tab changes. */
export type TabsContentProps = ComponentProps<typeof TabsPrimitive.Content>;

/** Controlled with `value` and `onValueChange`, or uncontrolled with `defaultValue`. */
export function Tabs({ className, ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root data-slot="tabs" className={cn(tabsVariants(), className)} {...props} />
  );
}

/** Name it with `aria-label` or `aria-labelledby`. */
export function TabsList({ className, ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(tabsListVariants(), className)}
      {...props}
    />
  );
}

/** Children are free: add a dot or a badge next to the label. */
export function TabsTrigger({ className, onFocus, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(tabsTriggerVariants(), className)}
      onFocus={(event) => {
        onFocus?.(event);
        // Browsers leave a half-visible focused tab half-hidden; jsdom (consumer tests) lacks the API.
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        event.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      }}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(tabsContentVariants(), className)}
      {...props}
    />
  );
}
