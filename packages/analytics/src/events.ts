/** Something on sale, such as a plan; the price is in integer cents (BRL). */
export interface AnalyticsItem {
  id: string;
  name: string;
  priceCents: number;
  /** 1 when left out. */
  quantity?: number;
}

interface Cart {
  items: readonly AnalyticsItem[];
  /** Sent as the event value, as given. */
  valueCents: number;
}

/** The single event map: each event, its parameters, and below how it reaches GA4 and the Pixel. */
export interface AnalyticsEvents {
  page_view: { title: string };
  view_item_list: { listId: string; listName: string; items: readonly AnalyticsItem[] };
  select_item: { listId: string; item: AnalyticsItem };
  view_item: { item: AnalyticsItem };
  search: { term: string };
  add_to_cart: { item: AnalyticsItem };
  remove_from_cart: { item: AnalyticsItem };
  view_cart: Cart;
  begin_checkout: Cart;
  add_shipping_info: Cart & { shippingTier: string };
  add_payment_info: Cart & { paymentType: string };
  purchase: Cart & { orderId: string; shippingCents: number; couponCode?: string };
  sign_up: { method: string };
  login: { method: string };
  generate_lead: { location: string };
  contact: { method: 'whatsapp' };
  faq_open: { question: string };
}

export type AnalyticsEventName = keyof AnalyticsEvents;

export type Ga4Call = readonly [event: string, params: Record<string, unknown>];
export type PixelCall = readonly [
  method: 'track',
  event: string,
  params: Record<string, unknown>,
  options?: { eventID: string },
];

const CURRENCY = 'BRL';

const toGa4Item = ({ id, name, priceCents, quantity = 1 }: AnalyticsItem) => ({
  item_id: id,
  item_name: name,
  price: priceCents / 100,
  quantity,
});

const singleItemCart = (item: AnalyticsItem): Cart => ({
  items: [item],
  valueCents: item.priceCents * (item.quantity ?? 1),
});

const toGa4Cart = ({ items, valueCents }: Cart) => ({
  currency: CURRENCY,
  value: valueCents / 100,
  items: items.map(toGa4Item),
});

const toPixelCart = ({ items, valueCents }: Cart) => ({
  content_type: 'product',
  content_ids: items.map(({ id }) => id),
  contents: items.map(({ id, priceCents, quantity = 1 }) => ({
    id,
    quantity,
    item_price: priceCents / 100,
  })),
  value: valueCents / 100,
  currency: CURRENCY,
});

const toPixelItem = (item: AnalyticsItem) => ({
  ...toPixelCart(singleItemCart(item)),
  content_name: item.name,
});

const GA4: { [N in AnalyticsEventName]: (params: AnalyticsEvents[N]) => Ga4Call } = {
  page_view: ({ title }) => ['page_view', { page_title: title }],
  view_item_list: ({ listId, listName, items }) => [
    'view_item_list',
    {
      item_list_id: listId,
      item_list_name: listName,
      currency: CURRENCY,
      items: items.map(toGa4Item),
    },
  ],
  select_item: ({ listId, item }) => [
    'select_item',
    { item_list_id: listId, currency: CURRENCY, items: [toGa4Item(item)] },
  ],
  view_item: ({ item }) => ['view_item', toGa4Cart(singleItemCart(item))],
  search: ({ term }) => ['search', { search_term: term }],
  add_to_cart: ({ item }) => ['add_to_cart', toGa4Cart(singleItemCart(item))],
  remove_from_cart: ({ item }) => ['remove_from_cart', toGa4Cart(singleItemCart(item))],
  view_cart: (cart) => ['view_cart', toGa4Cart(cart)],
  begin_checkout: (cart) => ['begin_checkout', toGa4Cart(cart)],
  add_shipping_info: ({ shippingTier, ...cart }) => [
    'add_shipping_info',
    { ...toGa4Cart(cart), shipping_tier: shippingTier },
  ],
  add_payment_info: ({ paymentType, ...cart }) => [
    'add_payment_info',
    { ...toGa4Cart(cart), payment_type: paymentType },
  ],
  purchase: ({ orderId, shippingCents, couponCode, ...cart }) => [
    'purchase',
    {
      transaction_id: orderId,
      ...toGa4Cart(cart),
      shipping: shippingCents / 100,
      ...(couponCode && { coupon: couponCode }),
    },
  ],
  sign_up: ({ method }) => ['sign_up', { method }],
  login: ({ method }) => ['login', { method }],
  generate_lead: ({ location }) => ['generate_lead', { lead_source: location }],
  contact: ({ method }) => ['contact', { method }],
  faq_open: ({ question }) => ['faq_open', { question }],
};

const PIXEL: { [N in AnalyticsEventName]: (params: AnalyticsEvents[N]) => PixelCall | null } = {
  page_view: () => ['track', 'PageView', {}],
  view_item_list: () => null,
  select_item: () => null,
  view_item: ({ item }) => ['track', 'ViewContent', toPixelItem(item)],
  search: ({ term }) => ['track', 'Search', { search_string: term }],
  add_to_cart: ({ item }) => ['track', 'AddToCart', toPixelItem(item)],
  remove_from_cart: () => null,
  view_cart: () => null,
  begin_checkout: (cart) => ['track', 'InitiateCheckout', toPixelCart(cart)],
  add_shipping_info: () => null,
  add_payment_info: (cart) => ['track', 'AddPaymentInfo', toPixelCart(cart)],
  // eventID lets Meta drop a repeated Purchase of the same order.
  purchase: ({ orderId, ...cart }) => [
    'track',
    'Purchase',
    toPixelCart(cart),
    { eventID: orderId },
  ],
  sign_up: () => ['track', 'CompleteRegistration', { status: true }],
  login: () => null,
  generate_lead: () => ['track', 'Lead', {}],
  contact: () => ['track', 'Contact', {}],
  faq_open: () => null,
};

/** The `gtag('event', …)` arguments of an event. */
export function toGa4<N extends AnalyticsEventName>(name: N, params: AnalyticsEvents[N]): Ga4Call {
  return GA4[name](params);
}

/** The `fbq(…)` arguments of an event, or null when the Pixel does not receive it. */
export function toPixel<N extends AnalyticsEventName>(
  name: N,
  params: AnalyticsEvents[N]
): PixelCall | null {
  return PIXEL[name](params);
}
