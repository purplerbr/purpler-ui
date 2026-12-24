import {
  Mail,
  MessageCircle,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  UserRoundPlus,
} from 'lucide-react';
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
  storefrontStitchedBadgeVariants,
  storefrontStitchedNavLinkVariants,
  storefrontStitchedRingVariants,
  storefrontStitchedSeamVariants,
  storefrontStitchedSocialVariants,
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

/** A link of a menu group, such as a category; `links` are its subcategories, one level only. */
export interface StorefrontGroupLink extends StorefrontLink {
  links?: readonly StorefrontLink[];
}

/** A menu entry is a link or a group, such as "Loja" with the categories. */
export type StorefrontMenuItem =
  | (StorefrontLink & { links?: never })
  | { label: string; href?: never; links: readonly StorefrontGroupLink[] };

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
    /** `illustrated`: dashed shortcut labels; `false` makes them solid. */
    buttonStitching?: boolean | undefined;
    /** `illustrated` and `stitched`: dotted seams of the menu band. */
    headerStitching?: boolean | undefined;
    /** `stitched`: logo for the colored band below `md`, without the white pill; needs `logoSrc`. */
    secondaryLogoSrc?: string | undefined;
    /** Responsive extras of `secondaryLogoSrc`, as the `logo*` props are for `logoSrc`. */
    secondaryLogoImage?: StorefrontLogoImage | undefined;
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
    /** Names the arrow of a category with subcategories, before the category name. */
    subcategoriesLabel?: string;
    searchLabel?: string;
    searchButtonLabel?: string;
    /** Text of the account link: "Entrar" ("Faça login ou Cadastre-se" in `illustrated`), or the name once signed in. */
    accountLabel?: string;
    cartLabel?: string;
    skipLinkLabel?: string;
    contentId?: string;
    /** `illustrated`: text in the middle of the top strip. */
    topBarText?: string;
    /** `illustrated` and `stitched`: profile links, built by the app; each icon shows only when given. */
    instagramHref?: string;
    whatsappHref?: string;
    /** `stitched`: the other profile links. */
    facebookHref?: string;
    youtubeHref?: string;
    pinterestHref?: string;
    tiktokHref?: string;
    /** `stitched`: sign-up pill; leave it out once the buyer is signed in. */
    registerHref?: string;
    registerLabel?: string;
    /** `stitched`: store e-mail, shown as a `mailto:` link. */
    contactEmail?: string;
    /** `stitched`: decorative art beside the store name. */
    mascotImageSrc?: string;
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
  subcategoriesLabel,
}: {
  links: readonly StorefrontGroupLink[];
  subcategoriesLabel: string;
  renderLink: StorefrontRenderLink;
  layout: 'bar' | 'sheet';
  className?: string | undefined;
}) {
  return links.map(({ href, label, current, links: children }) => {
    const base = marketingNavLinkVariants({ layout });
    const link = renderLink({
      href,
      // tailwind-merge would drop text-small from the sheet layout, so merge only for a caller class.
      className: className ? cn(base, className) : base,
      'aria-current': current ? 'page' : undefined,
      onClick: closeMenus,
      children: label,
    });
    if (!children?.length) return <li key={href}>{link}</li>;
    return (
      <li key={href} className="relative">
        <div className="pr-11">{link}</div>
        <AccordionItem className="border-b-0" onKeyDown={closeOnEscape}>
          <AccordionTrigger
            aria-label={`${subcategoriesLabel} ${label}`}
            className={cn(
              base,
              className,
              'absolute top-0 right-0 size-11 items-center justify-center px-0 py-0',
              // Inset: the stitched sheet reaches the screen edge and would clip an outer ring.
              '[&>svg]:mt-0 [&>svg]:text-current focus-visible:-outline-offset-2'
            )}
          />
          <AccordionContent className="pb-0">
            <ul className="pl-4">
              <MenuLinks
                subcategoriesLabel={subcategoriesLabel}
                // Dropping `links` here keeps the menu at two levels.
                links={children.map((child) => ({ ...child, links: [] }))}
                renderLink={renderLink}
                layout="sheet"
                className={className}
              />
            </ul>
          </AccordionContent>
        </AccordionItem>
      </li>
    );
  });
}

function DesktopNav({
  menu,
  renderLink,
  label,
  subcategoriesLabel,
  centered,
  className,
  listClassName,
  linkClassName,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  label: string;
  subcategoriesLabel: string;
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
          item.links ? (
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
                    <MenuLinks
                      links={item.links}
                      renderLink={renderLink}
                      layout="sheet"
                      subcategoriesLabel={subcategoriesLabel}
                    />
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </li>
          ) : (
            <MenuLinks
              subcategoriesLabel={subcategoriesLabel}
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
  subcategoriesLabel,
  triggerClassName,
  className,
  panelClassName,
  listClassName,
  linkClassName,
  groupClassName,
}: {
  menu: readonly StorefrontMenuItem[];
  renderLink: StorefrontRenderLink;
  navLabel: string;
  menuLabel: string;
  subcategoriesLabel: string;
  triggerClassName?: string;
  className?: string;
  panelClassName?: string;
  listClassName?: string;
  linkClassName?: string;
  groupClassName?: string;
}) {
  return (
    <AccordionItem className={cn('border-b-0 md:hidden', className)} onKeyDown={closeOnEscape}>
      <AccordionTrigger
        className={cn(
          'min-w-11 items-center justify-center py-0 [&>svg:last-child]:hidden',
          triggerClassName
        )}
      >
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">{menuLabel}</span>
      </AccordionTrigger>
      <AccordionContent className={cn(storefrontMenuPanelVariants(), panelClassName)}>
        <nav aria-label={navLabel}>
          <ul className={cn('grid', listClassName)}>
            {menu.map((item) =>
              item.links ? (
                <li key={item.label}>
                  <p
                    className={cn(
                      'px-4 pt-2 text-small font-semibold text-foreground',
                      groupClassName
                    )}
                  >
                    {item.label}
                  </p>
                  <ul className="pl-4">
                    <MenuLinks
                      subcategoriesLabel={subcategoriesLabel}
                      links={item.links}
                      renderLink={renderLink}
                      layout="sheet"
                      className={linkClassName}
                    />
                  </ul>
                </li>
              ) : (
                <MenuLinks
                  subcategoriesLabel={subcategoriesLabel}
                  key={item.href}
                  links={[item]}
                  renderLink={renderLink}
                  layout="sheet"
                  className={linkClassName}
                />
              )
            )}
          </ul>
        </nav>
      </AccordionContent>
    </AccordionItem>
  );
}

const ICON_LINK = cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'relative size-11');

const toCartName = (label: string, count: number | undefined) =>
  count === undefined ? label : `${label}, ${String(count)} ${count === 1 ? 'item' : 'itens'}`;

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
  return renderLink({
    href,
    className: cn(ICON_LINK, className),
    'aria-label': toCartName(label, count),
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

const SEARCH_LOOKS = {
  plain: { input: 'min-w-0 flex-1', button: 'size-11' },
  pill: {
    input: 'h-12 min-w-0 flex-1 rounded-full ps-5 pe-12 shadow-sm focus-visible:-outline-offset-2',
    button: 'absolute end-0.5 size-11 rounded-full focus-visible:-outline-offset-2',
  },
  ringed: {
    input:
      'h-full min-w-0 flex-1 rounded-full border-0 bg-transparent ps-5 text-secondary-foreground placeholder:text-secondary-foreground focus-visible:-outline-offset-2 focus-visible:outline-secondary-foreground',
    button: 'size-11 shrink-0 rounded-full focus-visible:-outline-offset-2',
  },
} as const;

// The pill keeps its focus outlines inside the field: the ring is not AA on every logo row surface.
function SearchForm({
  action,
  onSubmit,
  label,
  buttonLabel,
  look = 'plain',
  className,
}: {
  action: string;
  onSubmit: SubmitEventHandler<HTMLFormElement> | undefined;
  label: string;
  buttonLabel: string;
  look?: keyof typeof SEARCH_LOOKS;
  className: string;
}) {
  return (
    <form role="search" action={action} method="get" onSubmit={onSubmit} className={className}>
      <Input
        type="search"
        name="q"
        aria-label={label}
        placeholder={label}
        className={SEARCH_LOOKS[look].input}
      />
      <Button type="submit" variant="ghost" size="icon" className={SEARCH_LOOKS[look].button}>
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

function BrandIcon({ children, filled = false }: { children: ReactNode; filled?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

// Display order of the profile icons of the `stitched` header and the `wave` footer.
export const SOCIAL_NETWORKS = [
  {
    key: 'facebookHref',
    label: 'Facebook',
    icon: (
      <BrandIcon filled>
        <path d="M14 8.5h3V4.8h-3a4 4 0 0 0-4 4v2.7H7.3v3.7H10V21h3.8v-5.8h2.8l.6-3.7h-3.4V9.2c0-.5.2-.7.2-.7z" />
      </BrandIcon>
    ),
  },
  { key: 'instagramHref', label: 'Instagram', icon: <InstagramIcon /> },
  {
    key: 'youtubeHref',
    label: 'YouTube',
    icon: (
      <BrandIcon filled>
        <path
          fillRule="evenodd"
          d="M6 5.5h12a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4zm4 3.5v6l5.5-3z"
        />
      </BrandIcon>
    ),
  },
  {
    key: 'pinterestHref',
    label: 'Pinterest',
    icon: (
      <BrandIcon>
        <path d="M8.5 21l3.3-12M7.5 13C5 9 7.5 3.5 12.5 3.5c4 0 6.5 2.8 5.8 6.5-.8 4.5-5 5.8-7.6 3.5" />
      </BrandIcon>
    ),
  },
  {
    key: 'tiktokHref',
    label: 'TikTok',
    icon: (
      <BrandIcon>
        <path d="M13.5 3.5v12a4 4 0 1 1-4-4M13.5 4c.5 3 2.5 5 5.5 5" />
      </BrandIcon>
    ),
  },
  { key: 'whatsappHref', label: 'WhatsApp', icon: <MessageCircle aria-hidden="true" /> },
] as const;

export type SocialHrefs = Partial<
  Record<(typeof SOCIAL_NETWORKS)[number]['key'], string | undefined>
>;

// Encoded so an address cannot add `?bcc=` or other headers to the mailto link.
const mailtoHref = (email: string) => `mailto:${encodeURIComponent(email).replace('%40', '@')}`;

function StitchedContact({ email, hrefs }: { email: string | undefined; hrefs: SocialHrefs }) {
  const networks = SOCIAL_NETWORKS.filter(({ key }) => hrefs[key]);
  if (!email && networks.length === 0) return null;
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-x-4 gap-y-0.5 px-4 py-2.5 md:flex-row md:flex-wrap md:px-6 md:pt-4 md:pb-0">
      {email ? (
        <a
          href={mailtoHref(email)}
          className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-small wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:gap-3 md:text-body"
        >
          <Mail aria-hidden="true" className="size-6 shrink-0 text-primary-soft md:size-10" />
          {email}
        </a>
      ) : null}
      {networks.length > 0 ? (
        <ul className="flex flex-wrap justify-center gap-2 md:ml-auto md:gap-2.5">
          {networks.map(({ key, label, icon }) => (
            <li key={key}>
              <a
                href={hrefs[key]}
                aria-label={label}
                className={storefrontStitchedSocialVariants()}
              >
                {icon}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

interface StitchedBarsProps {
  headerStitching: boolean;
  storeName: string;
  logoSrc: string | undefined;
  logoImage: StorefrontLogoImage;
  secondaryLogoSrc: string | undefined;
  secondaryLogoImage: StorefrontLogoImage | undefined;
  homeHref: string;
  menu: readonly StorefrontMenuItem[];
  search: ReactNode;
  cart: ReactNode;
  cartHref: string;
  cartName: string;
  cartCount: number | undefined;
  accountHref: string;
  accountLabel: string;
  registerHref: string | undefined;
  registerLabel: string;
  contactEmail: string | undefined;
  mascotImageSrc: string | undefined;
  socialHrefs: SocialHrefs;
  renderLink: StorefrontRenderLink;
  navLabel: string;
  menuLabel: string;
  subcategoriesLabel: string;
}

// Set by the store theme (`titleSize`); 1 when the merchant did not pick one.
const STORE_NAME_SCALE = '[zoom:var(--store-title-scale,1)]';

const STITCHED_PILL = cn(
  storefrontStitchedRingVariants(),
  'inline-flex min-w-0 px-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:px-7'
);

// One grid: below `md` the menu, logo and cart share the band; from `xl` the name sits over the actions.
function StitchedBars(props: StitchedBarsProps) {
  const { renderLink, logoSrc, storeName, registerHref, mascotImageSrc } = props;
  const phoneLogo =
    logoSrc && props.secondaryLogoSrc
      ? { ...props.secondaryLogoImage, src: props.secondaryLogoSrc }
      : undefined;
  const seam = cn(storefrontStitchedSeamVariants(), !props.headerStitching && 'border-transparent');
  return (
    <>
      <StitchedContact email={props.contactEmail} hrefs={props.socialHrefs} />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[3rem_1fr_1fr_3rem] items-center gap-x-2 gap-y-2.5 px-4 pb-3.5 md:grid-cols-[9rem_1fr_9rem] md:gap-x-8 md:px-6 md:pt-2 md:pb-6 xl:grid-cols-[13rem_1fr_11rem]">
        <div
          aria-hidden="true"
          className="col-span-full row-start-1 -mx-4 self-stretch bg-primary-soft py-1.5 md:hidden"
        >
          <div className={cn(seam, 'h-full')} />
        </div>
        <MobileMenu
          subcategoriesLabel={props.subcategoriesLabel}
          menu={props.menu}
          renderLink={renderLink}
          navLabel={props.navLabel}
          menuLabel={props.menuLabel}
          className="z-20 col-start-1 row-start-1"
          triggerClassName="text-primary-soft-foreground focus-visible:outline-primary-soft-foreground"
          // `top-auto` keeps the panel right under the band, not under the whole header.
          panelClassName="top-auto mt-6 border-b-0 bg-primary-soft px-0 py-2"
          listClassName={cn(seam, 'py-1')}
          linkClassName={cn(storefrontStitchedNavLinkVariants(), 'px-4')}
          groupClassName="text-primary-soft-foreground"
        />
        {renderLink({
          href: props.homeHref,
          className: cn(
            'z-10 col-span-2 col-start-2 row-start-1 my-3 inline-flex min-h-11 min-w-11 items-center justify-center justify-self-center rounded-full bg-background px-4 py-1.5 text-center font-display text-body-lg font-bold wrap-anywhere text-foreground',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:col-span-1 md:my-0 md:bg-transparent md:p-0',
            logoSrc
              ? 'md:col-start-1 xl:row-span-2 [&_img]:h-14 [&_img]:w-auto [&_img]:max-w-full [&_img]:object-contain md:[&_img]:h-28 xl:[&_img]:h-40'
              : cn('md:col-start-2 md:text-title-1', STORE_NAME_SCALE),
            phoneLogo &&
              'max-md:my-1.5 max-md:rounded-md max-md:bg-transparent max-md:p-0 max-md:focus-visible:outline-primary-soft-foreground max-md:[&_img]:h-20'
          ),
          children: logoSrc ? (
            <LogoImage
              {...props.logoImage}
              src={logoSrc}
              alt={storeName}
              heightRem={[phoneLogo ? 5 : 3.5, 10]}
              phone={phoneLogo}
            />
          ) : (
            storeName
          ),
        })}
        <div className="col-span-full row-start-2 flex items-center justify-center gap-1 md:contents">
          {logoSrc ? (
            <p
              className={cn(
                'min-w-0 text-center font-display text-title-2 wrap-break-word md:col-start-2 md:row-start-1 md:text-title-1 xl:self-end',
                STORE_NAME_SCALE
              )}
            >
              {storeName}
            </p>
          ) : null}
          {mascotImageSrc
            ? renderLink({
                href: props.cartHref,
                'aria-label': props.cartName,
                className:
                  'relative z-10 w-20 shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:col-start-3 md:row-start-1 md:w-full md:justify-self-center xl:row-span-2',
                children: (
                  <>
                    <img
                      src={safeImageSrc(mascotImageSrc)}
                      alt=""
                      decoding="async"
                      fetchPriority="low"
                      className="w-full object-contain md:max-h-40 xl:max-h-52"
                    />
                    {props.cartCount ? (
                      <span aria-hidden="true" className={storefrontStitchedBadgeVariants()}>
                        {props.cartCount}
                      </span>
                    ) : null}
                  </>
                ),
              })
            : null}
        </div>
        <div className="contents md:col-span-full md:row-start-2 md:flex md:flex-wrap md:items-center md:justify-center md:gap-3.5 xl:col-span-1 xl:col-start-2 xl:self-start">
          {props.search}
          {registerHref === undefined
            ? null
            : renderLink({
                href: registerHref,
                className: cn(STITCHED_PILL, 'col-span-2 col-start-1 row-start-4'),
                children: props.registerLabel,
              })}
          {renderLink({
            href: props.accountHref,
            className: cn(
              STITCHED_PILL,
              'row-start-4 md:max-w-52',
              registerHref === undefined ? 'col-span-full' : 'col-span-2 col-start-3'
            ),
            children: <span className="truncate">{props.accountLabel}</span>,
          })}
          {mascotImageSrc ? null : props.cart}
        </div>
      </div>
      <div className="hidden bg-primary-soft py-2 md:block">
        <div className={seam}>
          <DesktopNav
            subcategoriesLabel={props.subcategoriesLabel}
            menu={props.menu}
            renderLink={renderLink}
            label={props.navLabel}
            centered
            className="mx-auto w-full max-w-6xl px-4 py-0.5 md:px-6"
            listClassName="gap-x-3 lg:justify-between lg:gap-x-1"
            linkClassName={storefrontStitchedNavLinkVariants()}
          />
        </div>
      </div>
    </>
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
  buttonStitching: boolean;
  headerStitching: boolean;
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
  subcategoriesLabel: string;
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
            className: cn(
              storefrontIllustratedLogoVariants({
                surface: props.patternImageSrc && !props.logoSrc ? 'pattern' : 'plain',
              }),
              !props.logoSrc && STORE_NAME_SCALE
            ),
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
                          className={cn(
                            storefrontShortcutLabelVariants({ tone: SHORTCUT_TONES[index] }),
                            !props.buttonStitching && 'border-transparent'
                          )}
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
      <div
        className={cn(
          storefrontIllustratedBarVariants(),
          !props.headerStitching && 'border-transparent'
        )}
      >
        <div className="mx-auto flex min-h-14 w-full max-w-6xl items-center gap-2 px-4 py-1.5 md:px-6">
          <MobileMenu
            subcategoriesLabel={props.subcategoriesLabel}
            menu={props.menu}
            renderLink={renderLink}
            navLabel={props.navLabel}
            menuLabel={props.menuLabel}
            triggerClassName="rounded-md bg-primary-soft text-primary-soft-foreground focus-visible:outline-secondary-foreground"
          />
          <div className="flex md:hidden">{account('secondary')}</div>
          <DesktopNav
            subcategoriesLabel={props.subcategoriesLabel}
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

const SEARCH_LOOKS_BY_VARIANT: Record<StorefrontHeaderVariant, keyof typeof SEARCH_LOOKS> = {
  classic: 'plain',
  centered: 'plain',
  minimal: 'plain',
  illustrated: 'pill',
  stitched: 'ringed',
};

/** Store header with five styles; menus open on `<details>`, so the server-rendered page works without JS. */
export function StorefrontHeader({
  className,
  variant = 'classic',
  storeName,
  logoSrc,
  logoSrcSet,
  logoWidth,
  logoHeight,
  logoSizes,
  secondaryLogoSrc,
  secondaryLogoImage,
  buttonStitching = true,
  headerStitching = true,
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
  subcategoriesLabel = 'Ver subcategorias de',
  searchLabel = 'Pesquisar produtos',
  searchButtonLabel = 'Buscar',
  accountLabel,
  cartLabel = 'Carrinho',
  skipLinkLabel = 'Pular para o conteúdo',
  contentId = 'conteudo',
  topBarText = 'Bem-vindo(a)',
  instagramHref,
  whatsappHref,
  facebookHref,
  youtubeHref,
  pinterestHref,
  tiktokHref,
  registerHref,
  registerLabel = 'Cadastre-se',
  contactEmail,
  mascotImageSrc,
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
        look={SEARCH_LOOKS_BY_VARIANT[variant]}
        className={formClassName}
      />
    );
  const skipLink = (
    <a href={`#${contentId}`} className={skipLinkVariants()}>
      {skipLinkLabel}
    </a>
  );

  if (variant === 'stitched') {
    return (
      <header
        data-slot="storefront-header"
        data-variant={variant}
        className={cn(storefrontHeaderVariants(), 'border-b-0', className)}
        {...props}
      >
        {skipLink}
        <StitchedBars
          headerStitching={headerStitching}
          storeName={storeName}
          logoSrc={logoSrc}
          logoImage={logoImage}
          secondaryLogoSrc={secondaryLogoSrc}
          secondaryLogoImage={secondaryLogoImage}
          homeHref={homeHref}
          menu={menu}
          search={search(
            cn(
              storefrontStitchedRingVariants(),
              'col-span-full row-start-3 flex min-w-0 pe-0.5 md:max-w-md md:min-w-56 md:flex-1'
            )
          )}
          cart={cart(
            cn(
              'z-10 col-start-4 row-start-1 justify-self-end text-primary-soft-foreground focus-visible:outline-primary-soft-foreground',
              'md:size-16 md:shrink-0 md:rounded-full md:border-6 md:border-primary-soft md:bg-secondary md:text-secondary-foreground md:focus-visible:outline-foreground'
            )
          )}
          cartHref={cartHref}
          cartName={toCartName(cartLabel, cartCount)}
          cartCount={cartCount}
          accountHref={accountHref}
          accountLabel={account}
          registerHref={registerHref}
          registerLabel={registerLabel}
          contactEmail={contactEmail}
          mascotImageSrc={mascotImageSrc}
          socialHrefs={{
            facebookHref,
            instagramHref,
            youtubeHref,
            pinterestHref,
            tiktokHref,
            whatsappHref,
          }}
          renderLink={renderLink}
          navLabel={navLabel}
          menuLabel={menuLabel}
          subcategoriesLabel={subcategoriesLabel}
        />
      </header>
    );
  }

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
          buttonStitching={buttonStitching}
          headerStitching={headerStitching}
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
          subcategoriesLabel={subcategoriesLabel}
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
        <MobileMenu
          menu={menu}
          renderLink={renderLink}
          navLabel={navLabel}
          menuLabel={menuLabel}
          subcategoriesLabel={subcategoriesLabel}
        />
        {renderLink({
          href: homeHref,
          className: cn(storefrontHomeLinkVariants({ variant }), !logoSrc && STORE_NAME_SCALE),
          children: logoSrc ? (
            <LogoImage {...logoImage} src={logoSrc} alt={storeName} heightRem={[2.5, 3]} />
          ) : (
            storeName
          ),
        })}
        {variant === 'minimal' ? (
          <DesktopNav
            subcategoriesLabel={subcategoriesLabel}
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
              subcategoriesLabel={subcategoriesLabel}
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
