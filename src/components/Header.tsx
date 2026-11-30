import React, { useState } from 'react';
import { LayoutDashboard, Menu, ShoppingBag, X } from 'lucide-react';
import { RouteView } from '../types';

interface HeaderProps {
  currentView: RouteView;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  cartCount: number;
  unreadNotifications?: number;
  storeName?: string;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; view: RouteView; sectionId?: string }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Shop Online', view: 'shop' },
  { label: 'Collections', view: 'home', sectionId: 'collections-grid' },
  { label: 'Bespoke', view: 'home', sectionId: 'commission-estimator' },
  { label: 'Studio & BBG', view: 'about' },
  { label: 'Contact', view: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  unreadNotifications = 0,
  storeName = 'Eaton’s Guys of Design',
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: RouteView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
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
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === item.view && !item.sectionId;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.view, item.sectionId)}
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

          {/* Zone 3: Studio Dashboard & Shopping Bag */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 border border-[#e6e2da] bg-[#f6f4f0] hover:border-[#1c1b19] text-[#1c1b19] text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#9c6b43]" aria-hidden="true" />
              <span>Studio Dashboard</span>
              {unreadNotifications > 0 && (
                <span className="font-mono text-[11px] text-[#9c6b43] tabular-nums">
                  ({unreadNotifications})
                </span>
              )}
            </button>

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
          <div className="relative z-10 w-80 max-w-[85vw] bg-white border-r border-[#e6e2da] h-full flex flex-col justify-between p-6">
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
              <div className="mt-6 flex flex-col divide-y divide-[#e6e2da]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.view, item.sectionId)}
                    className="py-4 text-left font-serif text-2xl text-[#1c1b19] hover:text-[#9c6b43] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleNavClick('admin')}
                  className="py-4 text-left font-serif text-2xl text-[#9c6b43] hover:text-[#1c1b19] transition-colors cursor-pointer flex items-center justify-between"
                >
                  <span>Studio Dashboard</span>
                  {unreadNotifications > 0 && (
                    <span className="font-mono text-xs bg-[#1c1b19] text-white px-2 py-0.5">
                      {unreadNotifications}
                    </span>
                  )}
                </button>
              </div>
            </div>
            <div className="pt-6 border-t border-[#e6e2da] text-xs text-[#6e6a63] space-y-1">
              <p className="font-medium text-[#1c1b19]">98 Bergsig Street</p>
              <p>Sandbaai Industria, Hermanus, 7200</p>
              <p className="font-mono pt-1">071 448 2218</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

