import type { ComponentProps } from 'react';
import { Button } from '../../atoms/Button/Button';
import { buttonVariants } from '../../atoms/Button/Button.variants';
import { cn } from '../../utils/cn';
import { tabsListVariants, tabsTriggerVariants } from '../Tabs/Tabs.variants';
import { categoryNavVariants } from './CategoryNav.variants';

export interface CategoryNavItem {
  /** Without `onValueChange`, also the id of the section the link jumps to. */
  id: string;
  label: string;
}

export type CategoryNavProps = Omit<ComponentProps<'div'>, 'children' | 'onChange'> & {
  items: readonly CategoryNavItem[];
  /** The chosen category of the filter. */
  value?: string | undefined;
  /** Given: filter buttons. Missing: anchor links to the sections. */
  onValueChange?: ((id: string) => void) | undefined;
  label?: string;
  /** Anchor links only: `underline` draws them as a row of page sections. */
  variant?: 'outline' | 'underline';
};

/** A row of categories that scrolls sideways: jumps to menu sections, or filters a grid. */
export function CategoryNav({
  className,
  items,
  value,
  onValueChange,
  label = 'Categorias',
  variant = 'outline',
  ...props
}: CategoryNavProps) {
  const shared = {
    'data-slot': 'category-nav',
    'aria-label': label,
    className: cn(categoryNavVariants(), className),
  };
  if (!onValueChange)
    return (
      <nav
        {...shared}
        {...(variant === 'underline' && { className: cn(tabsListVariants(), className) })}
        {...props}
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={
              variant === 'underline'
                ? tabsTriggerVariants()
                : cn(buttonVariants({ variant: 'outline' }), 'shrink-0')
            }
          >
            {item.label}
          </a>
        ))}
      </nav>
    );
  return (
    <div role="group" {...shared} {...props}>
      {items.map((item) => (
        <Button
          key={item.id}
          className="shrink-0"
          variant={item.id === value ? 'primary' : 'outline'}
          aria-pressed={item.id === value}
          onClick={() => {
            onValueChange(item.id);
          }}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
}
