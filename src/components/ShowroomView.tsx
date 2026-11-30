import React, { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw } from 'lucide-react';
import {
  AvailabilityFilter,
  Product,
  ProductCategory,
  StoreSettings,
  TimberMedium,
} from '../types';
import { formatZar, STUDIO_CONTACT } from '../data/atelierData';
import { AtelierVisual } from './AtelierVisual';

interface ShowroomViewProps {
  initialCategory: ProductCategory;
  catalogue: Product[];
  categories: string[];
  settings: StoreSettings;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenDriveArchive: () => void;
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

export const ShowroomView: React.FC<ShowroomViewProps> = ({
  initialCategory,
  catalogue,
  categories,
  settings,
  onInspectProduct,
  onAddToCart,
  onOpenDriveArchive,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>(initialCategory);
  const [selectedMedium, setSelectedMedium] =
    useState<TimberMedium>('All Media');
  const [selectedAvailability, setSelectedAvailability] =
    useState<AvailabilityFilter>('All');

  const categoryTabs = useMemo(
    () => ['All Pieces', ...categories],
    [categories]
  );

  const publishedCatalogue = useMemo(
    () => catalogue.filter((item) => item.publishStatus === 'Published'),
    [catalogue]
  );

  const filteredProducts = useMemo(() => {
    return publishedCatalogue.filter((item) => {
      const catMatch =
        selectedCategory === 'All Pieces' || item.category === selectedCategory;
      const medMatch =
        selectedMedium === 'All Media' || item.medium === selectedMedium;
      const availMatch =
        selectedAvailability === 'All' ||
        (selectedAvailability === 'In Showroom Now' &&
          item.stockStatus === 'In Stock') ||
        (selectedAvailability === 'Made to Order' &&
          item.stockStatus === 'Made to Order');
      return catMatch && medMatch && availMatch;
    });
  }, [
    publishedCatalogue,
    selectedCategory,
    selectedMedium,
    selectedAvailability,
  ]);

  const resetFilters = () => {
    setSelectedCategory('All Pieces');
    setSelectedMedium('All Media');
    setSelectedAvailability('All');
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
        {/* Page Header */}
        <div className="pb-8 border-b border-[#e6e2da] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
              {settings.showroomAddress}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-2">
              Shop the Showroom
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#6e6a63] max-w-2xl">
              Handcrafted dining tables, custom American Ash cabinetry,
              400-year-old sandblasted driftwood sculptures, and forged
              metalwork from our Hermanus studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDriveArchive}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#1c1b19] bg-white hover:bg-[#1c1b19] hover:text-white text-xs font-medium text-[#1c1b19] whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Browse “Eaton’s” Google Drive</span>
            </button>

            <a
              href={settings.bobShopStoreUrl || STUDIO_CONTACT.bobShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#e6e2da] bg-[#f6f4f0] hover:border-[#1c1b19] text-xs font-medium text-[#1c1b19] whitespace-nowrap transition-colors"
            >
              <span>Verified Bob Shop Storefront</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#9c6b43]" />
            </a>
          </div>
        </div>

        {/* Clean Showroom Filter Bar */}
        <div className="py-6 border-b border-[#e6e2da] space-y-4">
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                      : 'bg-[#f6f4f0] text-[#1c1b19] border-[#e6e2da] hover:border-[#1c1b19]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#6e6a63] mr-1">
                Medium:
              </span>
              {MEDIA_FILTERS.map((medium) => {
                const active = selectedMedium === medium;
                return (
                  <button
                    key={medium}
                    type="button"
                    onClick={() => setSelectedMedium(medium)}
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#9c6b43] text-white border-[#9c6b43]'
                        : 'bg-white text-[#6e6a63] border-[#e6e2da] hover:text-[#1c1b19]'
                    }`}
                  >
                    {medium}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#6e6a63] mr-1">
                Availability:
              </span>
              {AVAILABILITY_FILTERS.map((avail) => {
                const active = selectedAvailability === avail;
                return (
                  <button
                    key={avail}
                    type="button"
                    onClick={() => setSelectedAvailability(avail)}
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                        : 'bg-white text-[#6e6a63] border-[#e6e2da] hover:text-[#1c1b19]'
                    }`}
                  >
                    {avail}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="py-5 flex items-center justify-between text-xs text-[#6e6a63]">
          <p className="font-mono tabular-nums">
            Showing {filteredProducts.length} of {publishedCatalogue.length}{' '}
            published pieces
          </p>
          {(selectedCategory !== 'All Pieces' ||
            selectedMedium !== 'All Media' ||
            selectedAvailability !== 'All') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[#1c1b19] hover:text-[#9c6b43] font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Clean Incanda-style Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#f6f4f0] border border-[#e6e2da] p-12 text-center">
            <p className="font-serif text-2xl text-[#1c1b19]">
              No showroom pieces match this exact filter combination
            </p>
            <p className="text-sm text-[#6e6a63] mt-2">
              Reset your filters or commission a custom build in your preferred
              timber and finish.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-3 bg-[#1c1b19] text-white text-xs font-medium cursor-pointer"
            >
              Show All {publishedCatalogue.length} Studio Pieces
            </button>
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
                      aspectClass="aspect-[4/3]"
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
                        {product.verifiedOnBobShop && (
                          <p className="text-[10px] text-[#9c6b43]">
                            Also Verified on Bob Shop
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-[#6e6a63] hover:text-[#1c1b19] underline underline-offset-4 cursor-pointer"
                        >
                          Provenance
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
      </div>
    </div>
  );
};

