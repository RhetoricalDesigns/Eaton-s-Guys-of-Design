import React, { useState } from 'react';
import {
  ChevronDown,
  Menu,
  ShoppingBag,
  X,
} from 'lucide-react';
import { ProductCategory, RouteView } from '../types';
import { CATEGORY_SEO_PROFILES } from '../data/categorySeoData';

interface HeaderProps {
  currentView: RouteView;
  activeCategory?: ProductCategory;
  categories?: string[];
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onSelectCategory?: (category: ProductCategory) => void;
  cartCount: number;
  storeName?: string;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; view: RouteView }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Showroom', view: 'shop' },
  { label: 'Commissions', view: 'commissions' },
  { label: 'About', view: 'about' },
  { label: 'Contact', view: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  activeCategory,
  categories,
  onNavigate,
  onSelectCategory,
  cartCount,
  storeName = 'Eaton’s Guys of Design',
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  const categoryList =
    categories && categories.length > 0
      ? categories
      : CATEGORY_SEO_PROFILES.map((p) => p.categoryName);

  const handleNavClick = (view: RouteView, sectionId?: string) => {
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
    onNavigate(view, sectionId);
  };

  const handleCategoryClick = (category: ProductCategory) => {
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
    if (onSelectCategory) {
      onSelectCategory(category);
    } else {
      onNavigate('category');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#1c1b19] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c1b19] cursor-pointer"
          >
            {storeName}
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#6e6a63]"
          >
            {NAV_ITEMS.slice(0, 2).map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c1b19] ${
                    isActive
                      ? 'text-[#1c1b19] border-[#1c1b19]'
                      : 'border-transparent hover:text-[#1c1b19] hover:border-[#9c6b43]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Collections Dropdown (All 6 Bespoke SEO Categories) */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={collectionsOpen}
                onClick={() => setCollectionsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer ${
                  currentView === 'category'
                    ? 'text-[#1c1b19] border-[#1c1b19]'
                    : 'border-transparent hover:text-[#1c1b19] hover:border-[#9c6b43]'
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {collectionsOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white border border-[#e6e2da] shadow-lg p-2 divide-y divide-[#e6e2da]/60">
                    {categoryList.map((cat) => {
                      const isCatActive =
                        currentView === 'category' && activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleCategoryClick(cat)}
                          className={`w-full px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer block ${
                            isCatActive
                              ? 'bg-[#f6f4f0] text-[#1c1b19] font-medium'
                              : 'text-[#6e6a63] hover:bg-[#f6f4f0] hover:text-[#1c1b19]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => handleNavClick('shop')}
                      className="w-full px-3.5 py-2.5 text-left text-[11px] uppercase tracking-[0.14em] text-[#9c6b43] hover:bg-[#f6f4f0] font-medium cursor-pointer block"
                    >
                      View All Showroom Pieces →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {NAV_ITEMS.slice(2).map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c1b19] ${
                    isActive
                      ? 'text-[#1c1b19] border-[#1c1b19]'
                      : 'border-transparent hover:text-[#1c1b19] hover:border-[#9c6b43]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Shopping Bag */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1b19]"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono tabular-nums text-white/80">
                ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#e6e2da] bg-white text-[#1c1b19] hover:border-[#1c1b19] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#1c1b19]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white border-r border-[#e6e2da] h-full flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#e6e2da]">
                <span className="font-serif text-xl text-[#1c1b19]">
                  {storeName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#6e6a63] hover:text-[#1c1b19]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-5 flex flex-col divide-y divide-[#e6e2da]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.view)}
                    className="py-3.5 text-left font-serif text-2xl text-[#1c1b19] hover:text-[#9c6b43] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}

                <div className="py-3.5 space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                    Collections (Hermanus)
                  </p>
                  <div className="flex flex-col gap-1.5 pl-1">
                    {categoryList.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleCategoryClick(cat)}
                        className="py-1 text-left text-xs text-[#6e6a63] hover:text-[#1c1b19] cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
            <div className="pt-6 border-t border-[#e6e2da] text-xs text-[#6e6a63] space-y-1">
              <p className="font-medium text-[#1c1b19]">
                22 Long St, Victoria Square
              </p>
              <p>Hermanus, 7200 · Workshop & showroom in Sandbaai</p>
              <p className="font-mono pt-1">+27 71 448 2218 / +27 73 885 7402</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

