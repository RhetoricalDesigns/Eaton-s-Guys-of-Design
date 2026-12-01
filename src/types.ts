export type RouteView =
  | 'home'
  | 'shop'
  | 'category'
  | 'product'
  | 'commissions'
  | 'about'
  | 'checkout'
  | 'contact'
  | 'admin';

export type ProductCategory = string;

export type TimberMedium =
  | 'All Media'
  | 'Reclaimed Wood'
  | 'American Ash'
  | 'Oak'
  | 'Oregon Pine'
  | 'Forged Brass & Iron'
  | 'Belgian Linen';

export type AvailabilityFilter = 'All' | 'In Showroom Now' | 'Made to Order';

export type ProductCondition =
  | 'One-of-a-Kind'
  | 'Made to Order'
  | 'Restored Vintage';

export type StockStatus = 'In Stock' | 'Made to Order' | 'Sold / Out of Stock';

export type PublishStatus = 'Published' | 'Draft';

export type PlateVisualKey =
  | 'armchair_elevation'
  | 'fireplace_elevation'
  | 'console_elevation'
  | 'plaque_elevation';

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: ProductCategory;
  medium: Exclude<TimberMedium, 'All Media'>;
  condition: ProductCondition;
  availability: 'In Showroom' | 'One-of-a-Kind' | 'Made to Order';
  stockStatus: StockStatus;
  stockQty: number;
  publishStatus: PublishStatus;
  priceZar: number;
  compareAtZar?: number;
  depositNote?: string;
  dimensions: string;
  materialsSummary: string;
  finishSpec: string;
  shortSummary: string;
  provenanceStory: string;
  images: string[];
  imageSrc?: string;
  plateKey?: PlateVisualKey;
  imageAlt: string;
  featuredOnHome?: boolean;
  leadTime: string;
}

export interface Discipline {
  number: string;
  title: string;
  subtitle: string;
  leadArtisan: string;
  description: string;
  materialsAndScope: string[];
  targetCategory: ProductCategory;
  imageSrc: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type DeliveryMethod =
  | 'pickup'
  | 'overberg'
  | 'cape_town'
  | 'national';

export type PaymentMethod = 'eft' | 'payfast' | 'yoco' | 'cash_deposit';

export type PaymentStatus =
  | 'Pending EFT'
  | 'Paid'
  | 'Deposit Received'
  | 'Refunded';

export type OrderStatus =
  | 'New'
  | 'In Workshop / Preparing'
  | 'Ready for Collection / Dispatched'
  | 'Completed';

export interface OrderLineItem {
  productId: string;
  sku: string;
  title: string;
  priceZar: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fulfillmentType: DeliveryMethod;
  shippingAddress: string;
  deliveryNotes?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  items: OrderLineItem[];
  subtotalZar: number;
  deliveryZar: number;
  totalZar: number;
  internalNotes?: string;
}

export type EditorialImageKey =
  | 'heroAtelier'
  | 'craftsmanWorkshop'
  | 'tileDining'
  | 'tileIslands'
  | 'tileDriftwood'
  | 'tileLighting';

export interface StoreSettings {
  storeName: string;
  tradingAlias: string;
  showroomAddress: string;
  tradingHoursSummary: string;
  currencySymbol: string;
  vatMode: 'VAT Inclusive' | 'Non-VAT Registered' | 'Plus 15% VAT';
  vatNote: string;
  freePickupLabel: string;
  overbergDeliveryZar: number;
  capeTownDeliveryZar: number;
  nationalDeliveryZar: number;
  payfastMerchantLabel: string;
  yocoMerchantLabel: string;
  eftBankInstructions: string;
  cashDepositInstructions: string;
  webhookEndpoint: string;
  emailAlertsEnabled: boolean;
  whatsappAlertsEnabled: boolean;
  primaryWhatsappNumber: string;
  secondaryWhatsappNumber: string;
  whatsappWebhookEndpoint: string;
  adminPinEnabled: boolean;
  adminPinCode: string;
  editorialImages?: Partial<Record<EditorialImageKey, string>>;
}

export interface RecipientEmail {
  id: string;
  name: string;
  role: string;
  email: string;
  whatsappNumber?: string;
  emailEnabled?: boolean;
  whatsappEnabled?: boolean;
  enabled: boolean;
}

export type FormEventKey =
  | 'commission_estimator'
  | 'contact_consultation'
  | 'upcycling_bbg'
  | 'product_enquiry'
  | 'new_order';

export interface RoutingRule {
  eventKey: FormEventKey;
  label: string;
  description: string;
  toRecipientIds: string[];
  ccRecipientIds: string[];
  subjectTemplate: string;
  emailAlert: boolean;
  dashboardBadge: boolean;
  whatsappSummary: boolean;
}

export interface NotificationWhatsAppTarget {
  name: string;
  phone: string;
}

export interface NotificationLogEntry {
  id: string;
  createdAt: string;
  eventKey: FormEventKey;
  formTypeLabel: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  routedToEmails: string[];
  routedCcEmails: string[];
  routedToWhatsApp?: NotificationWhatsAppTarget[];
  channelsTriggered?: {
    email: boolean;
    whatsapp: boolean;
    dashboardBadge: boolean;
  };
  whatsappMessage?: string;
  resolvedSubject: string;
  payloadSummary: string;
  payloadDetails: Record<string, string>;
  read: boolean;
  resolved: boolean;
  webhookDispatched?: boolean;
  whatsappWebhookDispatched?: boolean;
  emailDispatchedAt?: string;
  whatsappDispatchedAt?: string;
}

export interface CommissionConfig {
  pieceType: string;
  timberMaterial: string;
  hardwareFinish: string;
  lengthMm: number;
  estimateMinZar: number;
  estimateMaxZar: number;
  leadTime: string;
}

export type LegalDocType = 'privacy' | 'returns' | 'cookies' | null;
