import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { Product, StoreSettings } from '../types';
import { formatZar, STUDIO_CONTACT } from '../data/atelierData';
import { AtelierVisual } from './AtelierVisual';

interface ProductModalProps {
  product: Product | null;
  settings: StoreSettings;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onSubmitProductEnquiry: (payload: {
    product: Product;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    message: string;
  }) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  settings,
  onClose,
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
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const gallery = useMemo(() => {
    if (!product) return [];
    if (product.images && product.images.length > 0) return product.images;
    return product.imageSrc ? [product.imageSrc] : [];
  }, [product]);

  if (!product) return null;

  const activeImageSrc = gallery[selectedImageIdx] || product.imageSrc;
  const isSoldOut = product.stockStatus === 'Sold / Out of Stock';
  const bobShopLink = product.bobShopUrl || settings.bobShopStoreUrl || STUDIO_CONTACT.bobShopUrl;

  const whatsappMessage = encodeURIComponent(
    `Hello Chris & Brad at Eaton's Guys of Design, I would like to enquire about ${product.title} (${product.sku} · ${formatZar(product.priceZar, settings.currencySymbol)}).`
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="provenance-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1c1b19]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-[#e6e2da] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close provenance view"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-white border border-[#e6e2da] text-[#1c1b19] hover:border-[#1c1b19] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Visual Frame & Multi-Image Switcher */}
        <div className="lg:col-span-6 bg-[#f6f4f0] border-b lg:border-b-0 lg:border-r border-[#e6e2da] flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-3">
            <AtelierVisual
              imageSrc={activeImageSrc}
              plateKey={product.plateKey}
              alt={product.imageAlt}
              sku={product.sku}
              dimensions={product.dimensions}
              title={product.title}
              aspectClass="aspect-[4/3] lg:aspect-[4/4]"
              className="border border-[#e6e2da]"
            />

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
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
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6e6a63]">
            <span>
              Fig. — {product.sku} · {product.condition}
            </span>
            {product.verifiedOnBobShop && (
              <a
                href={bobShopLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9c6b43] hover:text-[#1c1b19] underline underline-offset-4"
              >
                <span>Also Verified on Bob Shop</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Right: Accession & Provenance Details */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
              {product.category} · {product.stockStatus}
              {product.stockStatus === 'In Stock' && product.stockQty > 0
                ? ` (${product.stockQty} available)`
                : ''}
            </p>
            <h2
              id="provenance-modal-title"
              className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2 leading-tight"
            >
              {product.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <p className="font-mono text-2xl text-[#1c1b19] font-medium tabular-nums">
                {formatZar(product.priceZar, settings.currencySymbol)}
              </p>
              {product.compareAtZar && product.compareAtZar > product.priceZar && (
                <p className="font-mono text-sm text-[#6e6a63] line-through tabular-nums">
                  {formatZar(product.compareAtZar, settings.currencySymbol)}
                </p>
              )}
              <span className="text-xs text-[#6e6a63]">
                {settings.vatMode}
              </span>
            </div>

            {product.depositNote && (
              <p className="mt-2 text-xs text-[#9c6b43]">{product.depositNote}</p>
            )}

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#6e6a63]">
              {product.provenanceStory}
            </p>

            {/* Accession Specification List */}
            <dl className="mt-6 border-t border-[#e6e2da] divide-y divide-[#e6e2da] text-sm">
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
                  Materials
                </dt>
                <dd className="col-span-2 text-[#1c1b19]">
                  {product.materialsSummary}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                  Finish
                </dt>
                <dd className="col-span-2 text-[#1c1b19]">{product.finishSpec}</dd>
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

            {/* Collection & Courier Note */}
            <div className="mt-5 p-4 bg-[#f6f4f0] border border-[#e6e2da] flex items-start gap-3 text-xs text-[#6e6a63]">
              <Truck className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[#1c1b19] font-medium">
                  {settings.freePickupLabel}
                </p>
                <p>
                  Overberg ({formatZar(settings.overbergDeliveryZar, settings.currencySymbol)}), Cape Town (
                  {formatZar(settings.capeTownDeliveryZar, settings.currencySymbol)}), or Nationwide courier (
                  {formatZar(settings.nationalDeliveryZar, settings.currencySymbol)}) at checkout.
                </p>
              </div>
            </div>

            {/* Inline Quick Piece Enquiry */}
            {enquiryOpen && (
              <div className="mt-5 p-4 bg-[#f6f4f0] border border-[#9c6b43]">
                {enquirySent ? (
                  <div className="flex items-start gap-2.5 text-xs text-[#1c1b19]">
                    <CheckCircle2 className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">
                        Enquiry dispatched to Chris & Brad’s Studio Desk
                      </p>
                      <p className="text-[#6e6a63] mt-0.5">
                        Logged in the Studio Notification Hub for follow-up.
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
                      placeholder="Phone / WhatsApp (optional)"
                      className="w-full px-3 py-2 bg-white border border-[#e6e2da] text-xs font-mono focus:border-[#1c1b19] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={enqMessage}
                      onChange={(e) => setEnqMessage(e.target.value)}
                      placeholder="Ask about custom sizing, timber tone, or showroom viewing..."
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
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-5 border-t border-[#e6e2da] space-y-2.5">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isSoldOut}
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium transition-colors ${
                  isSoldOut
                    ? 'bg-[#e6e2da] text-[#6e6a63] cursor-not-allowed'
                    : 'bg-[#1c1b19] hover:bg-[#35322e] text-white cursor-pointer'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isSoldOut ? 'Sold / Out of Stock' : 'Add to Bag'}</span>
              </button>
              <a
                href={`${STUDIO_CONTACT.whatsappUrl}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#9c6b43] text-[#1c1b19] hover:bg-[#f6f4f0] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#9c6b43]" />
                <span>WhatsApp</span>
              </a>
            </div>
            {!enquiryOpen && (
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 py-2 text-xs text-[#6e6a63] hover:text-[#1c1b19] underline underline-offset-4 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#9c6b43]" />
                <span>Send Quick Email / Stock Enquiry to Studio</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

