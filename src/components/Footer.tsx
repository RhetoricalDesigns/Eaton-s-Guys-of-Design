import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import {
  LegalDocType,
  ProductCategory,
  RouteView,
  StoreSettings,
} from '../types';
import { STUDIO_CONTACT } from '../data/atelierData';
import { CATEGORY_SEO_PROFILES } from '../data/categorySeoData';

interface FooterProps {
  settings?: StoreSettings;
  categories?: string[];
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onSelectCategory?: (category: ProductCategory) => void;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onOpenDriveArchive: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  categories,
  onNavigate,
  onSelectCategory,
  onOpenLegal,
  onOpenDriveArchive,
}) => {
  const brandName = settings?.storeName || STUDIO_CONTACT.brandName;
  const alias = settings?.tradingAlias || STUDIO_CONTACT.studioAlias;
  const address =
    settings?.showroomAddress ||
    `${STUDIO_CONTACT.streetAddress}, ${STUDIO_CONTACT.cityPostal}`;
  const hours =
    settings?.tradingHoursSummary ||
    'Mon–Fri 08:00–17:00 · Sat & Public Holidays 08:00–15:00 · Sun Closed';


  const footerCategories =
    categories && categories.length > 0
      ? categories
      : CATEGORY_SEO_PROFILES.map((p) => p.categoryName);

  return (
    <footer className="bg-[#1c1b19] text-[#efece6] border-t border-[#1c1b19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Colophon */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#c79569] font-medium">
              {alias}
            </p>
            <h2 className="font-serif text-3xl text-white">{brandName}</h2>
            <p className="font-serif italic text-base text-white/80">
              “{STUDIO_CONTACT.tagline}”
            </p>
            <p className="text-xs leading-relaxed text-white/70 max-w-sm">
              {address} ({STUDIO_CONTACT.spacesNote}). Exclusive rustic timber
              furniture, 400-year coastal driftwood sculpture, antique
              reinvention, forged metalwork, and BBG Architectural Design
              delivered across South Africa.
            </p>
          </div>

          {/* SEO Category Collections */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#c79569] font-medium">
              Hermanus Collections
            </p>
            <ul className="space-y-2 text-xs text-white/80">
              {footerCategories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategory
                        ? onSelectCategory(cat)
                        : onNavigate('shop')
                    }
                    className="hover:text-white underline-offset-4 hover:underline cursor-pointer text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#c79569] font-medium">
              Studio Pages
            </p>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  Shop Showroom
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('commissions')}
                  className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  Commissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  Visit & Consult
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Channels & Verified Storefronts */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#c79569] font-medium">
              Direct Channels & Trading Hours
            </p>
            <div className="space-y-2 text-xs text-white/75">
              <p>{hours}</p>
              <p className="font-mono text-white">
                Tel / WhatsApp: {STUDIO_CONTACT.phoneDisplay}
              </p>
              <p className="font-mono">{STUDIO_CONTACT.chrisEmail}</p>
            </div>

            <div className="pt-3 flex flex-wrap gap-2.5 text-xs">
              <a
                href={STUDIO_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/25 hover:border-[#c79569] text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3 text-[#c79569]" />
              </a>

              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#c79569] text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#c79569]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & POPIA Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {brandName}. All rights reserved.
            Hermanus, Western Cape.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-white/45 hover:text-white/80 underline-offset-4 hover:underline cursor-pointer"
            >
              Studio Login
            </button>
            <button
              type="button"
              onClick={onOpenDriveArchive}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Google Drive Studio Archive
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy (POPIA)
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('returns')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Returns & Bespoke Commission Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

