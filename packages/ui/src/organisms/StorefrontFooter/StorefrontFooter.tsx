import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';
import {
  renderStorefrontAnchor,
  type StorefrontLink,
  type StorefrontRenderLink,
} from '../StorefrontHeader/StorefrontHeader';
import {
  storefrontFooterInnerVariants,
  storefrontFooterLinkVariants,
  storefrontFooterVariants,
  type StorefrontFooterVariant,
} from './StorefrontFooter.variants';

export interface StorefrontFooterColumn {
  title: string;
  links: readonly StorefrontLink[];
}

export type StorefrontFooterProps = ComponentProps<'footer'> & {
  variant?: StorefrontFooterVariant;
  storeName: string;
  logoSrc?: string;
  homeHref: string;
  /** Store pages, such as "Páginas" and "Ajuda"; `centered` and `minimal` show the links in one row. */
  columns: readonly StorefrontFooterColumn[];
  /** External profiles, such as Instagram and WhatsApp, as plain links. */
  socialLinks?: readonly StorefrontLink[];
  /** Title of the social column in `columns`. */
  socialTitle?: string;
  /** Last line, such as the copyright. */
  note?: string;
  renderLink?: StorefrontRenderLink;
  /** Accessible name of the nav landmark. */
  navLabel?: string;
};

function LinkList({
  links,
  renderLink,
  inline,
}: {
  links: readonly StorefrontLink[];
  renderLink?: StorefrontRenderLink;
  inline: boolean;
}) {
  return (
    <ul className={inline ? 'flex flex-wrap justify-center gap-x-6' : 'grid'}>
      {links.map(({ href, label, current }) => (
        <li key={href}>
          {renderLink ? (
            renderLink({
              href,
              className: storefrontFooterLinkVariants(),
              'aria-current': current ? 'page' : undefined,
              children: label,
            })
          ) : (
            <a href={href} className={storefrontFooterLinkVariants()}>
              {label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Store footer with three styles, all from props and readable without JS. */
export function StorefrontFooter({
  className,
  variant = 'columns',
  storeName,
  logoSrc,
  homeHref,
  columns,
  socialLinks = [],
  socialTitle = 'Redes',
  note,
  renderLink = renderStorefrontAnchor,
  navLabel = 'Rodapé',
  ...props
}: StorefrontFooterProps) {
  const pages = columns.flatMap((column) => column.links);

  return (
    <footer
      data-slot="storefront-footer"
      data-variant={variant}
      className={cn(storefrontFooterVariants(), className)}
      {...props}
    >
      <div className={storefrontFooterInnerVariants({ variant })}>
        {variant === 'minimal'
          ? null
          : renderLink({
              href: homeHref,
              className: cn(
                storefrontFooterLinkVariants(),
                'w-fit self-start font-display text-title-3 font-bold [&_img]:h-12 [&_img]:w-auto'
              ),
              children: logoSrc ? <img src={logoSrc} alt={storeName} /> : storeName,
            })}
        {variant === 'columns' ? (
          <nav aria-label={navLabel} className="grid gap-8 sm:grid-cols-3 md:col-span-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-semibold">{column.title}</h2>
                <LinkList links={column.links} renderLink={renderLink} inline={false} />
              </div>
            ))}
            {socialLinks.length > 0 ? (
              <div>
                <h2 className="font-semibold">{socialTitle}</h2>
                <LinkList links={socialLinks} inline={false} />
              </div>
            ) : null}
          </nav>
        ) : (
          <div
            className={cn(
              'grid justify-items-center gap-4',
              variant === 'minimal' && 'gap-0 md:flex md:flex-wrap md:justify-end md:gap-x-6'
            )}
          >
            <nav aria-label={navLabel}>
              <LinkList links={pages} renderLink={renderLink} inline />
            </nav>
            {socialLinks.length > 0 ? <LinkList links={socialLinks} inline /> : null}
          </div>
        )}
        {note ? (
          <p
            className={cn(
              variant === 'columns' && 'border-t border-border pt-6 md:col-span-4',
              variant === 'minimal' && 'md:order-first'
            )}
          >
            {note}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
