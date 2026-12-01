import { Product, RouteView, StoreSettings } from '../types';
import {
  CATEGORY_SEO_PROFILES,
  getCategoryProfileBySlugOrName,
  getCategorySlug,
} from '../data/categorySeoData';

export interface ActivePageMeta {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  noIndex?: boolean;
  structuredData: Record<string, unknown> | Record<string, unknown>[];
}

export function buildRoutePath(
  view: RouteView,
  opts?: { category?: string; productId?: string }
): string {
  switch (view) {
    case 'home':
      return '/';
    case 'shop':
      return '/shop';
    case 'category':
      return `/category/${getCategorySlug(opts?.category || 'Bespoke Furniture')}`;
    case 'product':
      return `/product/${encodeURIComponent(opts?.productId || '')}`;
    case 'commissions':
      return '/bespoke-commissions';
    case 'about':
      return '/studio-bbg';
    case 'contact':
      return '/contact';
    case 'checkout':
      return '/checkout';
    case 'admin':
      return '/studio-login';
    default:
      return '/';
  }
}

export function resolveRouteFromPathname(
  pathname: string,
  products: Product[]
): {
  view: RouteView;
  category?: string;
  product?: Product | null;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '') {
    return { view: 'home' };
  }
  if (clean === '/shop') {
    return { view: 'shop', category: 'All Pieces' };
  }
  if (clean.startsWith('/category/')) {
    const slug = clean.slice('/category/'.length);
    const profile = getCategoryProfileBySlugOrName(slug);
    return { view: 'category', category: profile.categoryName };
  }
  if (clean.startsWith('/product/')) {
    const id = decodeURIComponent(clean.slice('/product/'.length));
    const found =
      products.find((p) => p.id === id) ??
      products.find((p) => p.sku.toLowerCase() === id.toLowerCase()) ??
      null;
    if (found) {
      return { view: 'product', product: found };
    }
    return { view: 'shop', category: 'All Pieces' };
  }
  if (clean === '/bespoke-commissions') {
    return { view: 'commissions' };
  }
  if (clean === '/studio-bbg' || clean === '/about') {
    return { view: 'about' };
  }
  if (clean === '/contact') {
    return { view: 'contact' };
  }
  if (clean === '/checkout') {
    return { view: 'checkout' };
  }
  if (
    clean === '/studio-login' ||
    clean === '/login' ||
    clean === '/admin'
  ) {
    return { view: 'admin' };
  }
  return { view: 'home' };
}

function buildLocalBusinessSchema(
  origin: string,
  settings: StoreSettings
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: settings.storeName,
    alternateName: settings.tradingAlias,
    url: origin,
    description:
      'Bespoke rustic solid-timber furniture, restored South African antiques, 400-year-old coastal driftwood sculpture, forged metalwork, and BBG architectural design in Hermanus.',
    priceRange: 'ZAR',
    currenciesAccepted: 'ZAR',
    telephone: [
      settings.primaryWhatsappNumber || '+27 71 448 2218',
      settings.secondaryWhatsappNumber || '+27 73 885 7402',
    ],
    email: 'chriseaton344@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '22 Long St, Victoria Square',
      addressLocality: 'Hermanus',
      addressRegion: 'Western Cape',
      postalCode: '7200',
      addressCountry: 'ZA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -34.4187,
      longitude: 19.2345,
    },
    areaServed: [
      'Hermanus',
      'Sandbaai',
      'Overberg',
      'Cape Town',
      'Western Cape',
      'South Africa',
    ],
  };
}

export function buildPageSeoMetadata(params: {
  view: RouteView;
  category: string;
  product: Product | null;
  products: Product[];
  settings: StoreSettings;
}): ActivePageMeta {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://eatonsguysofdesign.co.za';
  const baseStore = buildLocalBusinessSchema(origin, params.settings);

  if (params.view === 'category') {
    const profile = getCategoryProfileBySlugOrName(params.category);
    const catProducts = params.products.filter(
      (p) =>
        p.publishStatus === 'Published' && p.category === profile.categoryName
    );
    const canonicalPath = `/category/${profile.slug}`;

    return {
      title: profile.seoTitle,
      description: profile.metaDescription,
      keywords: profile.keywords,
      canonicalPath,
      structuredData: [
        baseStore,
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: profile.heroHeadline,
          description: profile.metaDescription,
          url: `${origin}${canonicalPath}`,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: catProducts.length,
            itemListElement: catProducts.map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${origin}/product/${p.id}`,
              name: p.title,
            })),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Showroom',
              item: `${origin}/shop`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: profile.categoryName,
              item: `${origin}${canonicalPath}`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: profile.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (params.view === 'product' && params.product) {
    const p = params.product;
    const catSlug = getCategorySlug(p.category);
    const canonicalPath = `/product/${p.id}`;
    const availabilitySchema =
      p.stockStatus === 'Sold / Out of Stock'
        ? 'https://schema.org/OutOfStock'
        : p.stockStatus === 'Made to Order'
          ? 'https://schema.org/PreOrder'
          : 'https://schema.org/InStock';

    const conditionSchema =
      p.condition === 'Restored Vintage'
        ? 'https://schema.org/RefurbishedCondition'
        : 'https://schema.org/NewCondition';

    return {
      title: `${p.title} | Bespoke Hermanus`,
      description: `${p.shortSummary} Crafted in ${p.medium} at Eaton's Guys of Design, Hermanus. Nationwide South Africa delivery.`,
      keywords: [
        p.title,
        `${p.category} Hermanus`,
        `${p.medium} furniture South Africa`,
        'bespoke rustic furniture Western Cape',
        p.sku,
      ],
      canonicalPath,
      structuredData: [
        baseStore,
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.title,
          sku: p.sku,
          category: p.category,
          material: p.materialsSummary,
          description: p.provenanceStory || p.shortSummary,
          image: (p.images?.length ? p.images : p.imageSrc ? [p.imageSrc] : []).map(
            (img) => (img.startsWith('http') ? img : `${origin}${img}`)
          ),
          brand: {
            '@type': 'Brand',
            name: params.settings.storeName,
          },
          offers: {
            '@type': 'Offer',
            url: `${origin}${canonicalPath}`,
            priceCurrency: 'ZAR',
            price: p.priceZar,
            availability: availabilitySchema,
            itemCondition: conditionSchema,
            seller: {
              '@type': 'Organization',
              name: params.settings.storeName,
            },
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
            {
              '@type': 'ListItem',
              position: 2,
              name: p.category,
              item: `${origin}/category/${catSlug}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: p.title,
              item: `${origin}${canonicalPath}`,
            },
          ],
        },
      ],
    };
  }

  if (params.view === 'shop') {
    return {
      title: 'Shop Bespoke Rustic Furniture | Hermanus & South Africa',
      description:
        'Browse one-of-a-kind reclaimed timber tables, 400-year driftwood sculptures, restored antiques, and forged lighting crafted in Hermanus, South Africa.',
      keywords: [
        'shop bespoke furniture Hermanus',
        'rustic furniture showroom South Africa',
        'reclaimed wood furniture Overberg',
        ...CATEGORY_SEO_PROFILES.map((c) => `${c.categoryName} Hermanus`),
      ],
      canonicalPath: '/shop',
      structuredData: [baseStore],
    };
  }

  if (params.view === 'commissions') {
    return {
      title: 'Bespoke Commissions & Timber Guide | Hermanus Studio',
      description:
        'Estimate and commission custom rustic solid-wood dining tables, kitchen islands, and heirloom pieces built to millimeter specifications in Hermanus, SA.',
      keywords: [
        'custom furniture commission Hermanus',
        'bespoke table estimator South Africa',
        'reclaimed church timber Overberg',
        'rustic custom carpentry Western Cape',
      ],
      canonicalPath: '/bespoke-commissions',
      structuredData: [baseStore],
    };
  }

  if (params.view === 'about') {
    return {
      title: 'Chris Eaton & Brad Greeff (BBG) | Hermanus Design Studio',
      description:
        'Meet Chris Eaton and Top Billing-featured architect Brad Greeff at 22 Long St, Victoria Square, Hermanus—bespoke craftsmanship & BBG architectural design.',
      keywords: [
        'Chris Eaton Hermanus',
        'Brad Greeff BBG Architectural Design',
        'Top Billing container home Hermanus',
        'bespoke furniture makers Western Cape',
      ],
      canonicalPath: '/studio-bbg',
      structuredData: [baseStore],
    };
  }

  if (params.view === 'contact') {
    return {
      title: 'Visit & Book Consultation | 22 Long St, Hermanus',
      description:
        'Visit Eaton’s Guys of Design at 22 Long St, Victoria Square, Hermanus (with Sandbaai workshop) or request bespoke furniture & BBG architectural quotes.',
      keywords: [
        'furniture showroom Victoria Square Hermanus',
        'Sandbaai furniture workshop',
        'contact Eaton Guys of Design',
      ],
      canonicalPath: '/contact',
      structuredData: [baseStore],
    };
  }

  if (params.view === 'checkout') {
    return {
      title: 'South African Checkout | Eaton’s Guys of Design Hermanus',
      description:
        'Complete your bespoke furniture purchase via PayFast, Yoco, EFT, or Victoria Square Hermanus showroom deposit.',
      keywords: ['buy bespoke furniture South Africa', 'Hermanus showroom pickup'],
      canonicalPath: '/checkout',
      structuredData: [baseStore],
    };
  }

  if (params.view === 'admin') {
    return {
      title: "Studio Login | Eaton's Guys of Design",
      description:
        "Authorized studio team login for Eaton's Guys of Design Hermanus.",
      keywords: [],
      canonicalPath: '/studio-login',
      noIndex: true,
      structuredData: [baseStore],
    };
  }

  return {
    title: "Eaton's Guys of Design | Bespoke Rustic Furniture Hermanus",
    description:
      'Exclusive handcrafted & rustic custom furniture, 400-year driftwood sculptures, restored antiques, forged metalwork, and BBG design in Hermanus, South Africa.',
    keywords: [
      'bespoke furniture Hermanus',
      'rustic exclusive furniture South Africa',
      'custom reclaimed wood furniture Western Cape',
      '400 year driftwood sculpture Overberg',
      'BBG Architectural Design Hermanus',
    ],
    canonicalPath: '/',
    structuredData: [baseStore],
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyDocumentSeo(meta: ActivePageMeta): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'keywords', meta.keywords.join(', '));
  setMetaTag('name', 'robots', meta.noIndex ? 'noindex, nofollow' : 'index, follow');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  const origin = window.location.origin;
  const fullUrl = `${origin}${meta.canonicalPath}`;
  setMetaTag('property', 'og:url', fullUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);

  let script = document.getElementById('eatons-structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'eatons-structured-data';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.structuredData);
}
