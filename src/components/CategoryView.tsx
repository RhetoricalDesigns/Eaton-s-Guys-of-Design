import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  AvailabilityFilter,
  Product,
  ProductCategory,
  RouteView,
  StoreSettings,
  TimberMedium,
} from '../types';
import { formatZar, STUDIO_CONTACT } from '../data/atelierData';
import { getCategoryProfileBySlugOrName } from '../data/categorySeoData';
import { AtelierVisual } from './AtelierVisual';

interface CategoryViewProps {
  categoryName: ProductCategory;
  catalogue: Product[];
  categories: string[];
  settings: StoreSettings;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const MEDIA_FILTERS: TimberMedium[] = [
  'All Media',
  'Reclaimed Wood',
  'American Ash',
  'Oak',
  'Oregon Pine',
  'Forged Brass & Iron',
  'Belgian Linen',
];

const AVAILABILITY_FILTERS: AvailabilityFilter[] = [
  'All',
  'In Showroom Now',
  'Made to Order',
];

export const CategoryView: React.FC<CategoryViewProps> = ({
  categoryName,
  catalogue,
  categories,
  settings,
  onNavigate,
  onSelectCategory,
  onInspectProduct,
  onAddToCart,
}) => {
  const [selectedMedium, setSelectedMedium] =
    useState<TimberMedium>('All Media');
  const [selectedAvailability, setSelectedAvailability] =
    useState<AvailabilityFilter>('All');

  const profile = useMemo(
    () => getCategoryProfileBySlugOrName(categoryName),
    [categoryName]
  );

  const categoryProducts = useMemo(
    () =>
      catalogue.filter(
        (item) =>
          item.publishStatus === 'Published' && item.category === categoryName
      ),
    [catalogue, categoryName]
  );

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter((item) => {
      const medMatch =
        selectedMedium === 'All Media' || item.medium === selectedMedium;
      const availMatch =
        selectedAvailability === 'All' ||
        (selectedAvailability === 'In Showroom Now' &&
          item.stockStatus === 'In Stock') ||
        (selectedAvailability === 'Made to Order' &&
          item.stockStatus === 'Made to Order');
      return medMatch && availMatch;
    });
  }, [categoryProducts, selectedMedium, selectedAvailability]);

  const siblingCategories = useMemo(
    () => categories.filter((c) => c !== categoryName),
    [categories, categoryName]
  );

  return (
    <div className="bg-white">
      {/* Category SEO Hero Banner */}
      <section className="bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
          {/* Semantic Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#6e6a63] mb-6"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#1c1b19] cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="hover:text-[#1c1b19] cursor-pointer"
            >
              Showroom
            </button>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1c1b19] font-medium">
              {profile.categoryName}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                {profile.heroKicker}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-2 leading-[1.06] [text-wrap:balance]">
                {profile.heroHeadline}
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6e6a63] max-w-2xl">
                {profile.heroSubheading}
              </p>
            </div>

            <div className="lg:col-span-4 bg-white border border-[#e6e2da] p-5 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-[#9c6b43] font-medium uppercase tracking-[0.14em] text-[11px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Hermanus Showroom & Delivery</span>
              </div>
              <p className="text-[#6e6a63] leading-relaxed">
                {profile.localServiceNote}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('commissions')}
                  className="text-[#1c1b19] font-medium underline underline-offset-4 hover:text-[#9c6b43] cursor-pointer"
                >
                  Custom Commission Estimator
                </button>
                <a
                  href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                    `Hello Chris & Brad, I am browsing your ${profile.categoryName} collection in Hermanus.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#9c6b43] hover:text-[#1c1b19] font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Studio</span>
                </a>
              </div>
            </div>
          </div>

          {/* Category Quick Navigation Strip */}
          <div className="mt-8 pt-6 border-t border-[#e6e2da] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-3.5 py-2 text-xs border border-[#e6e2da] bg-white text-[#6e6a63] hover:border-[#1c1b19] hover:text-[#1c1b19] cursor-pointer"
            >
              All Showroom Pieces
            </button>
            {categories.map((cat) => {
              const active = cat === categoryName;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                      : 'bg-white text-[#1c1b19] border-[#e6e2da] hover:border-[#1c1b19]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters & Category Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16 border-b border-[#e6e2da]">
        <div className="pb-6 border-b border-[#e6e2da] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#6e6a63] mr-1">
              Medium:
            </span>
            {MEDIA_FILTERS.map((medium) => (
              <button
                key={medium}
                type="button"
                onClick={() => setSelectedMedium(medium)}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                  selectedMedium === medium
                    ? 'bg-[#9c6b43] text-white border-[#9c6b43]'
                    : 'bg-white text-[#6e6a63] border-[#e6e2da] hover:text-[#1c1b19]'
                }`}
              >
                {medium}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#6e6a63] mr-1">
              Availability:
            </span>
            {AVAILABILITY_FILTERS.map((avail) => (
              <button
                key={avail}
                type="button"
                onClick={() => setSelectedAvailability(avail)}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                  selectedAvailability === avail
                    ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                    : 'bg-white text-[#6e6a63] border-[#e6e2da] hover:text-[#1c1b19]'
                }`}
              >
                {avail}
              </button>
            ))}
          </div>
        </div>

        <div className="py-5 flex items-center justify-between text-xs text-[#6e6a63]">
          <p className="font-mono tabular-nums">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'exclusive piece' : 'exclusive pieces'}{' '}
            in {profile.categoryName}
          </p>
          {(selectedMedium !== 'All Media' || selectedAvailability !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSelectedMedium('All Media');
                setSelectedAvailability('All');
              }}
              className="text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4 cursor-pointer"
            >
              Reset Sub-Filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-[#f6f4f0] border border-[#e6e2da] p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[#1c1b19]">
              Commission a Custom Piece in {profile.categoryName}
            </h2>
            <p className="text-sm text-[#6e6a63] max-w-lg mx-auto">
              No ready-made editions match that sub-filter right now—our Hermanus
              & Sandbaai workshop builds one-of-a-kind {profile.categoryName.toLowerCase()}{' '}
              strictly to order.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedMedium('All Media');
                  setSelectedAvailability('All');
                }}
                className="px-5 py-2.5 border border-[#1c1b19] text-xs font-medium text-[#1c1b19] bg-white cursor-pointer"
              >
                Show All {profile.categoryName}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('commissions')}
                className="px-5 py-2.5 bg-[#1c1b19] text-white text-xs font-medium cursor-pointer"
              >
                Launch Bespoke Estimator
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {filteredProducts.map((product) => {
              const primaryImage = product.images?.[0] || product.imageSrc;
              const isSoldOut = product.stockStatus === 'Sold / Out of Stock';
              return (
                <article key={product.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="w-full text-left cursor-pointer block bg-[#f6f4f0] overflow-hidden"
                  >
                    <AtelierVisual
                      imageSrc={primaryImage}
                      plateKey={product.plateKey}
                      alt={product.imageAlt}
                      sku={product.sku}
                      dimensions={product.dimensions}
                      title={product.title}
                      aspectClass="aspect-[4/5]"
                    />
                  </button>

                  <div className="pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6e6a63]">
                        <span>
                          {product.stockStatus} · {product.condition}
                        </span>
                        <span className="font-mono">{product.sku}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="mt-1.5 text-left cursor-pointer block"
                      >
                        <h2 className="font-serif text-2xl text-[#1c1b19] group-hover:text-[#9c6b43] leading-snug transition-colors">
                          {product.title}
                        </h2>
                      </button>
                      <p className="mt-1.5 text-xs text-[#6e6a63]">
                        {product.shortSummary || product.materialsSummary}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#6e6a63] tabular-nums">
                        {product.dimensions}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e6e2da] flex items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-base font-medium text-[#1c1b19] tabular-nums">
                          {formatZar(product.priceZar, settings.currencySymbol)}
                          {product.compareAtZar &&
                            product.compareAtZar > product.priceZar && (
                              <span className="ml-2 text-xs text-[#6e6a63] line-through">
                                {formatZar(
                                  product.compareAtZar,
                                  settings.currencySymbol
                                )}
                              </span>
                            )}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-[#6e6a63] hover:text-[#1c1b19] underline underline-offset-4 cursor-pointer"
                        >
                          View Piece
                        </button>
                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => onAddToCart(product)}
                          className={`px-4 py-2 font-medium transition-colors ${
                            isSoldOut
                              ? 'bg-[#e6e2da] text-[#6e6a63] cursor-not-allowed'
                              : 'bg-[#1c1b19] hover:bg-[#9c6b43] text-white cursor-pointer'
                          }`}
                        >
                          {isSoldOut ? 'Sold Out' : 'Add to Bag'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Rich Category Editorial & Craft Provenance (SEO Content Section) */}
      <section className="bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Craft Provenance & Materials</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] leading-tight">
              About Our {profile.categoryName} in Hermanus & South Africa
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#6e6a63]">
              {profile.editorialNarrative}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              {profile.craftPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#e6e2da] p-5 space-y-2"
                >
                  <h3 className="font-serif text-lg text-[#1c1b19]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6e6a63]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#e6e2da] p-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Signature Materials in This Collection
              </p>
              <ul className="space-y-2 text-xs text-[#1c1b19]">
                {profile.timbersAndMaterials.map((mat) => (
                  <li key={mat} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#9c6b43] shrink-0" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#e6e2da] flex items-start gap-2.5 text-xs text-[#6e6a63]">
                <Truck className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                <span>
                  Showroom Pickup in Hermanus (Free) · Overberg White-Glove (
                  {formatZar(
                    settings.overbergDeliveryZar,
                    settings.currencySymbol
                  )}
                  ) · Cape Town & National Insured Courier
                </span>
              </div>
            </div>

            <div className="bg-[#1c1b19] text-white p-6 space-y-3">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#c79569]">
                <Compass className="w-3.5 h-3.5" />
                <span>Bespoke Commissions</span>
              </div>
              <h3 className="font-serif text-2xl">
                Need Custom Dimensions or Architectural Integration?
              </h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Work directly with Chris Eaton and Brad Greeff (BBG Architectural
                Design) to size any piece to your floorplan.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('commissions')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-[#1c1b19] text-xs font-medium cursor-pointer"
                >
                  <span>Open Commission Estimator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2.5 border border-white/30 text-white text-xs font-medium hover:border-[#c79569] cursor-pointer"
                >
                  Book Showroom Visit
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Category FAQs + Sibling Category Internal Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-14">
        {profile.faqs.length > 0 && (
          <div>
            <div className="pb-6 border-b border-[#e6e2da]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-3xl text-[#1c1b19] mt-1">
                {profile.categoryName} · Craft & Delivery Guide
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {profile.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-[#f6f4f0] border border-[#e6e2da] p-6 space-y-2.5"
                >
                  <h3 className="font-serif text-xl text-[#1c1b19] leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6e6a63]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-8 border-t border-[#e6e2da]">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium mb-4">
            Explore Other Hermanus Collections
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {siblingCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className="p-4 text-left bg-[#f6f4f0] border border-[#e6e2da] hover:border-[#1c1b19] transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <span className="font-serif text-base text-[#1c1b19]">
                  {cat}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#9c6b43] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
