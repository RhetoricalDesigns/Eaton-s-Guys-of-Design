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

export const STUDIO_STORAGE_KEY = 'eatons_studio_state_v6';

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

    const defaultRecMap = new Map(
      defaults.recipients.map((rec) => [rec.id, rec])
    );

    const hydratedRecipients = Array.isArray(parsed.recipients)
      ? parsed.recipients.map((rec) => {
          const fallback = defaultRecMap.get(rec.id);
          return {
            ...rec,
            whatsappNumber:
              rec.whatsappNumber ?? fallback?.whatsappNumber ?? '+27 71 448 2218',
            emailEnabled: rec.emailEnabled ?? fallback?.emailEnabled ?? true,
            whatsappEnabled:
              rec.whatsappEnabled ?? fallback?.whatsappEnabled ?? true,
          };
        })
      : defaults.recipients;

    const hydratedNotifications = Array.isArray(parsed.notifications)
      ? parsed.notifications.map((entry) => ({
          ...entry,
          routedToWhatsApp:
            entry.routedToWhatsApp ??
            [
              {
                name: 'Chris Eaton',
                phone: defaults.settings.primaryWhatsappNumber,
              },
            ],
          channelsTriggered: entry.channelsTriggered ?? {
            email: entry.routedToEmails.length > 0,
            whatsapp: true,
            dashboardBadge: true,
          },
          whatsappMessage:
            entry.whatsappMessage ?? formatWhatsappAlertText(entry),
        }))
      : defaults.notifications;

    const loginGateMigrationKey = 'eatons_login_gate_v1';
    const needsLoginGateMigration =
      localStorage.getItem(loginGateMigrationKey) !== '1';
    if (needsLoginGateMigration) {
      localStorage.setItem(loginGateMigrationKey, '1');
    }

    const mergedSettings = parsed.settings
      ? {
          ...defaults.settings,
          ...parsed.settings,
          ...(needsLoginGateMigration ? { adminPinEnabled: true } : {}),
        }
      : defaults.settings;

    return {
      products: Array.isArray(parsed.products) ? parsed.products : defaults.products,
      categories: Array.isArray(parsed.categories)
        ? parsed.categories
        : defaults.categories,
      orders: Array.isArray(parsed.orders) ? parsed.orders : defaults.orders,
      settings: mergedSettings,
      recipients: hydratedRecipients,
      routingRules: Array.isArray(parsed.routingRules)
        ? parsed.routingRules
        : defaults.routingRules,
      notifications: hydratedNotifications,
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

export function normalizePhoneForWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '27714482218';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0') && digits.length === 10) {
    return `27${digits.slice(1)}`;
  }
  if (digits.length === 9 && /^[6-8]/.test(digits)) {
    return `27${digits}`;
  }
  return digits;
}

export function formatWhatsappAlertText(
  entry: Pick<
    NotificationLogEntry,
    | 'resolvedSubject'
    | 'formTypeLabel'
    | 'customerName'
    | 'customerEmail'
    | 'customerPhone'
    | 'payloadSummary'
    | 'payloadDetails'
  >
): string {
  const detailLines = Object.entries(entry.payloadDetails)
    .map(([k, v]) => `• ${k}: ${v}`)
    .join('\n');

  return [
    `*Eaton's Studio Alert — ${entry.resolvedSubject}*`,
    `Event: ${entry.formTypeLabel}`,
    `Client: ${entry.customerName}${entry.customerPhone ? ` (${entry.customerPhone})` : ''}`,
    entry.customerEmail ? `Email: ${entry.customerEmail}` : '',
    '',
    entry.payloadSummary,
    detailLines ? `\n${detailLines}` : '',
  ]
    .filter(Boolean)
    .join('\n');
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

  const emailActive =
    params.settings.emailAlertsEnabled !== false && (rule?.emailAlert ?? true);
  const whatsappActive =
    params.settings.whatsappAlertsEnabled !== false &&
    (rule?.whatsappSummary ?? true);
  const dashboardBadgeActive = rule?.dashboardBadge ?? true;

  const recipientMap = new Map(
    params.recipients.filter((r) => r.enabled).map((r) => [r.id, r])
  );

  const primaryRecipients = (rule?.toRecipientIds ?? [])
    .map((id) => recipientMap.get(id))
    .filter((v): v is RecipientEmail => Boolean(v));

  const ccRecipients = (rule?.ccRecipientIds ?? [])
    .map((id) => recipientMap.get(id))
    .filter((v): v is RecipientEmail => Boolean(v));

  const routedToEmails = emailActive
    ? Array.from(
        new Set(
          primaryRecipients
            .filter((r) => r.emailEnabled !== false && r.email.trim())
            .map((r) => r.email.trim())
        )
      )
    : [];

  const routedCcEmails = emailActive
    ? Array.from(
        new Set(
          ccRecipients
            .filter((r) => r.emailEnabled !== false && r.email.trim())
            .map((r) => r.email.trim())
        )
      ).filter((email) => !routedToEmails.includes(email))
    : [];

  const seenPhones = new Set<string>();
  const routedToWhatsApp: { name: string; phone: string }[] = [];

  if (whatsappActive) {
    for (const rec of [...primaryRecipients, ...ccRecipients]) {
      if (rec.whatsappEnabled === false) continue;
      const phone = rec.whatsappNumber?.trim();
      if (!phone) continue;
      const normalized = normalizePhoneForWhatsapp(phone);
      if (seenPhones.has(normalized)) continue;
      seenPhones.add(normalized);
      routedToWhatsApp.push({ name: rec.name, phone });
    }
    if (routedToWhatsApp.length === 0) {
      routedToWhatsApp.push({
        name: "Eaton's Studio Primary WhatsApp",
        phone: params.settings.primaryWhatsappNumber || '+27 71 448 2218',
      });
    }
  }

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

  const finalToEmails =
    routedToEmails.length > 0
      ? routedToEmails
      : emailActive
        ? ['chriseaton344@gmail.com']
        : [];

  const whatsappMessage = formatWhatsappAlertText({
    resolvedSubject,
    formTypeLabel: params.formTypeLabel,
    customerName: params.customerName,
    customerEmail: params.customerEmail,
    customerPhone: params.customerPhone,
    payloadSummary: params.payloadSummary,
    payloadDetails: params.payloadDetails,
  });

  return {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: new Date().toISOString(),
    eventKey: params.eventKey,
    formTypeLabel: params.formTypeLabel,
    customerName: params.customerName,
    customerEmail: params.customerEmail,
    customerPhone: params.customerPhone,
    routedToEmails: finalToEmails,
    routedCcEmails,
    routedToWhatsApp,
    channelsTriggered: {
      email: emailActive,
      whatsapp: whatsappActive,
      dashboardBadge: dashboardBadgeActive,
    },
    whatsappMessage,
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
        whatsappRecipients: entry.routedToWhatsApp ?? [],
        whatsappNumbersE164: (entry.routedToWhatsApp ?? []).map((t) =>
          `+${normalizePhoneForWhatsapp(t.phone)}`
        ),
        whatsappMessage:
          entry.whatsappMessage ?? formatWhatsappAlertText(entry),
        channels: entry.channelsTriggered ?? {
          email: true,
          whatsapp: true,
          dashboardBadge: true,
        },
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

export async function dispatchWhatsappWebhook(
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
        channel: 'whatsapp',
        eventKey: entry.eventKey,
        formType: entry.formTypeLabel,
        subject: entry.resolvedSubject,
        recipients: (entry.routedToWhatsApp ?? []).map((t) => ({
          name: t.name,
          phoneDisplay: t.phone,
          phoneE164: `+${normalizePhoneForWhatsapp(t.phone)}`,
          waDigits: normalizePhoneForWhatsapp(t.phone),
        })),
        messageText: entry.whatsappMessage ?? formatWhatsappAlertText(entry),
        customer: {
          name: entry.customerName,
          email: entry.customerEmail,
          phone: entry.customerPhone,
        },
        details: entry.payloadDetails,
        createdAt: entry.createdAt,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function buildWhatsappHref(
  phone: string,
  entry: NotificationLogEntry
): string {
  const waDigits = normalizePhoneForWhatsapp(phone);
  const text = entry.whatsappMessage || formatWhatsappAlertText(entry);
  return `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`;
}

export function buildCustomerOrderWhatsappHref(
  order: OrderRecord,
  settings: StoreSettings
): string {
  const waDigits = normalizePhoneForWhatsapp(order.customerPhone);
  const msg = [
    `Hello ${order.customerName},`,
    `Update from *${settings.storeName}* regarding Order *${order.id}* (${formatZar(order.totalZar, settings.currencySymbol)}):`,
    `• Order Status: ${order.orderStatus}`,
    `• Payment Status: ${order.paymentStatus}`,
    `• Fulfillment: ${order.shippingAddress}`,
    order.internalNotes ? `• Workshop Note: ${order.internalNotes}` : '',
    '',
    `Questions? Reply here or visit us at ${settings.showroomAddress}.`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;
}

export function buildCustomerOrderMailtoHref(
  order: OrderRecord,
  settings: StoreSettings
): string {
  const subject = `[${settings.storeName}] Order ${order.id} Update — ${order.orderStatus}`;
  const body = [
    `Dear ${order.customerName},`,
    '',
    `Here is an update on your studio order ${order.id} (${formatZar(order.totalZar, settings.currencySymbol)}):`,
    `Order Status: ${order.orderStatus}`,
    `Payment Status: ${order.paymentStatus}`,
    `Fulfillment: ${order.shippingAddress}`,
    order.internalNotes ? `Studio Note: ${order.internalNotes}` : '',
    '',
    `Warm regards,`,
    `${settings.storeName}`,
    settings.showroomAddress,
    `Tel / WhatsApp: ${settings.primaryWhatsappNumber || '+27 71 448 2218'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams();
  params.set('subject', subject);
  params.set('body', body);
  return `mailto:${order.customerEmail}?${params.toString()}`;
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
      return (
        settings.freePickupLabel ||
        'Showroom Pickup (22 Long St, Victoria Square)'
      );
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

