import { MessageCircle, Menu, Search, ShoppingBag, UserRound, UserRoundPlus } from 'lucide-react';
import {
  useId,
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
  type SubmitEventHandler,
} from 'react';
import { Button } from '../../atoms/Button/Button';
import { buttonVariants } from '../../atoms/Button/Button.variants';
import { DecorativeEdge } from '../../atoms/DecorativeEdge/DecorativeEdge';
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
import { LogoImage, type StorefrontLogoImage } from './storefrontImage';
import {
  storefrontAccountPillVariants,
  storefrontActionsVariants,
  storefrontHeaderBarVariants,
  storefrontHeaderVariants,
  storefrontHomeLinkVariants,
  storefrontIllustratedBarVariants,
  storefrontIllustratedLogoRowVariants,
  storefrontIllustratedLogoVariants,
  storefrontIllustratedNavLinkVariants,
  storefrontIllustratedNavListVariants,
  storefrontMenuPanelVariants,
  storefrontSearchVariants,
  storefrontShortcutLabelVariants,
  storefrontShortcutLinkVariants,
  storefrontSocialIconVariants,
  storefrontStripLinkVariants,
  storefrontSubmenuVariants,
  type StorefrontHeaderSurface,
  type StorefrontHeaderVariant,
} from './StorefrontHeader.variants';
import { safeImageSrc, safeSrcSet, safeUrl } from '../../utils/url';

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

/** A photo button of `illustrated`, such as "Todos os produtos"; the label names the link. */
export interface StorefrontShortcut {
  href: string;
  label: string;
  imageSrc: string;
  /** Widths of the pipeline for `imageSrc`; the photo shows at most 6rem wide. */
  imageSrcSet?: string;
}

/** Renders every link to a store page, so the app can pass its router `Link`. */
export type StorefrontRenderLink = (props: StorefrontLinkProps) => ReactElement;

export type StorefrontHeaderProps = ComponentProps<'header'> &
  StorefrontLogoImage & {
    variant?: StorefrontHeaderVariant;
    storeName: string;
    /** Store logo; without it the store name shows in the heading font. */
    logoSrc?: string;
    homeHref: string;
    menu: readonly StorefrontMenuItem[];
    /** Search page; the form sends `?q=` there with a plain GET, so it works without JS.
     * Without it the header has no search, for a page that brings its own. */
    searchHref?: string | undefined;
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
    /** Text of the account link: "Entrar" ("Faça login ou Cadastre-se" in `illustrated`), or the name once signed in. */
    accountLabel?: string;
    cartLabel?: string;
    skipLinkLabel?: string;
    contentId?: string;
    /** `illustrated`: text in the middle of the top strip. */
    topBarText?: string;
    /** `illustrated`: profile links, built by the app; each icon shows only when given. */
    instagramHref?: string;
    whatsappHref?: string;
    /** `illustrated`: tile repeated behind the logo row; keep it light, as the row text sits on it. */
    patternImageSrc?: string;
    /** `illustrated`: fill of the logo row, under the pattern when there is one. */
    surface?: StorefrontHeaderSurface;
    /** `illustrated`: up to 3 photo buttons next to the logo. */
    shortcuts?: readonly StorefrontShortcut[];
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
  className,
}: {
  links: readonly StorefrontLink[];
  renderLink: StorefrontRenderLink;
  layout: 'bar' | 'sheet';
  className?: string | undefined;
}) {
  return links.map(({ href, label, current }) => (
    <li key={href}>
      {renderLink({
        href,
        // tailwind-merge would drop text-small from the sheet layout, so merge only for a caller class.
        className: className
          ? cn(marketingNavLinkVariants({ layout }), className)
          : marketingNavLinkVariants({ layout }),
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
  listClassName,
  linkClassName,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  label: string;
  centered: boolean;
  className?: string;
  listClassName?: string;
  linkClassName?: string;
}) {
  return (
    <nav aria-label={label} className={cn('hidden md:block', className)}>
      <ul
        className={cn(
          'flex flex-wrap items-center gap-x-6',
          centered && 'justify-center',
          listClassName
        )}
      >
        {menu.map((item) =>
          'links' in item ? (
            <li key={item.label}>
              <AccordionItem className="relative border-b-0" onKeyDown={closeOnEscape}>
                <AccordionTrigger
                  className={cn(
                    marketingNavLinkVariants({ className: 'gap-1 py-0' }),
                    linkClassName
                  )}
                >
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
            <MenuLinks
              key={item.href}
              links={[item]}
              renderLink={renderLink}
              layout="bar"
              className={linkClassName}
            />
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
  triggerClassName,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  navLabel: string;
  menuLabel: string;
  triggerClassName?: string;
}) {
  return (
    <AccordionItem className="border-b-0 md:hidden" onKeyDown={closeOnEscape}>
      <AccordionTrigger
        className={cn(
          'min-w-11 items-center justify-center py-0 [&>svg:last-child]:hidden',
          triggerClassName
        )}
      >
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

function CartLink({
  href,
  label,
  count,
  renderLink,
  className,
}: {
  href: string;
  label: string;
  count: number | undefined;
  renderLink: StorefrontRenderLink;
  className?: string | undefined;
}) {
  const name =
    count === undefined ? label : `${label}, ${String(count)} ${count === 1 ? 'item' : 'itens'}`;
  return renderLink({
    href,
    className: cn(ICON_LINK, className),
    'aria-label': name,
    children: (
      <>
        <ShoppingBag aria-hidden="true" className="size-5" />
        {count ? (
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0.5 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-caption text-primary-foreground"
          >
            {count}
          </span>
        ) : null}
      </>
    ),
  });
}

// The pill keeps its focus outlines inside the field: the ring is not AA on every logo row surface.
function SearchForm({
  action,
  onSubmit,
  label,
  buttonLabel,
  pill = false,
  className,
}: {
  action: string;
  onSubmit: SubmitEventHandler<HTMLFormElement> | undefined;
  label: string;
  buttonLabel: string;
  pill?: boolean;
  className: string;
}) {
  return (
    <form role="search" action={action} method="get" onSubmit={onSubmit} className={className}>
      <Input
        type="search"
        name="q"
        aria-label={label}
        placeholder={label}
        className={
          pill
            ? 'h-12 min-w-0 flex-1 rounded-full ps-5 pe-12 shadow-sm focus-visible:-outline-offset-2'
            : 'min-w-0 flex-1'
        }
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        className={
          pill ? 'absolute end-0.5 size-11 rounded-full focus-visible:-outline-offset-2' : 'size-11'
        }
      >
        <Search aria-hidden="true" className="size-5" />
        <span className="sr-only">{buttonLabel}</span>
      </Button>
    </form>
  );
}

// lucide 1 has no brand icons; this is the outline camera glyph it used to ship.
export function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

// Shortcut photos are at most 5rem wide, 6rem from `md`.
const SHORTCUT_SIZES = '(min-width: 48rem) 6rem, 5rem';
const SHORTCUT_TONES = ['primary', 'accent', 'secondary'] as const;
const STRIP_ICON = cn(
  storefrontSocialIconVariants(),
  'focus-visible:outline-primary-soft-foreground'
);
const PATTERN_TILE = 120;

// An SVG pattern, not a CSS background: the store CSP blocks style attributes in the SSR HTML.
function PatternTiles({ src }: { src: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" focusable="false" className="absolute inset-0 -z-10 size-full">
      <defs>
        <pattern id={id} width={PATTERN_TILE} height={PATTERN_TILE} patternUnits="userSpaceOnUse">
          <image href={safeImageSrc(src)} width={PATTERN_TILE} height={PATTERN_TILE} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

interface IllustratedBarsProps {
  storeName: string;
  logoSrc: string | undefined;
  logoImage: StorefrontLogoImage;
  homeHref: string;
  menu: readonly StorefrontMenuItem[];
  search: ReactNode;
  cart: ReactNode;
  accountHref: string;
  accountLabel: string;
  renderLink: StorefrontRenderLink;
  navLabel: string;
  menuLabel: string;
  topBarText: string;
  instagramHref: string | undefined;
  whatsappHref: string | undefined;
  patternImageSrc: string | undefined;
  surface: StorefrontHeaderSurface;
  shortcuts: readonly StorefrontShortcut[];
}

function IllustratedBars(props: IllustratedBarsProps) {
  const { renderLink, accountHref, accountLabel, shortcuts } = props;
  const account = (surface: 'primary' | 'secondary') =>
    renderLink({
      href: accountHref,
      className: storefrontAccountPillVariants({ surface }),
      children: (
        <>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-primary-soft text-primary-soft-foreground"
          >
            <UserRoundPlus className="size-4" />
          </span>
          {accountLabel}
        </>
      ),
    });

  return (
    <>
      <div className="relative z-10 bg-primary-soft text-primary-soft-foreground">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-1.5 md:grid md:grid-cols-3 md:px-6">
          <div className="hidden md:flex">{account('primary')}</div>
          <p className="text-body-lg font-semibold md:text-center">{props.topBarText}</p>
          <div className="flex justify-end gap-2">
            {props.instagramHref ? (
              <a href={props.instagramHref} aria-label="Instagram" className={STRIP_ICON}>
                <InstagramIcon />
              </a>
            ) : null}
            {props.whatsappHref ? (
              <a href={props.whatsappHref} aria-label="WhatsApp" className={STRIP_ICON}>
                <MessageCircle aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
        <DecorativeEdge
          variant="scallop"
          className="absolute inset-x-0 top-full text-primary-soft"
        />
      </div>
      <div
        data-surface={props.surface}
        className={storefrontIllustratedLogoRowVariants({ surface: props.surface })}
      >
        {props.patternImageSrc ? <PatternTiles src={props.patternImageSrc} /> : null}
        <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-4 pt-7 pb-4 md:gap-6 md:px-6 md:pt-10 md:pb-6 lg:grid-cols-3">
          {props.search}
          {renderLink({
            href: props.homeHref,
            className: storefrontIllustratedLogoVariants({
              surface: props.patternImageSrc && !props.logoSrc ? 'pattern' : 'plain',
            }),
            children: props.logoSrc ? (
              <LogoImage
                {...props.logoImage}
                src={props.logoSrc}
                alt={props.storeName}
                heightRem={[7, 10]}
              />
            ) : (
              props.storeName
            ),
          })}
          {shortcuts.length > 0 ? (
            <ul className="flex justify-center gap-2 md:gap-3 lg:justify-end">
              {shortcuts.slice(0, 3).map(({ href, label, imageSrc, imageSrcSet }, index) => (
                <li
                  key={`${href} ${label}`}
                  className="max-w-24 min-w-0 flex-1 lg:w-28 lg:max-w-none lg:flex-none"
                >
                  {renderLink({
                    href: safeUrl(href) ?? '#',
                    className: storefrontShortcutLinkVariants(),
                    children: (
                      <>
                        <img
                          src={safeImageSrc(imageSrc)}
                          srcSet={safeSrcSet(imageSrcSet)}
                          sizes={imageSrcSet ? SHORTCUT_SIZES : undefined}
                          alt=""
                          decoding="async"
                          fetchPriority="low"
                        />
                        <span
                          className={storefrontShortcutLabelVariants({
                            tone: SHORTCUT_TONES[index],
                          })}
                        >
                          {label}
                        </span>
                      </>
                    ),
                  })}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className={storefrontIllustratedBarVariants()}>
        <div className="mx-auto flex min-h-14 w-full max-w-6xl items-center gap-2 px-4 py-1.5 md:px-6">
          <MobileMenu
            menu={props.menu}
            renderLink={renderLink}
            navLabel={props.navLabel}
            menuLabel={props.menuLabel}
            triggerClassName="rounded-md bg-primary-soft text-primary-soft-foreground focus-visible:outline-secondary-foreground"
          />
          <div className="flex md:hidden">{account('secondary')}</div>
          <DesktopNav
            menu={props.menu}
            renderLink={renderLink}
            label={props.navLabel}
            centered
            className="md:flex-1"
            listClassName={storefrontIllustratedNavListVariants()}
            linkClassName={storefrontIllustratedNavLinkVariants()}
          />
          <div className="ml-auto">{props.cart}</div>
        </div>
      </div>
    </>
  );
}

/** Store header with four styles; menus open on `<details>`, so the server-rendered page works without JS. */
export function StorefrontHeader({
  className,
  variant = 'classic',
  storeName,
  logoSrc,
  logoSrcSet,
  logoWidth,
  logoHeight,
  logoSizes,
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
  accountLabel,
  cartLabel = 'Carrinho',
  skipLinkLabel = 'Pular para o conteúdo',
  contentId = 'conteudo',
  topBarText = 'Bem-vindo(a)',
  instagramHref,
  whatsappHref,
  patternImageSrc,
  surface = 'background',
  shortcuts = [],
  ...props
}: StorefrontHeaderProps) {
  const illustrated = variant === 'illustrated';
  const logoImage = { logoSrcSet, logoWidth, logoHeight, logoSizes };
  const account = accountLabel ?? (illustrated ? 'Faça login ou Cadastre-se' : 'Entrar');
  const cart = (cartClassName?: string) => (
    <CartLink
      href={cartHref}
      label={cartLabel}
      count={cartCount}
      renderLink={renderLink}
      className={cartClassName}
    />
  );
  const search = (formClassName: string) =>
    searchHref === undefined ? null : (
      <SearchForm
        action={searchHref}
        onSubmit={onSearchSubmit}
        label={searchLabel}
        buttonLabel={searchButtonLabel}
        pill={illustrated}
        className={formClassName}
      />
    );
  const skipLink = (
    <a href={`#${contentId}`} className={skipLinkVariants()}>
      {skipLinkLabel}
    </a>
  );

  if (variant === 'illustrated') {
    return (
      <header
        data-slot="storefront-header"
        data-variant={variant}
        className={cn(storefrontHeaderVariants(), 'border-b-0', className)}
        {...props}
      >
        {skipLink}
        <IllustratedBars
          storeName={storeName}
          logoSrc={logoSrc}
          logoImage={logoImage}
          homeHref={homeHref}
          menu={menu}
          search={
            // The empty cell keeps the logo in the middle column.
            search(
              'relative flex w-full items-center md:mx-auto md:max-w-md lg:mx-0 lg:max-w-sm'
            ) ?? <div className="hidden lg:block" />
          }
          cart={cart('text-secondary-foreground focus-visible:outline-secondary-foreground')}
          accountHref={accountHref}
          accountLabel={account}
          renderLink={renderLink}
          navLabel={navLabel}
          menuLabel={menuLabel}
          topBarText={topBarText}
          instagramHref={instagramHref}
          whatsappHref={whatsappHref}
          patternImageSrc={patternImageSrc}
          surface={surface}
          shortcuts={shortcuts}
        />
      </header>
    );
  }

  return (
    <header
      data-slot="storefront-header"
      data-variant={variant}
      className={cn(storefrontHeaderVariants(), className)}
      {...props}
    >
      {skipLink}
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
              children: account,
            })}
          </div>
        </div>
      ) : null}
      <div className={storefrontHeaderBarVariants({ variant })}>
        <MobileMenu menu={menu} renderLink={renderLink} navLabel={navLabel} menuLabel={menuLabel} />
        {renderLink({
          href: homeHref,
          className: storefrontHomeLinkVariants({ variant }),
          children: logoSrc ? (
            <LogoImage {...logoImage} src={logoSrc} alt={storeName} heightRem={[2.5, 3]} />
          ) : (
            storeName
          ),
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
          search(storefrontSearchVariants({ variant }))
        )}
        <div className={storefrontActionsVariants({ variant })}>
          {variant === 'minimal' && searchHref !== undefined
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
            'aria-label': account,
            children: <UserRound aria-hidden="true" className="size-5" />,
          })}
          {cart()}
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
