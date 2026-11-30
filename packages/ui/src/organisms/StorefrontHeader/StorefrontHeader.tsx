import { Menu, Search, ShoppingBag, UserRound } from 'lucide-react';
import type {
  ComponentProps,
  KeyboardEvent,
  MouseEvent,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  SubmitEventHandler,
} from 'react';
import { Button } from '../../atoms/Button/Button';
import { buttonVariants } from '../../atoms/Button/Button.variants';
import { Input } from '../../atoms/Input/Input';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../molecules/Accordion/Accordion';
import {
  marketingNavLinkVariants,
  skipLinkVariants,
} from '../../organisms/MarketingHeader/MarketingHeader.variants';
import { cn } from '../../utils/cn';
import {
  storefrontActionsVariants,
  storefrontHeaderBarVariants,
  storefrontHeaderVariants,
  storefrontHomeLinkVariants,
  storefrontMenuPanelVariants,
  storefrontSearchVariants,
  storefrontStripLinkVariants,
  storefrontSubmenuVariants,
  type StorefrontHeaderVariant,
} from './StorefrontHeader.variants';

export interface StorefrontLink {
  href: string;
  label: string;
  /** The link of the page being shown; it gets `aria-current="page"`. */
  current?: boolean;
}

/** A menu entry is a link or a group, such as "Loja" with the categories. */
export type StorefrontMenuItem =
  | StorefrontLink
  | { label: string; links: readonly StorefrontLink[] };

export interface StorefrontLinkProps {
  href: string;
  className: string;
  'aria-current'?: 'page' | undefined;
  'aria-label'?: string | undefined;
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
  children: ReactNode;
}

/** Renders every link to a store page, so the app can pass its router `Link`. */
export type StorefrontRenderLink = (props: StorefrontLinkProps) => ReactElement;

export type StorefrontHeaderProps = ComponentProps<'header'> & {
  variant?: StorefrontHeaderVariant;
  storeName: string;
  /** Store logo; without it the store name shows in the heading font. */
  logoSrc?: string;
  homeHref: string;
  menu: readonly StorefrontMenuItem[];
  /** Search page; the form sends `?q=` there with a plain GET, so it works without JS. */
  searchHref: string;
  accountHref: string;
  cartHref: string;
  /** Items in the cart, known only in the browser; leave it out in the server render. */
  cartCount?: number;
  /** Instagram, WhatsApp and the like, shown in the contact strip of `classic`. */
  socialLinks?: readonly StorefrontLink[];
  onSearchSubmit?: SubmitEventHandler<HTMLFormElement>;
  renderLink?: StorefrontRenderLink;
  navLabel?: string;
  menuLabel?: string;
  searchLabel?: string;
  searchButtonLabel?: string;
  /** Text of the account link: "Entrar", or "Minha conta" once signed in. */
  accountLabel?: string;
  cartLabel?: string;
  skipLinkLabel?: string;
  contentId?: string;
};

export const renderStorefrontAnchor: StorefrontRenderLink = ({ children, ...props }) => (
  <a {...props}>{children}</a>
);

// A router navigation keeps the header mounted, so an open menu would stay open on the new page.
function closeMenus(event: MouseEvent<HTMLElement>) {
  let menu = event.currentTarget.closest('details');
  while (menu) {
    menu.open = false;
    menu = menu.parentElement?.closest('details') ?? null;
  }
}

function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== 'Escape' || !event.currentTarget.open) return;
  event.stopPropagation();
  event.currentTarget.open = false;
  event.currentTarget.querySelector('summary')?.focus();
}

function MenuLinks({
  links,
  renderLink,
  layout,
}: {
  links: readonly StorefrontLink[];
  renderLink: StorefrontRenderLink;
  layout: 'bar' | 'sheet';
}) {
  return links.map(({ href, label, current }) => (
    <li key={href}>
      {renderLink({
        href,
        className: marketingNavLinkVariants({ layout }),
        'aria-current': current ? 'page' : undefined,
        onClick: closeMenus,
        children: label,
      })}
    </li>
  ));
}

function DesktopNav({
  menu,
  renderLink,
  label,
  centered,
  className,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  label: string;
  centered: boolean;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={cn('hidden md:block', className)}>
      <ul className={cn('flex flex-wrap items-center gap-x-6', centered && 'justify-center')}>
        {menu.map((item) =>
          'links' in item ? (
            <li key={item.label}>
              <AccordionItem className="relative border-b-0" onKeyDown={closeOnEscape}>
                <AccordionTrigger className={marketingNavLinkVariants({ className: 'gap-1 py-0' })}>
                  {item.label}
                </AccordionTrigger>
                <AccordionContent className={storefrontSubmenuVariants()}>
                  <ul>
                    <MenuLinks links={item.links} renderLink={renderLink} layout="sheet" />
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </li>
          ) : (
            <MenuLinks key={item.href} links={[item]} renderLink={renderLink} layout="bar" />
          )
        )}
      </ul>
    </nav>
  );
}

function MobileMenu({
  menu,
  renderLink,
  navLabel,
  menuLabel,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  navLabel: string;
  menuLabel: string;
}) {
  return (
    <AccordionItem className="border-b-0 md:hidden" onKeyDown={closeOnEscape}>
      <AccordionTrigger className="min-w-11 justify-center py-0 [&>svg:last-child]:hidden">
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">{menuLabel}</span>
      </AccordionTrigger>
      <AccordionContent className={storefrontMenuPanelVariants()}>
        <nav aria-label={navLabel}>
          <ul className="grid">
            {menu.map((item) =>
              'links' in item ? (
                <li key={item.label}>
                  <p className="px-4 pt-2 text-small font-semibold text-foreground">{item.label}</p>
                  <ul className="pl-4">
                    <MenuLinks links={item.links} renderLink={renderLink} layout="sheet" />
                  </ul>
                </li>
              ) : (
                <MenuLinks key={item.href} links={[item]} renderLink={renderLink} layout="sheet" />
              )
            )}
          </ul>
        </nav>
      </AccordionContent>
    </AccordionItem>
  );
}

const ICON_LINK = cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'relative size-11');

/** Store header with three styles; menus open on `<details>`, so the server-rendered page works without JS. */
export function StorefrontHeader({
  className,
  variant = 'classic',
  storeName,
  logoSrc,
  homeHref,
  menu,
  searchHref,
  accountHref,
  cartHref,
  cartCount,
  socialLinks = [],
  onSearchSubmit,
  renderLink = renderStorefrontAnchor,
  navLabel = 'Principal',
  menuLabel = 'Menu',
  searchLabel = 'Pesquisar produtos',
  searchButtonLabel = 'Buscar',
  accountLabel = 'Entrar',
  cartLabel = 'Carrinho',
  skipLinkLabel = 'Pular para o conteúdo',
  contentId = 'conteudo',
  ...props
}: StorefrontHeaderProps) {
  const cartName =
    cartCount === undefined
      ? cartLabel
      : `${cartLabel}, ${String(cartCount)} ${cartCount === 1 ? 'item' : 'itens'}`;

  return (
    <header
      data-slot="storefront-header"
      data-variant={variant}
      className={cn(storefrontHeaderVariants(), className)}
      {...props}
    >
      <a href={`#${contentId}`} className={skipLinkVariants()}>
        {skipLinkLabel}
      </a>
      {variant === 'classic' ? (
        <div className="bg-primary text-primary-foreground">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-end gap-x-4 px-4 md:px-6">
            {socialLinks.map(({ href, label }) => (
              <a key={href} href={href} className={storefrontStripLinkVariants()}>
                {label}
              </a>
            ))}
            {renderLink({
              href: accountHref,
              className: storefrontStripLinkVariants(),
              children: accountLabel,
            })}
          </div>
        </div>
      ) : null}
      <div className={storefrontHeaderBarVariants({ variant })}>
        <MobileMenu menu={menu} renderLink={renderLink} navLabel={navLabel} menuLabel={menuLabel} />
        {renderLink({
          href: homeHref,
          className: storefrontHomeLinkVariants({ variant }),
          children: logoSrc ? <img src={logoSrc} alt={storeName} /> : storeName,
        })}
        {variant === 'minimal' ? (
          <DesktopNav
            menu={menu}
            renderLink={renderLink}
            label={navLabel}
            centered={false}
            className="md:flex-1"
          />
        ) : (
          <form
            role="search"
            action={searchHref}
            method="get"
            onSubmit={onSearchSubmit}
            className={storefrontSearchVariants({ variant })}
          >
            <Input
              type="search"
              name="q"
              aria-label={searchLabel}
              placeholder={searchLabel}
              className="min-w-0 flex-1"
            />
            <Button type="submit" variant="ghost" size="icon" className="size-11">
              <Search aria-hidden="true" className="size-5" />
              <span className="sr-only">{searchButtonLabel}</span>
            </Button>
          </form>
        )}
        <div className={storefrontActionsVariants({ variant })}>
          {variant === 'minimal'
            ? renderLink({
                href: searchHref,
                className: ICON_LINK,
                'aria-label': searchLabel,
                children: <Search aria-hidden="true" className="size-5" />,
              })
            : null}
          {renderLink({
            href: accountHref,
            className: ICON_LINK,
            'aria-label': accountLabel,
            children: <UserRound aria-hidden="true" className="size-5" />,
          })}
          {renderLink({
            href: cartHref,
            className: ICON_LINK,
            'aria-label': cartName,
            children: (
              <>
                <ShoppingBag aria-hidden="true" className="size-5" />
                {cartCount ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 right-0.5 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-caption text-primary-foreground"
                  >
                    {cartCount}
                  </span>
                ) : null}
              </>
            ),
          })}
        </div>
      </div>
      {variant === 'minimal' ? null : (
        <div className="hidden border-t border-border md:block">
          <div className="mx-auto w-full max-w-6xl px-6">
            <DesktopNav
              menu={menu}
              renderLink={renderLink}
              label={navLabel}
              centered={variant === 'centered'}
            />
          </div>
        </div>
      )}
    </header>
  );
}
