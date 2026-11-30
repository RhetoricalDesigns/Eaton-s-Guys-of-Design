import {
  DEFAULT_CATEGORIES,
  INITIAL_CATALOGUE,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_RECIPIENTS,
  INITIAL_ROUTING_RULES,
  INITIAL_STORE_SETTINGS,
  formatZar,
} from '../data/atelierData';
import {
  FormEventKey,
  NotificationLogEntry,
  OrderRecord,
  Product,
  RecipientEmail,
  RoutingRule,
  StoreSettings,
} from '../types';

export const STUDIO_STORAGE_KEY = 'eatons_studio_state_v2';

export interface StudioPersistedState {
  products: Product[];
  categories: string[];
  orders: OrderRecord[];
  settings: StoreSettings;
  recipients: RecipientEmail[];
  routingRules: RoutingRule[];
  notifications: NotificationLogEntry[];
}

export function getDefaultStudioState(): StudioPersistedState {
  return {
    products: INITIAL_CATALOGUE,
    categories: DEFAULT_CATEGORIES,
    orders: INITIAL_ORDERS,
    settings: INITIAL_STORE_SETTINGS,
    recipients: INITIAL_RECIPIENTS,
    routingRules: INITIAL_ROUTING_RULES,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export function loadStudioState(): StudioPersistedState {
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return getDefaultStudioState();
    const parsed = JSON.parse(raw) as Partial<StudioPersistedState>;
    const defaults = getDefaultStudioState();
    return {
      products: Array.isArray(parsed.products) ? parsed.products : defaults.products,
      categories: Array.isArray(parsed.categories)
        ? parsed.categories
        : defaults.categories,
      orders: Array.isArray(parsed.orders) ? parsed.orders : defaults.orders,
      settings: parsed.settings
        ? { ...defaults.settings, ...parsed.settings }
        : defaults.settings,
      recipients: Array.isArray(parsed.recipients)
        ? parsed.recipients
        : defaults.recipients,
      routingRules: Array.isArray(parsed.routingRules)
        ? parsed.routingRules
        : defaults.routingRules,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : defaults.notifications,
    };
  } catch {
    return getDefaultStudioState();
  }
}

export function saveStudioState(state: StudioPersistedState): void {
  try {
    localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore localStorage quota exceeded errors gracefully
  }
}

export function resolveRoutingNotification(params: {
  eventKey: FormEventKey;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  formTypeLabel: string;
  orderId?: string;
  totalZar?: number;
  payloadSummary: string;
  payloadDetails: Record<string, string>;
  recipients: RecipientEmail[];
  routingRules: RoutingRule[];
  settings: StoreSettings;
}): NotificationLogEntry {
  const rule =
    params.routingRules.find((r) => r.eventKey === params.eventKey) ??
    params.routingRules[0];

  const enabledMap = new Map(
    params.recipients.filter((r) => r.enabled).map((r) => [r.id, r.email])
  );

  const routedToEmails = (rule?.toRecipientIds ?? [])
    .map((id) => enabledMap.get(id))
    .filter((v): v is string => Boolean(v));

  const routedCcEmails = (rule?.ccRecipientIds ?? [])
    .map((id) => enabledMap.get(id))
    .filter((v): v is string => Boolean(v))
    .filter((v) => !routedToEmails.includes(v));

  const totalText =
    typeof params.totalZar === 'number'
      ? formatZar(params.totalZar, params.settings.currencySymbol)
      : 'Quote Request';

  const template =
    rule?.subjectTemplate ||
    "[Eaton's Studio] {{form_type}} — {{customer_name}}";

  const resolvedSubject = template
    .replace(/\{\{order_id\}\}/g, params.orderId || 'N/A')
    .replace(/\{\{customer_name\}\}/g, params.customerName || 'Studio Visitor')
    .replace(/\{\{form_type\}\}/g, params.formTypeLabel)
    .replace(/\{\{total\}\}/g, totalText);

  return {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: new Date().toISOString(),
    eventKey: params.eventKey,
    formTypeLabel: params.formTypeLabel,
    customerName: params.customerName,
    customerEmail: params.customerEmail,
    customerPhone: params.customerPhone,
    routedToEmails:
      routedToEmails.length > 0
        ? routedToEmails
        : ['chris@eatonsguysofdesign.co.za'],
    routedCcEmails,
    resolvedSubject,
    payloadSummary: params.payloadSummary,
    payloadDetails: params.payloadDetails,
    read: false,
    resolved: false,
  };
}

export async function dispatchOptionalWebhook(
  endpoint: string,
  entry: NotificationLogEntry
): Promise<boolean> {
  const trimmed = endpoint.trim();
  if (!trimmed) return false;
  try {
    const res = await fetch(trimmed, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        subject: entry.resolvedSubject,
        to: entry.routedToEmails,
        cc: entry.routedCcEmails,
        eventKey: entry.eventKey,
        formType: entry.formTypeLabel,
        customerName: entry.customerName,
        customerEmail: entry.customerEmail,
        customerPhone: entry.customerPhone,
        summary: entry.payloadSummary,
        details: entry.payloadDetails,
        createdAt: entry.createdAt,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function buildMailtoHref(entry: NotificationLogEntry): string {
  const to = entry.routedToEmails.join(',');
  const cc = entry.routedCcEmails.join(',');
  const detailLines = Object.entries(entry.payloadDetails)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

  const body = [
    entry.payloadSummary,
    '',
    `Client: ${entry.customerName}`,
    entry.customerEmail ? `Email: ${entry.customerEmail}` : '',
    entry.customerPhone ? `Phone: ${entry.customerPhone}` : '',
    '',
    detailLines,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams();
  if (cc) params.set('cc', cc);
  params.set('subject', entry.resolvedSubject);
  params.set('body', body);

  return `mailto:${to}?${params.toString()}`;
}

export function ordersToCsv(orders: OrderRecord[]): string {
  const headers = [
    'Order ID',
    'Date',
    'Customer Name',
    'Email',
    'Phone',
    'Fulfillment',
    'Address',
    'Payment Method',
    'Payment Status',
    'Order Status',
    'Items',
    'Subtotal (ZAR)',
    'Delivery (ZAR)',
    'Total (ZAR)',
    'Internal Notes',
  ];

  const escapeCsv = (val: string | number | undefined) => {
    const str = String(val ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = orders.map((o) => [
    o.id,
    o.createdAt,
    o.customerName,
    o.customerEmail,
    o.customerPhone,
    o.fulfillmentType,
    o.shippingAddress,
    o.paymentMethod,
    o.paymentStatus,
    o.orderStatus,
    o.items.map((i) => `${i.sku} (${i.quantity}x ${i.title})`).join(' | '),
    o.subtotalZar,
    o.deliveryZar,
    o.totalZar,
    o.internalNotes ?? '',
  ]);

  return [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
}

export function getDeliveryCostZar(
  method: 'pickup' | 'overberg' | 'cape_town' | 'national',
  settings: StoreSettings
): number {
  switch (method) {
    case 'pickup':
      return 0;
    case 'overberg':
      return settings.overbergDeliveryZar;
    case 'cape_town':
      return settings.capeTownDeliveryZar;
    case 'national':
      return settings.nationalDeliveryZar;
    default:
      return 0;
  }
}

export function getDeliveryLabel(
  method: 'pickup' | 'overberg' | 'cape_town' | 'national',
  settings: StoreSettings
): string {
  switch (method) {
    case 'pickup':
      return settings.freePickupLabel || 'Showroom Pickup (98 Bergsig St)';
    case 'overberg':
      return 'Overberg White-Glove Delivery';
    case 'cape_town':
      return 'Cape Town & Helderberg Delivery';
    case 'national':
      return 'Nationwide Insured Courier';
    default:
      return 'Showroom Pickup';
  }
}

