import type { ComponentProps, ReactElement } from 'react';

export type LinkRenderProps = Omit<ComponentProps<'a'>, 'href'> & { href: string };
/** Lets the app use its router's link; spread every prop onto it. */
export type RenderLink = (props: LinkRenderProps) => ReactElement;

export const renderAnchor: RenderLink = ({ children, ...props }) => <a {...props}>{children}</a>;
