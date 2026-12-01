import React, { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Landmark,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  CartItem,
  DeliveryMethod,
  OrderRecord,
  PaymentMethod,
  RouteView,
  StoreSettings,
} from '../types';
import { formatZar } from '../data/atelierData';
import {
  getDeliveryCostZar,
  getDeliveryLabel,
  normalizePhoneForWhatsapp,
} from '../lib/studioStore';
import { AtelierVisual } from './AtelierVisual';

interface CheckoutViewProps {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  settings: StoreSettings;
  onChangeDeliveryMethod: (method: DeliveryMethod) => void;
  onCreateOrder: (payload: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    fulfillmentType: DeliveryMethod;
    shippingAddress: string;
    deliveryNotes?: string;
    paymentMethod: PaymentMethod;
    items: CartItem[];
    subtotalZar: number;
    deliveryZar: number;
    totalZar: number;
  }) => OrderRecord;
  onNavigate: (view: RouteView) => void;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  payfast: 'PayFast Instant Checkout',
  yoco: 'Yoco Card / Mobile Payment',
  eft: 'EFT Bank Transfer',
  cash_deposit: 'Cash / Showroom Deposit',
};

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  deliveryMethod,
  settings,
  onChangeDeliveryMethod,
  onCreateOrder,
  onNavigate,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [suburbCity, setSuburbCity] = useState('');
  const [province, setProvince] = useState('Western Cape');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('payfast');
  const [createdOrder, setCreatedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const subtotalZar = items.reduce(
    (sum, item) => sum + item.product.priceZar * item.quantity,
    0
  );
  const deliveryZar =
    items.length > 0 ? getDeliveryCostZar(deliveryMethod, settings) : 0;
  const totalZar = subtotalZar + deliveryZar;

  const fulfillmentOptions: {
    id: DeliveryMethod;
    title: string;
    detail: string;
    cost: number;
  }[] = [
    {
      id: 'pickup',
      title: 'Hermanus Showroom Pickup',
      detail: `${settings.showroomAddress} · Free`,
      cost: 0,
    },
    {
      id: 'overberg',
      title: 'Overberg White-Glove',
      detail: `Hermanus, Onrus, Stanford, Kleinmond · ${formatZar(settings.overbergDeliveryZar, settings.currencySymbol)}`,
      cost: settings.overbergDeliveryZar,
    },
    {
      id: 'cape_town',
      title: 'Cape Town & Helderberg',
      detail: `Greater Cape Town & Winelands · ${formatZar(settings.capeTownDeliveryZar, settings.currencySymbol)}`,
      cost: settings.capeTownDeliveryZar,
    },
    {
      id: 'national',
      title: 'Nationwide Insured Courier',
      detail: `Custom timber crating across SA · ${formatZar(settings.nationalDeliveryZar, settings.currencySymbol)}`,
      cost: settings.nationalDeliveryZar,
    },
  ];

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim()
    ) {
      setFormError(
        'Please provide your full name, email address, and telephone number.'
      );
      return;
    }

    if (
      deliveryMethod !== 'pickup' &&
      (!streetAddress.trim() || !suburbCity.trim() || !postalCode.trim())
    ) {
      setFormError(
        'Please complete your South African delivery address and postal code.'
      );
      return;
    }

    const shippingAddress =
      deliveryMethod === 'pickup'
        ? settings.freePickupLabel ||
          `Showroom Pickup — ${settings.showroomAddress}`
        : `${streetAddress.trim()}, ${suburbCity.trim()}, ${province}, ${postalCode.trim()}`;

    const order = onCreateOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      fulfillmentType: deliveryMethod,
      shippingAddress,
      deliveryNotes: deliveryNotes.trim() || undefined,
      paymentMethod,
      items: [...items],
      subtotalZar,
      deliveryZar,
      totalZar,
    });

    setCreatedOrder(order);
  };

  if (createdOrder) {
    const formattedDate = new Date(createdOrder.createdAt).toLocaleDateString(
      'en-ZA',
      {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }
    );

    return (
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 lg:py-20">
          <div className="bg-[#f6f4f0] border border-[#e6e2da] p-8 sm:p-12">
            <div className="flex items-start gap-4 pb-6 border-b border-[#e6e2da]">
              <CheckCircle2 className="w-8 h-8 text-[#1c1b19] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                  Studio Order Confirmation Receipt
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-1">
                  Order {createdOrder.id} Confirmed
                </h1>
                <p className="text-sm text-[#6e6a63] mt-2">
                  Thank you, {createdOrder.customerName}. {settings.storeName} has
                  logged your order on {formattedDate} and dispatched studio
                  alerts via email and WhatsApp.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#e6e2da] text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6e6a63]">
                  Client Details
                </p>
                <p className="font-medium text-[#1c1b19] mt-1">
                  {createdOrder.customerName}
                </p>
                <p className="text-[#6e6a63]">{createdOrder.customerEmail}</p>
                <p className="font-mono text-xs text-[#6e6a63] mt-0.5">
                  {createdOrder.customerPhone}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6e6a63]">
                  Collection / Delivery
                </p>
                <p className="text-[#1c1b19] mt-1">
                  {createdOrder.shippingAddress}
                </p>
                <p className="text-xs text-[#9c6b43] mt-1">
                  Payment: {PAYMENT_LABELS[createdOrder.paymentMethod]} ·{' '}
                  {createdOrder.paymentStatus}
                </p>
              </div>
            </div>

            {(createdOrder.paymentMethod === 'eft' ||
              createdOrder.paymentMethod === 'cash_deposit') && (
              <div className="my-6 p-4 bg-white border border-[#e6e2da] text-xs text-[#1c1b19] space-y-1.5">
                <p className="font-medium">
                  {createdOrder.paymentMethod === 'eft'
                    ? 'Studio EFT Banking Instructions'
                    : 'Showroom Cash / Card Deposit Instructions'}
                </p>
                <p className="text-[#6e6a63]">
                  {createdOrder.paymentMethod === 'eft'
                    ? settings.eftBankInstructions
                    : settings.cashDepositInstructions}
                </p>
                <p>
                  Order Reference:{' '}
                  <span className="font-mono font-medium">{createdOrder.id}</span>
                </p>
              </div>
            )}

            <div className="py-6 divide-y divide-[#e6e2da]">
              {createdOrder.items.map((item) => (
                <div
                  key={item.productId}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-serif text-lg text-[#1c1b19]">
                      {item.title}
                    </p>
                    <p className="font-mono text-xs text-[#6e6a63]">
                      {item.sku} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-mono text-[#1c1b19] tabular-nums">
                    {formatZar(
                      item.priceZar * item.quantity,
                      settings.currencySymbol
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#e6e2da] space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6e6a63]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatZar(createdOrder.subtotalZar, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-[#6e6a63]">
                <span>
                  Logistics ({getDeliveryLabel(createdOrder.fulfillmentType, settings)})
                </span>
                <span className="font-mono tabular-nums">
                  {createdOrder.deliveryZar === 0
                    ? 'Complimentary Pickup'
                    : formatZar(createdOrder.deliveryZar, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-medium text-[#1c1b19] pt-2">
                <span>Total (ZAR)</span>
                <span className="font-mono tabular-nums">
                  {formatZar(createdOrder.totalZar, settings.currencySymbol)}
                </span>
              </div>
              <p className="text-[11px] text-[#6e6a63] pt-1">
                {settings.vatMode} — {settings.vatNote}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#e6e2da] flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${normalizePhoneForWhatsapp(settings.primaryWhatsappNumber || '+27 71 448 2218')}?text=${encodeURIComponent(
                  `Hello Chris & Brad, I have just placed Order ${createdOrder.id} (${formatZar(createdOrder.totalZar, settings.currencySymbol)}) for ${createdOrder.items.map((i) => `${i.quantity}x ${i.title}`).join(', ')}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order Ref via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="px-6 py-3 border border-[#e6e2da] bg-white hover:border-[#1c1b19] text-xs font-medium text-[#1c1b19] cursor-pointer"
              >
                Return to Showroom Catalogue
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-6 py-3 border border-[#e6e2da] bg-white hover:border-[#1c1b19] text-xs font-medium text-[#1c1b19] cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#6e6a63] hover:text-[#1c1b19] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Showroom Catalogue</span>
        </button>

        <div className="pb-8 border-b border-[#e6e2da]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
            South African Checkout · {settings.storeName}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-2">
            Complete Your Acquisition
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 bg-[#f6f4f0] border border-[#e6e2da] p-12 text-center">
            <p className="font-serif text-2xl text-[#1c1b19]">
              Your Bag is currently empty
            </p>
            <p className="text-sm text-[#6e6a63] mt-2">
              Select a piece from our Hermanus showroom before proceeding to
              checkout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="mt-6 px-6 py-3 bg-[#1c1b19] text-white text-xs font-medium cursor-pointer"
            >
              Browse Showroom Catalogue
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitOrder}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-8 bg-[#f6f4f0] border border-[#e6e2da] p-6 sm:p-8">
              {formError && (
                <div className="p-4 bg-white border border-[#9c6b43] text-xs text-[#1c1b19]">
                  {formError}
                </div>
              )}

              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#1c1b19]">
                  01. Client Contact Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Jean-Denis Sacre"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="client@example.co.za"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      South African Mobile / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="071 000 0000"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#e6e2da]">
                <h2 className="font-serif text-2xl text-[#1c1b19]">
                  02. Collection & Delivery Tier
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fulfillmentOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeDeliveryMethod(opt.id)}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        deliveryMethod === opt.id
                          ? 'bg-white border-[#1c1b19]'
                          : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                      }`}
                    >
                      <p className="text-xs font-medium text-[#1c1b19]">
                        {opt.title}
                      </p>
                      <p className="text-[11px] text-[#6e6a63] mt-1">
                        {opt.detail}
                      </p>
                    </button>
                  ))}
                </div>

                {deliveryMethod !== 'pickup' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={streetAddress}
                        onChange={(e) => setStreetAddress(e.target.value)}
                        placeholder="14 Marine Drive"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                        Suburb & Town / City
                      </label>
                      <input
                        type="text"
                        required
                        value={suburbCity}
                        onChange={(e) => setSuburbCity(e.target.value)}
                        placeholder="Voëlklip, Hermanus"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                        Province
                      </label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                      >
                        <option>Western Cape</option>
                        <option>Gauteng</option>
                        <option>KwaZulu-Natal</option>
                        <option>Eastern Cape</option>
                        <option>Free State</option>
                        <option>Limpopo</option>
                        <option>Mpumalanga</option>
                        <option>North West</option>
                        <option>Northern Cape</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="7200"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                        Access / Courier Notes
                      </label>
                      <input
                        type="text"
                        value={deliveryNotes}
                        onChange={(e) => setDeliveryNotes(e.target.value)}
                        placeholder="Ground floor courtyard entry"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Showroom Collection Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Preferred collection day or trailer assistance notes"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-6 border-t border-[#e6e2da]">
                <h2 className="font-serif text-2xl text-[#1c1b19]">
                  03. South African Payment Selection
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('payfast')}
                    className={`p-4 text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'payfast'
                        ? 'bg-white border-[#1c1b19]'
                        : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-[#1c1b19]">
                        PayFast Instant Payment
                      </p>
                      <p className="text-[11px] text-[#6e6a63] mt-1">
                        {settings.payfastMerchantLabel}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('yoco')}
                    className={`p-4 text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'yoco'
                        ? 'bg-white border-[#1c1b19]'
                        : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-[#1c1b19]">
                        Yoco Card & Tap
                      </p>
                      <p className="text-[11px] text-[#6e6a63] mt-1">
                        {settings.yocoMerchantLabel}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('eft')}
                    className={`p-4 text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'eft'
                        ? 'bg-white border-[#1c1b19]'
                        : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                    }`}
                  >
                    <Landmark className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-[#1c1b19]">
                        EFT Bank Transfer
                      </p>
                      <p className="text-[11px] text-[#6e6a63] mt-1">
                        Reserve piece & receive pro-forma reference
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash_deposit')}
                    className={`p-4 text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'cash_deposit'
                        ? 'bg-white border-[#1c1b19]'
                        : 'bg-white/60 border-[#e6e2da] hover:border-[#6e6a63]'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-[#1c1b19]">
                        Cash / Showroom Deposit
                      </p>
                      <p className="text-[11px] text-[#6e6a63] mt-1">
                        50% workshop deposit or Victoria Square settlement
                      </p>
                    </div>
                  </button>
                </div>

                {paymentMethod === 'eft' && (
                  <div className="p-3.5 bg-white border border-[#e6e2da] text-xs text-[#6e6a63]">
                    {settings.eftBankInstructions}
                  </div>
                )}

                {paymentMethod === 'cash_deposit' && (
                  <div className="p-3.5 bg-white border border-[#e6e2da] text-xs text-[#6e6a63]">
                    {settings.cashDepositInstructions}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#1c1b19] hover:bg-[#35322e] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {paymentMethod === 'payfast' || paymentMethod === 'yoco'
                  ? `Complete ${PAYMENT_LABELS[paymentMethod]} · ${formatZar(totalZar, settings.currencySymbol)}`
                  : `Confirm ${PAYMENT_LABELS[paymentMethod]} Order · ${formatZar(totalZar, settings.currencySymbol)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#6e6a63]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1c1b19]" />
                <span>
                  POPIA Protected · {settings.vatMode} · Hermanus Studio Fulfilment
                </span>
              </div>
            </div>

            {/* Right Order Summary */}
            <aside className="lg:col-span-5 bg-white border border-[#e6e2da] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#1c1b19] pb-4 border-b border-[#e6e2da]">
                Order Summary
              </h2>
              <div className="divide-y divide-[#e6e2da]">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-16 shrink-0 bg-[#f6f4f0]">
                      <AtelierVisual
                        imageSrc={product.images?.[0] || product.imageSrc}
                        plateKey={product.plateKey}
                        alt={product.imageAlt}
                        sku={product.sku}
                        aspectClass="aspect-square"
                        className="border border-[#e6e2da]"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base text-[#1c1b19] leading-snug">
                        {product.title}
                      </p>
                      <p className="font-mono text-xs text-[#6e6a63] mt-1">
                        Qty {quantity} · {product.sku}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-[#1c1b19] tabular-nums">
                      {formatZar(
                        product.priceZar * quantity,
                        settings.currencySymbol
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#e6e2da] space-y-2 text-sm">
                <div className="flex justify-between text-[#6e6a63]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">
                    {formatZar(subtotalZar, settings.currencySymbol)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6e6a63]">
                  <span>{getDeliveryLabel(deliveryMethod, settings)}</span>
                  <span className="font-mono tabular-nums">
                    {deliveryZar === 0
                      ? 'Free'
                      : formatZar(deliveryZar, settings.currencySymbol)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-medium text-[#1c1b19] pt-2 border-t border-[#e6e2da]">
                  <span>Total (ZAR)</span>
                  <span className="font-mono tabular-nums">
                    {formatZar(totalZar, settings.currencySymbol)}
                  </span>
                </div>
                <p className="text-[11px] text-[#6e6a63] pt-1">
                  {settings.vatNote}
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
};

