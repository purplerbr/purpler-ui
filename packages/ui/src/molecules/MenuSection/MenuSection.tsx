import { useId, type ComponentProps } from 'react';
import { Heading, type HeadingLevel } from '../../atoms/Heading/Heading';
import { cn } from '../../utils/cn';
import { menuSectionVariants } from './MenuSection.variants';

export type MenuSectionProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  headingLevel?: HeadingLevel;
};

/** One category of a menu: heading and items, two per row from `md`; `id` is the `CategoryNav` anchor. */
export function MenuSection({
  className,
  title,
  headingLevel = 2,
  children,
  ...props
}: MenuSectionProps) {
  const titleId = useId();
  return (
    <section
      data-slot="menu-section"
      aria-labelledby={titleId}
      className={cn(menuSectionVariants(), className)}
      {...props}
    >
      <Heading id={titleId} level={headingLevel} size="title-3">
        {title}
      </Heading>
      <div className="grid gap-3 md:grid-cols-2">{children}</div>
    </section>
  );
}
