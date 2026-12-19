import { ArrowRight, MessageCircle } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { DecorativeEdge } from '../../atoms/DecorativeEdge/DecorativeEdge';
import { Logo } from '../../atoms/Logo/Logo';
import { cn } from '../../utils/cn';
import {
  InstagramIcon,
  renderStorefrontAnchor,
  type StorefrontLink,
  type StorefrontRenderLink,
} from '../StorefrontHeader/StorefrontHeader';
import { storefrontSocialIconVariants } from '../StorefrontHeader/StorefrontHeader.variants';
import { LogoImage, type StorefrontLogoImage } from '../StorefrontHeader/storefrontImage';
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

export type StorefrontFooterProps = ComponentProps<'footer'> &
  StorefrontLogoImage & {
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
    /** `wave`: profile links, built by the app; each round button shows only when given. */
    instagramHref?: string;
    whatsappHref?: string;
  };

// Fixed in the lib, never a prop, and with nothing that names the store (security review).
const PURPLER_HREF = 'https://purpler.com.br';

/** "Feito com Purpler" in a full-width white band under every footer; it opens in the same tab. */
function PurplerCredit() {
  return (
    <p
      data-slot="purpler-credit"
      className="flex w-full justify-center bg-credit-surface px-4 text-credit-foreground md:px-6"
    >
      <a
        href={PURPLER_HREF}
        className={cn(
          storefrontFooterLinkVariants(),
          'gap-1.5 text-caption focus-visible:outline-credit-foreground'
        )}
      >
        Feito com <Logo tone="credit" className="h-4" aria-label="Purpler" />
      </a>
    </p>
  );
}

const SOCIAL_BUTTON = cn(
  storefrontSocialIconVariants(),
  'rounded-full bg-foreground text-background focus-visible:outline-secondary-foreground'
);

function LinkList({
  links,
  renderLink,
  inline,
  marker = false,
}: {
  links: readonly StorefrontLink[];
  renderLink?: StorefrontRenderLink;
  inline: boolean;
  /** `wave`: an arrow before each link. */
  marker?: boolean;
}) {
  const className = marker
    ? cn(storefrontFooterLinkVariants(), 'gap-2')
    : storefrontFooterLinkVariants();
  const content = (label: string): ReactNode =>
    marker ? (
      <>
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-primary" />
        {label}
      </>
    ) : (
      label
    );
  return (
    <ul className={inline ? 'flex flex-wrap justify-center gap-x-6' : 'grid'}>
      {links.map(({ href, label, current }) => (
        <li key={href}>
          {renderLink ? (
            renderLink({
              href,
              className,
              'aria-current': current ? 'page' : undefined,
              children: content(label),
            })
          ) : (
            <a href={href} className={className}>
              {content(label)}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

interface WaveContentProps {
  storeName: string;
  logoSrc: string | undefined;
  logoImage: StorefrontLogoImage;
  homeHref: string;
  columns: readonly StorefrontFooterColumn[];
  socialLinks: readonly StorefrontLink[];
  socialTitle: string;
  renderLink: StorefrontRenderLink;
  navLabel: string;
  instagramHref: string | undefined;
  whatsappHref: string | undefined;
}

function WaveContent(props: WaveContentProps) {
  const { instagramHref, whatsappHref, socialLinks } = props;
  return (
    <div className={storefrontFooterInnerVariants({ variant: 'wave' })}>
      {props.renderLink({
        href: props.homeHref,
        className: cn(
          storefrontFooterLinkVariants(),
          'w-fit font-display text-title-2 font-bold md:self-center [&_img]:h-28 [&_img]:w-auto md:[&_img]:h-36'
        ),
        children: props.logoSrc ? (
          <LogoImage
            {...props.logoImage}
            src={props.logoSrc}
            alt={props.storeName}
            heightRem={[7, 9]}
            lazy
          />
        ) : (
          props.storeName
        ),
      })}
      <nav aria-label={props.navLabel} className="grid gap-8 sm:grid-cols-2 md:col-span-2">
        {props.columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-body-lg font-semibold">{column.title}</h2>
            <LinkList links={column.links} renderLink={props.renderLink} inline={false} marker />
          </div>
        ))}
      </nav>
      {instagramHref || whatsappHref || socialLinks.length > 0 ? (
        <div className="grid content-start justify-items-start gap-3 md:justify-items-center">
          <h2 className="text-body-lg font-semibold">{props.socialTitle}</h2>
          <div className="flex gap-2">
            {instagramHref ? (
              <a href={instagramHref} aria-label="Instagram" className={SOCIAL_BUTTON}>
                <InstagramIcon />
              </a>
            ) : null}
            {whatsappHref ? (
              <a href={whatsappHref} aria-label="WhatsApp" className={SOCIAL_BUTTON}>
                <MessageCircle aria-hidden="true" />
              </a>
            ) : null}
          </div>
          {socialLinks.length > 0 ? <LinkList links={socialLinks} inline={false} /> : null}
        </div>
      ) : null}
    </div>
  );
}

/** Store footer with four styles, all from props and readable without JS.
 * Every style ends with the “Feito com Purpler” credit on a white band the store theme never changes (user rule). */
export function StorefrontFooter({
  className,
  variant = 'columns',
  storeName,
  logoSrc,
  logoSrcSet,
  logoWidth,
  logoHeight,
  logoSizes,
  homeHref,
  columns,
  socialLinks = [],
  socialTitle = 'Redes',
  note,
  renderLink = renderStorefrontAnchor,
  navLabel = 'Rodapé',
  instagramHref,
  whatsappHref,
  ...props
}: StorefrontFooterProps) {
  const logoImage = { logoSrcSet, logoWidth, logoHeight, logoSizes };
  const pages = columns.flatMap((column) => column.links);

  if (variant === 'wave') {
    // The wave sits in the flow above the colored block, so it never covers the content before it.
    return (
      <footer
        data-slot="storefront-footer"
        data-variant={variant}
        className={cn(storefrontFooterVariants(), 'border-t-0 bg-transparent', className)}
        {...props}
      >
        <DecorativeEdge variant="wave" className="text-secondary" />
        <div className="bg-secondary">
          <WaveContent
            storeName={storeName}
            logoSrc={logoSrc}
            logoImage={logoImage}
            homeHref={homeHref}
            columns={columns}
            socialLinks={socialLinks}
            socialTitle={socialTitle}
            renderLink={renderLink}
            navLabel={navLabel}
            instagramHref={instagramHref}
            whatsappHref={whatsappHref}
          />
          {note ? (
            <p className="bg-accent px-4 py-2 text-center text-small text-accent-foreground uppercase">
              {note}
            </p>
          ) : null}
        </div>
        <PurplerCredit />
      </footer>
    );
  }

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
              children: logoSrc ? (
                <LogoImage {...logoImage} src={logoSrc} alt={storeName} heightRem={[3, 3]} lazy />
              ) : (
                storeName
              ),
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
      <PurplerCredit />
    </footer>
  );
}
