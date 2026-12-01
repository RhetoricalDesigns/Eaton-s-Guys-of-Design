import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  Product,
  ProductCategory,
  RouteView,
  StoreSettings,
} from '../types';
import { formatZar, STUDIO_CONTACT } from '../data/atelierData';
import { AtelierVisual } from './AtelierVisual';

interface ProductDetailViewProps {
  product: Product;
  catalogue: Product[];
  settings: StoreSettings;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onSubmitProductEnquiry: (payload: {
    product: Product;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    message: string;
  }) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  catalogue,
  settings,
  onNavigate,
  onSelectCategory,
  onInspectProduct,
  onAddToCart,
  onSubmitProductEnquiry,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);
  const [enqName, setEnqName] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqMessage, setEnqMessage] = useState('');

  useEffect(() => {
    setSelectedImageIdx(0);
    setEnquiryOpen(false);
    setEnquirySent(false);
  }, [product.id]);

  const gallery = useMemo(() => {
    if (product.images && product.images.length > 0) return product.images;
    return product.imageSrc ? [product.imageSrc] : [];
  }, [product]);

  const relatedProducts = useMemo(() => {
    const published = catalogue.filter(
      (p) => p.publishStatus === 'Published' && p.id !== product.id
    );
    const sameCat = published.filter((p) => p.category === product.category);
    const others = published.filter((p) => p.category !== product.category);
    return [...sameCat, ...others].slice(0, 4);
  }, [catalogue, product]);

  const activeImageSrc = gallery[selectedImageIdx] || product.imageSrc;
  const isSoldOut = product.stockStatus === 'Sold / Out of Stock';
  const whatsappMessage = encodeURIComponent(
    `Hello Chris & Brad at Eaton's Guys of Design (Hermanus), I would like to enquire about ${product.title} (${product.sku} · ${formatZar(product.priceZar, settings.currencySymbol)}).`
  );

  const handleSendQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitProductEnquiry({
      product,
      customerName: enqName.trim(),
      customerEmail: enqEmail.trim(),
      customerPhone: enqPhone.trim(),
      message:
        enqMessage.trim() ||
        `Enquiring about availability / custom dimensions for ${product.title} (${product.sku}).`,
    });
    setEnquirySent(true);
    setEnqName('');
    setEnqEmail('');
    setEnqPhone('');
    setEnqMessage('');
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-14">
        {/* Breadcrumb & Back Trail */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e6e2da]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#6e6a63]"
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
              onClick={() => onSelectCategory(product.category)}
              className="hover:text-[#1c1b19] cursor-pointer"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1c1b19] font-medium truncate max-w-[260px] sm:max-w-none">
              {product.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onSelectCategory(product.category)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1c1b19] hover:text-[#9c6b43] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {product.category}</span>
          </button>
        </div>

        {/* Main 2-Column Single Product Architecture */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#f6f4f0] border border-[#e6e2da] p-4 sm:p-6">
              <AtelierVisual
                imageSrc={activeImageSrc}
                plateKey={product.plateKey}
                alt={product.imageAlt}
                sku={product.sku}
                dimensions={product.dimensions}
                title={product.title}
                aspectClass="aspect-[4/5] lg:aspect-square"
              />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-square overflow-hidden border cursor-pointer transition-colors ${
                      selectedImageIdx === idx
                        ? 'border-[#1c1b19]'
                        : 'border-[#e6e2da] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} view ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6e6a63] pt-1">
              <span className="font-mono">
                SKU: {product.sku} · {product.condition}
              </span>
            </div>
          </div>

          {/* Right Specifications & Purchase Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                {product.category} · {product.stockStatus}
                {product.stockStatus === 'In Stock' && product.stockQty > 0
                  ? ` (${product.stockQty} available in Hermanus)`
                  : ''}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#1c1b19] mt-2 leading-tight">
                {product.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <p className="font-mono text-3xl text-[#1c1b19] font-medium tabular-nums">
                  {formatZar(product.priceZar, settings.currencySymbol)}
                </p>
                {product.compareAtZar &&
                  product.compareAtZar > product.priceZar && (
                    <p className="font-mono text-base text-[#6e6a63] line-through tabular-nums">
                      {formatZar(product.compareAtZar, settings.currencySymbol)}
                    </p>
                  )}
                <span className="text-xs text-[#6e6a63]">
                  {settings.vatMode}
                </span>
              </div>

              {product.depositNote && (
                <p className="mt-2 text-xs text-[#9c6b43]">
                  {product.depositNote}
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#6e6a63]">
              {product.provenanceStory}
            </p>

            {/* Primary Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => onAddToCart(product)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium transition-colors ${
                    isSoldOut
                      ? 'bg-[#e6e2da] text-[#6e6a63] cursor-not-allowed'
                      : 'bg-[#1c1b19] hover:bg-[#35322e] text-white cursor-pointer'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {isSoldOut ? 'Sold / Out of Stock' : 'Add Piece to Bag'}
                  </span>
                </button>
                <a
                  href={`${STUDIO_CONTACT.whatsappUrl}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#9c6b43] text-[#1c1b19] hover:bg-[#f6f4f0] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#9c6b43]" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>

              {!enquiryOpen && (
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 border border-[#e6e2da] bg-[#f6f4f0]/60 text-xs text-[#1c1b19] hover:border-[#1c1b19] cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9c6b43]" />
                  <span>
                    Request Custom Dimensions or Direct Email & WhatsApp Alert
                  </span>
                </button>
              )}
            </div>

            {/* Inline Quick Piece Enquiry */}
            {enquiryOpen && (
              <div className="p-5 bg-[#f6f4f0] border border-[#9c6b43]">
                {enquirySent ? (
                  <div className="flex items-start gap-2.5 text-xs text-[#1c1b19]">
                    <CheckCircle2 className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">
                        Enquiry dispatched via Email & WhatsApp to Chris & Brad
                      </p>
                      <p className="text-[#6e6a63] mt-0.5">
                        Logged in the Studio Notification Hub for prompt
                        follow-up.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSendQuickEnquiry} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-[#1c1b19]">
                        Direct Piece Enquiry ({product.sku})
                      </p>
                      <button
                        type="button"
                        onClick={() => setEnquiryOpen(false)}
                        className="text-[11px] text-[#6e6a63] underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={enqName}
                        onChange={(e) => setEnqName(e.target.value)}
                        placeholder="Your name"
                        className="px-3 py-2 bg-white border border-[#e6e2da] text-xs focus:border-[#1c1b19] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={enqEmail}
                        onChange={(e) => setEnqEmail(e.target.value)}
                        placeholder="Email address"
                        className="px-3 py-2 bg-white border border-[#e6e2da] text-xs focus:border-[#1c1b19] focus:outline-none"
                      />
                    </div>
                    <input
                      type="tel"
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      placeholder="Phone / WhatsApp (+27 ...)"
                      className="w-full px-3 py-2 bg-white border border-[#e6e2da] text-xs font-mono focus:border-[#1c1b19] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={enqMessage}
                      onChange={(e) => setEnqMessage(e.target.value)}
                      placeholder="Ask about custom length, timber tone, or Hermanus showroom viewing..."
                      className="w-full px-3 py-2 bg-white border border-[#e6e2da] text-xs focus:border-[#1c1b19] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Piece Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Accession & Specification Table */}
            <dl className="border-t border-[#e6e2da] divide-y divide-[#e6e2da] text-sm">
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                  Dimensions
                </dt>
                <dd className="col-span-2 font-mono text-xs sm:text-sm text-[#1c1b19] tabular-nums">
                  {product.dimensions}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                  Timber / Medium
                </dt>
                <dd className="col-span-2 text-[#1c1b19]">
                  {product.materialsSummary} ({product.medium})
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                  Finish Spec
                </dt>
                <dd className="col-span-2 text-[#1c1b19]">
                  {product.finishSpec}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                  Lead Time
                </dt>
                <dd className="col-span-2 text-[#1c1b19] font-medium">
                  {product.leadTime}
                </dd>
              </div>
            </dl>

            {/* Hermanus Pickup & National Delivery Box */}
            <div className="p-4 bg-[#f6f4f0] border border-[#e6e2da] space-y-2.5 text-xs text-[#6e6a63]">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-[#1c1b19] font-medium">
                    {settings.freePickupLabel}
                  </p>
                  <p>
                    Overberg white-glove (
                    {formatZar(
                      settings.overbergDeliveryZar,
                      settings.currencySymbol
                    )}
                    ), Cape Town & Helderberg (
                    {formatZar(
                      settings.capeTownDeliveryZar,
                      settings.currencySymbol
                    )}
                    ), or nationwide crated South African courier (
                    {formatZar(
                      settings.nationalDeliveryZar,
                      settings.currencySymbol
                    )}
                    ).
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-[#e6e2da]">
                <ShieldCheck className="w-4 h-4 text-[#9c6b43] shrink-0" />
                <span>
                  Crafted at our Hermanus & Sandbaai studio · PayFast, Yoco,
                  EFT, or 50% Showroom Deposit accepted.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces Grid */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#e6e2da]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#e6e2da]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                  Curated Companions
                </p>
                <h2 className="font-serif text-3xl text-[#1c1b19] mt-1">
                  More Bespoke & Rustic Pieces from Hermanus
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory(product.category)}
                className="text-xs font-medium text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4 cursor-pointer"
              >
                Explore All {product.category}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => {
                const relImg = rel.images?.[0] || rel.imageSrc;
                return (
                  <article key={rel.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(rel)}
                      className="w-full text-left bg-[#f6f4f0] overflow-hidden cursor-pointer block"
                    >
                      <AtelierVisual
                        imageSrc={relImg}
                        plateKey={rel.plateKey}
                        alt={rel.imageAlt}
                        sku={rel.sku}
                        dimensions={rel.dimensions}
                        title={rel.title}
                        aspectClass="aspect-[4/5]"
                      />
                    </button>
                    <div className="pt-3 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#6e6a63]">
                          {rel.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => onInspectProduct(rel)}
                          className="mt-1 text-left cursor-pointer block"
                        >
                          <h3 className="font-serif text-lg text-[#1c1b19] group-hover:text-[#9c6b43] leading-snug">
                            {rel.title}
                          </h3>
                        </button>
                      </div>
                      <p className="mt-2 font-mono text-sm text-[#1c1b19] tabular-nums">
                        {formatZar(rel.priceZar, settings.currencySymbol)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
