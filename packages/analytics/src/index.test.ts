import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CONSENT_VERSION,
  createAnalytics,
  DEFAULT_STORAGE_KEY,
  GTAG_URL,
  PIXEL_URL,
  toGa4,
  toPixel,
  type AnalyticsOptions,
} from './index';

// The JSDOM instance Vitest exposes; typed here because the package has no @types/jsdom.
declare const jsdom: {
  reconfigure(settings: { url: string }): void;
  virtualConsole: {
    on(event: 'jsdomError', listener: (error: Error) => void): void;
    off(event: 'jsdomError', listener: (error: Error) => void): void;
  };
};

const GA4_ID = 'G-TEST123';
const PIXEL_ID = '1234567890';
const OPTIONS: AnalyticsOptions = {
  hosts: ['purpler.com.br'],
  ga4Id: GA4_ID,
  metaPixelId: PIXEL_ID,
};
const PLAN = { id: 'professional', name: 'Profissional', priceCents: 7999 };

type TagWindow = Window & {
  dataLayer?: ArrayLike<unknown>[];
  gtag?: unknown;
  fbq?: { queue: unknown[][]; disablePushState?: unknown };
  _fbq?: unknown;
};
const tags = (): TagWindow => window;

const scriptSources = () =>
  [...document.querySelectorAll('script')].map((script) => script.getAttribute('src'));
const gtagCalls = () => (tags().dataLayer ?? []).map((args) => Array.from(args));
const pixelCalls = () => tags().fbq?.queue ?? [];

let navigations: string[] = [];
const recordNavigation = (error: Error) => navigations.push(error.message);

function resetPage(url = 'https://purpler.com.br/') {
  jsdom.reconfigure({ url });
  document.head.replaceChildren();
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0]?.trim();
    if (name) document.cookie = `${name}=; Max-Age=0; Path=/`;
  }
  localStorage.clear();
  const w = tags();
  delete w.dataLayer;
  delete w.gtag;
  delete w.fbq;
  delete w._fbq;
}

beforeEach(() => {
  resetPage();
  navigations = [];
  jsdom.virtualConsole.on('jsdomError', recordNavigation);
});

afterEach(() => {
  jsdom.virtualConsole.off('jsdomError', recordNavigation);
});

describe('createAnalytics', () => {
  it('touches nothing until start, and track before loading sends nothing', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.track('page_view', { title: 'Purpler' });

    expect(scriptSources()).toEqual([]);
    expect(tags().dataLayer).toBeUndefined();
    expect(tags().fbq).toBeUndefined();
    expect(document.cookie).toBe('');
  });

  it('loads the official GA4 and Pixel scripts on start, with no visitor action (opt-out)', () => {
    const page = document.createElement('script');
    page.nonce = 'page-nonce';
    document.head.append(page);

    createAnalytics(OPTIONS).start();

    const injected = [...document.querySelectorAll<HTMLScriptElement>('script[src]')];
    expect(injected.map((script) => script.src)).toEqual([`${GTAG_URL}?id=${GA4_ID}`, PIXEL_URL]);
    expect(injected.every((script) => script.async && script.nonce === 'page-nonce')).toBe(true);
  });

  it('forces Consent Mode, host-only cookies and no ad signals on GA4', () => {
    createAnalytics(OPTIONS).start();
    const calls = gtagCalls();

    expect(calls[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'granted',
      },
    ]);
    expect(calls[1]?.[0]).toBe('js');
    expect(calls[2]).toEqual([
      'config',
      GA4_ID,
      {
        send_page_view: false,
        cookie_domain: 'none',
        cookie_flags: 'SameSite=Lax;Secure',
        cookie_expires: 34_128_000,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    ]);
    expect(calls).toHaveLength(3);
    // gtag.js ignores plain arrays in the dataLayer.
    expect(tags().dataLayer?.map((args) => Object.prototype.toString.call(args))).toEqual([
      '[object Arguments]',
      '[object Arguments]',
      '[object Arguments]',
    ]);
  });

  it('turns autoConfig off before init and inits the Pixel with the ID only', () => {
    createAnalytics(OPTIONS).start();

    expect(pixelCalls()).toEqual([
      ['set', 'autoConfig', false, PIXEL_ID],
      ['init', PIXEL_ID],
    ]);
    expect(tags().fbq?.disablePushState).toBe(true);
    expect(tags()._fbq).toBe(tags().fbq);
  });

  it('never starts the Pixel without its ID', () => {
    createAnalytics({ hosts: OPTIONS.hosts, ga4Id: GA4_ID }).start();

    expect(scriptSources()).toEqual([`${GTAG_URL}?id=${GA4_ID}`]);
    expect(tags().fbq).toBeUndefined();
  });

  it('loads once, however many times start and grant run', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.start();
    analytics.grant();

    expect(scriptSources()).toHaveLength(2);
  });

  it.each([
    'app.purpler.com.br',
    'api.purpler.com.br',
    'minhaloja.purpler.com.br',
    'www.minhaloja.com.br',
    'localhost',
  ])('never runs on %s', (host) => {
    resetPage(`https://${host}/`);
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.grant();
    analytics.track('page_view', { title: 'Purpler' });

    expect(analytics.isEnabled()).toBe(false);
    expect(analytics.consent()).toBeUndefined();
    expect(scriptSources()).toEqual([]);
    expect(tags().dataLayer).toBeUndefined();
    expect(localStorage.length).toBe(0);
  });

  it('is disabled without any ID', () => {
    expect(createAnalytics({ hosts: OPTIONS.hosts }).isEnabled()).toBe(false);
    expect(createAnalytics({ hosts: OPTIONS.hosts, ga4Id: '' }).isEnabled()).toBe(false);
  });

  it('sends each event to GA4 and, when mapped, to the Pixel', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.track('select_item', { listId: 'plans', item: PLAN });
    analytics.track('sign_up', { method: 'google' });
    analytics.track('faq_open', { question: 'Preciso de CNPJ?' });

    expect(gtagCalls().slice(3)).toEqual([
      ['event', ...toGa4('select_item', { listId: 'plans', item: PLAN })],
      ['event', 'sign_up', { method: 'google' }],
      ['event', 'faq_open', { question: 'Preciso de CNPJ?' }],
    ]);
    expect(pixelCalls().slice(2)).toEqual([['track', 'CompleteRegistration', { status: true }]]);
  });

  it('sends nothing to the Pixel for select_item, view_item_list and login', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.track('select_item', { listId: 'plans', item: PLAN });
    analytics.track('view_item_list', { listId: 'plans', listName: 'Planos', items: [PLAN] });
    analytics.track('login', { method: 'google' });

    expect(pixelCalls().slice(2)).toEqual([]);
    expect(
      gtagCalls()
        .slice(3)
        .map(([, name]) => name)
    ).toEqual(['select_item', 'view_item_list', 'login']);
  });

  it('hands the Purchase eventID to fbq as its fourth argument', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.track('purchase', {
      orderId: 'order-1',
      items: [PLAN],
      valueCents: 7999,
      shippingCents: 0,
    });

    expect(pixelCalls().at(-1)?.slice(0, 2)).toEqual(['track', 'Purchase']);
    expect(pixelCalls().at(-1)?.[3]).toEqual({ eventID: 'order-1' });
  });

  it('stores the Ok of the notice with its version', () => {
    const analytics = createAnalytics(OPTIONS);
    expect(analytics.consent()).toBeUndefined();

    analytics.grant();

    expect(analytics.consent()).toBe('granted');
    expect(JSON.parse(localStorage.getItem(DEFAULT_STORAGE_KEY) ?? 'null')).toEqual({
      version: CONSENT_VERSION,
      choice: 'granted',
    });
    expect(scriptSources()).toHaveLength(2);
  });

  it('asks again when the stored choice is from another version or malformed', () => {
    localStorage.setItem('k', JSON.stringify({ version: CONSENT_VERSION + 1, choice: 'denied' }));
    expect(createAnalytics({ ...OPTIONS, storageKey: 'k' }).consent()).toBeUndefined();

    localStorage.setItem('k', '{');
    expect(createAnalytics({ ...OPTIONS, storageKey: 'k' }).consent()).toBeUndefined();

    localStorage.setItem('k', JSON.stringify({ version: CONSENT_VERSION, choice: 'maybe' }));
    expect(createAnalytics({ ...OPTIONS, storageKey: 'k' }).consent()).toBeUndefined();
  });

  it('keeps the choice in memory when storage is blocked', () => {
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    const analytics = createAnalytics(OPTIONS);

    expect(analytics.consent()).toBeUndefined();
    analytics.deny();
    expect(analytics.consent()).toBe('denied');
  });

  describe('with Global Privacy Control on', () => {
    beforeEach(() => {
      Object.defineProperty(navigator, 'globalPrivacyControl', { value: true, configurable: true });
    });

    afterEach(() => {
      Reflect.deleteProperty(navigator, 'globalPrivacyControl');
    });

    // The host lock covers writes too: off the hosts, even GPC must not touch another app's cookies.
    it('off its hosts, leaves the cookies of the page alone', () => {
      resetPage('https://minhaloja.purpler.com.br/');
      document.cookie = '_ga=GA1.1.store; Path=/';

      createAnalytics({ hosts: ['purpler.com.br'], ga4Id: 'G-TEST123' }).start();

      expect(document.cookie).toBe('_ga=GA1.1.store');
    });

    it('treats the visit as refused: nothing loads, no cookie is written and Ok cannot override it', () => {
      document.cookie = '_ga=GA1.1.1; Path=/';
      const analytics = createAnalytics(OPTIONS);
      analytics.start();
      analytics.grant();
      analytics.track('page_view', { title: 'Purpler' });

      expect(analytics.consent()).toBe('denied');
      expect(scriptSources()).toEqual([]);
      expect(tags().dataLayer).toBeUndefined();
      expect(tags().fbq).toBeUndefined();
      expect(document.cookie).toBe('');
      expect(localStorage.length).toBe(0);
    });
  });

  it('on refusal revokes the tags, deletes their cookies on every domain and reloads', () => {
    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    document.cookie = '_ga=GA1.1.1; Path=/; Secure';
    document.cookie = `_ga_${GA4_ID.slice(2)}=GS1.1; Path=/; Secure`;
    document.cookie = '_fbp=fb.1.1; Domain=.purpler.com.br; Path=/';
    document.cookie = '_fbc=fb.1.2; Domain=purpler.com.br; Path=/';
    document.cookie = 'other=1; Path=/';

    analytics.deny();

    expect(gtagCalls().at(-1)).toEqual(['consent', 'update', { analytics_storage: 'denied' }]);
    expect(pixelCalls().at(-1)).toEqual(['consent', 'revoke']);
    expect(document.cookie).toBe('other=1');
    expect(analytics.consent()).toBe('denied');
    expect(navigations).toEqual(['Not implemented: navigation to another Document']);
  });

  // On a subdomain, a delete without Domain leaves the Pixel cookies of the parent domain alive.
  it('deletes the parent-domain cookies from a subdomain too', () => {
    resetPage('https://www.purpler.com.br/');
    document.cookie = '_fbp=fb.1.1; Domain=.purpler.com.br; Path=/';
    document.cookie = '_fbc=fb.1.2; Domain=.purpler.com.br; Path=/';
    document.cookie = '_ga=GA1.1.1; Path=/';

    createAnalytics({ ...OPTIONS, hosts: ['www.purpler.com.br'] }).deny();

    expect(document.cookie).toBe('');
  });

  it('after a refusal, a new visit loads nothing and tracks nothing', () => {
    createAnalytics(OPTIONS).deny();
    resetPageKeepingStorage();

    const analytics = createAnalytics(OPTIONS);
    analytics.start();
    analytics.track('page_view', { title: 'Purpler' });

    expect(analytics.consent()).toBe('denied');
    expect(scriptSources()).toEqual([]);
    expect(tags().dataLayer).toBeUndefined();
    expect(tags().fbq).toBeUndefined();
  });

  it('off its hosts, a refusal stored by another app is left alone with its cookies', () => {
    resetPage('https://app.purpler.com.br/');
    localStorage.setItem(
      DEFAULT_STORAGE_KEY,
      JSON.stringify({ version: CONSENT_VERSION, choice: 'denied' })
    );
    document.cookie = '_fbp=fb.1.1; Path=/';

    createAnalytics(OPTIONS).start();

    expect(document.cookie).toBe('_fbp=fb.1.1');
  });

  it('on a visit after a refusal, start deletes the cookies left behind and loads nothing', () => {
    createAnalytics(OPTIONS).deny();
    resetPageKeepingStorage();
    document.cookie = '_ga=GA1.1.1; Path=/';
    document.cookie = '_fbp=fb.1.1; Domain=.purpler.com.br; Path=/';
    document.cookie = 'other=1; Path=/';

    createAnalytics(OPTIONS).start();

    expect(document.cookie).toBe('other=1');
    expect(scriptSources()).toEqual([]);
  });

  it('does not reload a page that never ran the tags', () => {
    createAnalytics(OPTIONS).deny();

    expect(navigations).toEqual([]);
  });
});

function resetPageKeepingStorage() {
  const stored = localStorage.getItem(DEFAULT_STORAGE_KEY);
  resetPage();
  if (stored !== null) localStorage.setItem(DEFAULT_STORAGE_KEY, stored);
}

describe('event map', () => {
  const ITEMS = [
    { id: 'basic', name: 'Básico', priceCents: 0 },
    { id: 'professional', name: 'Profissional', priceCents: 7999 },
  ];

  it('translates every event to GA4', () => {
    expect(toGa4('page_view', { title: 'Planos' })).toEqual([
      'page_view',
      { page_title: 'Planos' },
    ]);
    expect(toGa4('view_item_list', { listId: 'plans', listName: 'Planos', items: ITEMS })).toEqual([
      'view_item_list',
      {
        item_list_id: 'plans',
        item_list_name: 'Planos',
        currency: 'BRL',
        items: [
          { item_id: 'basic', item_name: 'Básico', price: 0, quantity: 1 },
          { item_id: 'professional', item_name: 'Profissional', price: 79.99, quantity: 1 },
        ],
      },
    ]);
    expect(toGa4('select_item', { listId: 'plans', item: PLAN })).toEqual([
      'select_item',
      {
        item_list_id: 'plans',
        currency: 'BRL',
        items: [{ item_id: 'professional', item_name: 'Profissional', price: 79.99, quantity: 1 }],
      },
    ]);
    expect(toGa4('sign_up', { method: 'google' })).toEqual(['sign_up', { method: 'google' }]);
    expect(toGa4('login', { method: 'google' })).toEqual(['login', { method: 'google' }]);
    expect(toGa4('generate_lead', { location: 'header' })).toEqual([
      'generate_lead',
      { lead_source: 'header' },
    ]);
    expect(toGa4('contact', { method: 'whatsapp' })).toEqual(['contact', { method: 'whatsapp' }]);
    expect(toGa4('faq_open', { question: 'Posso cancelar?' })).toEqual([
      'faq_open',
      { question: 'Posso cancelar?' },
    ]);
  });

  it('translates every event to the Pixel, and leaves the FAQ out', () => {
    expect(toPixel('page_view', { title: 'Planos' })).toEqual(['track', 'PageView', {}]);
    expect(
      toPixel('view_item_list', { listId: 'plans', listName: 'Planos', items: ITEMS })
    ).toBeNull();
    expect(toPixel('select_item', { listId: 'plans', item: PLAN })).toBeNull();
    expect(toPixel('login', { method: 'google' })).toBeNull();
    expect(toPixel('sign_up', { method: 'google' })).toEqual([
      'track',
      'CompleteRegistration',
      { status: true },
    ]);
    expect(toPixel('generate_lead', { location: 'header' })).toEqual(['track', 'Lead', {}]);
    expect(toPixel('contact', { method: 'whatsapp' })).toEqual(['track', 'Contact', {}]);
    expect(toPixel('faq_open', { question: 'Posso cancelar?' })).toBeNull();
  });
  const SHIRT = { id: 'shirt', name: 'Camiseta', priceCents: 4990, quantity: 2 };
  const CART = { items: [SHIRT, PLAN], valueCents: 17979 };
  const GA4_SHIRT = { item_id: 'shirt', item_name: 'Camiseta', price: 49.9, quantity: 2 };
  const GA4_CART = {
    currency: 'BRL',
    value: 179.79,
    items: [
      GA4_SHIRT,
      { item_id: 'professional', item_name: 'Profissional', price: 79.99, quantity: 1 },
    ],
  };
  const GA4_SINGLE = { currency: 'BRL', value: 99.8, items: [GA4_SHIRT] };
  const PIXEL_CART = {
    content_type: 'product',
    content_ids: ['shirt', 'professional'],
    contents: [
      { id: 'shirt', quantity: 2, item_price: 49.9 },
      { id: 'professional', quantity: 1, item_price: 79.99 },
    ],
    value: 179.79,
    currency: 'BRL',
  };
  const PIXEL_SINGLE = {
    content_type: 'product',
    content_ids: ['shirt'],
    contents: [{ id: 'shirt', quantity: 2, item_price: 49.9 }],
    content_name: 'Camiseta',
    value: 99.8,
    currency: 'BRL',
  };

  it.each(['view_item', 'add_to_cart', 'remove_from_cart'] as const)(
    'sends %s to GA4 with the value of its quantity',
    (name) => {
      expect(toGa4(name, { item: SHIRT })).toEqual([name, GA4_SINGLE]);
    }
  );

  it('translates the search and the cart steps to GA4', () => {
    expect(toGa4('search', { term: 'camiseta' })).toEqual(['search', { search_term: 'camiseta' }]);
    expect(toGa4('view_cart', CART)).toEqual(['view_cart', GA4_CART]);
    expect(toGa4('begin_checkout', CART)).toEqual(['begin_checkout', GA4_CART]);
    expect(toGa4('add_shipping_info', { ...CART, shippingTier: 'PAC' })).toEqual([
      'add_shipping_info',
      { ...GA4_CART, shipping_tier: 'PAC' },
    ]);
    expect(toGa4('add_payment_info', { ...CART, paymentType: 'pix' })).toEqual([
      'add_payment_info',
      { ...GA4_CART, payment_type: 'pix' },
    ]);
  });

  it('sends the order id as transaction_id, with the coupon only when there is one', () => {
    const order = { ...CART, orderId: 'order-1', shippingCents: 1500 };
    const sent = { ...GA4_CART, transaction_id: 'order-1', shipping: 15 };

    expect(toGa4('purchase', order)).toStrictEqual(['purchase', sent]);
    expect(toGa4('purchase', { ...order, couponCode: 'BEMVINDO' })).toStrictEqual([
      'purchase',
      { ...sent, coupon: 'BEMVINDO' },
    ]);
  });

  it('translates the store events to the Pixel standard events', () => {
    expect(toPixel('view_item', { item: SHIRT })).toEqual(['track', 'ViewContent', PIXEL_SINGLE]);
    expect(toPixel('search', { term: 'camiseta' })).toEqual([
      'track',
      'Search',
      { search_string: 'camiseta' },
    ]);
    expect(toPixel('add_to_cart', { item: SHIRT })).toEqual(['track', 'AddToCart', PIXEL_SINGLE]);
    expect(toPixel('begin_checkout', CART)).toEqual(['track', 'InitiateCheckout', PIXEL_CART]);
    expect(toPixel('add_payment_info', { ...CART, paymentType: 'pix' })).toEqual([
      'track',
      'AddPaymentInfo',
      PIXEL_CART,
    ]);
    expect(toPixel('purchase', { ...CART, orderId: 'order-1', shippingCents: 1500 })).toStrictEqual(
      ['track', 'Purchase', PIXEL_CART, { eventID: 'order-1' }]
    );
  });

  it('keeps the GA4-only events out of the Pixel', () => {
    expect(toPixel('view_cart', CART)).toBeNull();
    expect(toPixel('remove_from_cart', { item: SHIRT })).toBeNull();
    expect(toPixel('add_shipping_info', { ...CART, shippingTier: 'PAC' })).toBeNull();
  });
});
