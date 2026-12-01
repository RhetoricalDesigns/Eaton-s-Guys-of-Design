import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, DeliveryMethod, StoreSettings } from '../types';
import { formatZar } from '../data/atelierData';
import { getDeliveryCostZar } from '../lib/studioStore';
import { AtelierVisual } from './AtelierVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  settings: StoreSettings;
  onChangeDeliveryMethod: (method: DeliveryMethod) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  onBrowseCatalogue: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  deliveryMethod,
  settings,
  onChangeDeliveryMethod,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseCatalogue,
}) => {
  if (!isOpen) return null;

  const subtotalZar = items.reduce(
    (sum, item) => sum + item.product.priceZar * item.quantity,
    0
  );
  const deliveryZar =
    items.length > 0 ? getDeliveryCostZar(deliveryMethod, settings) : 0;
  const totalZar = subtotalZar + deliveryZar;

  const fulfillmentOptions: {
    id: DeliveryMethod;
    label: string;
    costText: string;
  }[] = [
    {
      id: 'pickup',
      label:
        settings.freePickupLabel ||
        'Showroom Pickup (22 Long St, Victoria Square)',
      costText: 'Free',
    },
    {
      id: 'overberg',
      label: 'Overberg White-Glove Delivery',
      costText: formatZar(settings.overbergDeliveryZar, settings.currencySymbol),
    },
    {
      id: 'cape_town',
      label: 'Cape Town & Helderberg Delivery',
      costText: formatZar(settings.capeTownDeliveryZar, settings.currencySymbol),
    },
    {
      id: 'national',
      label: 'Nationwide Insured Courier',
      costText: formatZar(settings.nationalDeliveryZar, settings.currencySymbol),
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#1c1b19]/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-white border-l border-[#e6e2da] h-full flex flex-col justify-between shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#e6e2da] flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43]">
              {settings.storeName}
            </p>
            <h2 className="font-serif text-2xl text-[#1c1b19] mt-0.5">
              Your Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bag"
            className="w-10 h-10 flex items-center justify-center border border-[#e6e2da] text-[#6e6a63] hover:text-[#1c1b19] hover:border-[#1c1b19] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#e6e2da]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#9c6b43] mb-3" />
              <p className="font-serif text-2xl text-[#1c1b19]">
                Your Bag is empty
              </p>
              <p className="text-sm text-[#6e6a63] mt-2 max-w-xs">
                Explore handcrafted furniture, 400-year-old driftwood sculptures,
                and forged metalwork from our Hermanus showroom.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalogue();
                }}
                className="mt-6 px-6 py-3 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer"
              >
                Shop the Showroom
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="py-5 flex gap-4">
                <div className="w-24 shrink-0 bg-[#f6f4f0]">
                  <AtelierVisual
                    imageSrc={product.images?.[0] || product.imageSrc}
                    plateKey={product.plateKey}
                    alt={product.imageAlt}
                    sku={product.sku}
                    title={product.title}
                    aspectClass="aspect-square"
                    className="border border-[#e6e2da]"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg leading-snug text-[#1c1b19]">
                        {product.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.title}`}
                        className="text-[#6e6a63] hover:text-[#1c1b19] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-mono text-[#6e6a63] mt-1">
                      {product.sku} · {product.stockStatus}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#e6e2da] bg-[#f6f4f0]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#1c1b19] hover:bg-[#e6e2da] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#1c1b19] hover:bg-[#e6e2da] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-mono text-sm font-medium text-[#1c1b19] tabular-nums">
                      {formatZar(
                        product.priceZar * quantity,
                        settings.currencySymbol
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Delivery Selector */}
        {items.length > 0 && (
          <div className="p-6 bg-[#f6f4f0] border-t border-[#e6e2da] space-y-4">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6e6a63]">
                Collection & Delivery Method
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {fulfillmentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeDeliveryMethod(opt.id)}
                    className={`p-2.5 text-left border transition-colors cursor-pointer ${
                      deliveryMethod === opt.id
                        ? 'bg-white border-[#1c1b19]'
                        : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-[#1c1b19] gap-2">
                      <span className="truncate">{opt.label}</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {opt.costText}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#e6e2da] text-sm">
              <div className="flex justify-between text-[#6e6a63]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatZar(subtotalZar, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-[#6e6a63]">
                <span>Logistics</span>
                <span className="font-mono tabular-nums">
                  {deliveryZar === 0
                    ? 'Complimentary'
                    : formatZar(deliveryZar, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-base font-medium text-[#1c1b19] pt-1">
                <span>Total (ZAR)</span>
                <span className="font-mono tabular-nums">
                  {formatZar(totalZar, settings.currencySymbol)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

