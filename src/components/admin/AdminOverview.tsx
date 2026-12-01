import React from 'react';
import {
  ArrowRight,
  Bell,
  Package,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import {
  NotificationLogEntry,
  OrderRecord,
  Product,
  StoreSettings,
} from '../../types';
import { formatZar } from '../../data/atelierData';

export type AdminTab =
  | 'overview'
  | 'products'
  | 'orders'
  | 'settings'
  | 'routing';

interface AdminOverviewProps {
  products: Product[];
  orders: OrderRecord[];
  notifications: NotificationLogEntry[];
  settings: StoreSettings;
  onSelectTab: (tab: AdminTab) => void;
  onInspectOrder: (orderId: string) => void;
  onInspectProduct: (productId: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  products,
  orders,
  notifications,
  settings,
  onSelectTab,
  onInspectOrder,
  onInspectProduct,
}) => {
  const publishedCount = products.filter(
    (p) => p.publishStatus === 'Published'
  ).length;
  const draftCount = products.length - publishedCount;
  const grossStoreValue = orders
    .filter((o) => o.paymentStatus !== 'Refunded')
    .reduce((sum, o) => sum + o.totalZar, 0);
  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const recentNotifications = [...notifications]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d8d0c2]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
            Store Pulse · {settings.tradingAlias}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1d211e] mt-1">
            Atelier Overview
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('products')}
            className="px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Manage Products
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('routing')}
            className="px-4 py-2 border border-[#d8d0c2] bg-[#fffdf8] hover:border-[#173d31] text-xs font-medium text-[#1d211e] transition-colors cursor-pointer whitespace-nowrap"
          >
            Open Notification Log
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards (Single Elevation, Tabular Numerals) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5">
          <div className="flex items-center justify-between text-xs text-[#656a63]">
            <span className="uppercase tracking-[0.12em]">
              Published Products
            </span>
            <Package className="w-4 h-4 text-[#b47b32]" />
          </div>
          <p className="font-mono text-3xl text-[#173d31] font-medium tabular-nums mt-3">
            {publishedCount}
          </p>
          <p className="text-xs text-[#656a63] mt-1 font-mono tabular-nums">
            {draftCount} draft · {products.length} total SKUs
          </p>
        </div>

        <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5">
          <div className="flex items-center justify-between text-xs text-[#656a63]">
            <span className="uppercase tracking-[0.12em]">Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-[#b47b32]" />
          </div>
          <p className="font-mono text-3xl text-[#173d31] font-medium tabular-nums mt-3">
            {orders.length}
          </p>
          <p className="text-xs text-[#656a63] mt-1 font-mono tabular-nums">
            {orders.filter((o) => o.orderStatus !== 'Completed').length} active
            in studio
          </p>
        </div>

        <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5">
          <div className="flex items-center justify-between text-xs text-[#656a63]">
            <span className="uppercase tracking-[0.12em]">
              Gross Store Value
            </span>
            <TrendingUp className="w-4 h-4 text-[#b47b32]" />
          </div>
          <p className="font-mono text-3xl text-[#173d31] font-medium tabular-nums mt-3">
            {formatZar(grossStoreValue, settings.currencySymbol)}
          </p>
          <p className="text-xs text-[#656a63] mt-1">
            {settings.vatMode} · Hermanus ZAR
          </p>
        </div>

        <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5">
          <div className="flex items-center justify-between text-xs text-[#656a63]">
            <span className="uppercase tracking-[0.12em]">
              Unread Enquiries & Alerts
            </span>
            <Bell className="w-4 h-4 text-[#b47b32]" />
          </div>
          <p className="font-mono text-3xl text-[#173d31] font-medium tabular-nums mt-3">
            {unreadNotifications}
          </p>
          <p className="text-xs text-[#656a63] mt-1 font-mono tabular-nums">
            {notifications.length} total routed events
          </p>
        </div>
      </div>

      {/* Recent Orders & Recent Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Orders Panel */}
        <section className="lg:col-span-7 bg-[#fffdf8] border border-[#d8d0c2]">
          <div className="px-6 py-4 border-b border-[#d8d0c2] flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#1d211e]">
              Recent Studio Orders
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab('orders')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#173d31] hover:text-[#b47b32] cursor-pointer"
            >
              <span>All Orders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#656a63]">
              No orders placed yet. Orders placed at checkout appear here
              immediately.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f4efe5] text-[#656a63] uppercase tracking-[0.12em] border-b border-[#d8d0c2]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Order</th>
                    <th className="py-2.5 px-4 font-medium">Client</th>
                    <th className="py-2.5 px-4 font-medium">Status</th>
                    <th className="py-2.5 px-4 font-medium text-right">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8d0c2]">
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => onInspectOrder(order.id)}
                      className="hover:bg-[#f4efe5]/60 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-mono font-medium text-[#173d31]">
                        {order.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#1d211e]">
                          {order.customerName}
                        </p>
                        <p className="text-[11px] text-[#656a63]">
                          {order.fulfillmentType === 'pickup'
                            ? 'Showroom Pickup'
                            : 'Delivery'}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[#1d211e]">
                          {order.orderStatus}
                        </span>
                        <span className="block text-[11px] text-[#b47b32]">
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-right font-medium text-[#1d211e] tabular-nums">
                        {formatZar(order.totalZar, settings.currencySymbol)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Recent Enquiries & Notifications Panel */}
        <section className="lg:col-span-5 bg-[#fffdf8] border border-[#d8d0c2]">
          <div className="px-6 py-4 border-b border-[#d8d0c2] flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#1d211e]">
              Recent Enquiries & Alerts
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab('routing')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#173d31] hover:text-[#b47b32] cursor-pointer"
            >
              <span>Routing Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#d8d0c2]">
            {recentNotifications.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#656a63]">
                No notifications logged yet.
              </p>
            ) : (
              recentNotifications.map((entry) => {
                const whatsappTargets = (entry.routedToWhatsApp ?? [])
                  .map((w) => w.phone)
                  .join(', ');
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectTab('routing')}
                    className="w-full p-4 text-left hover:bg-[#f4efe5]/60 transition-colors cursor-pointer block"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="uppercase tracking-[0.12em] text-[#b47b32] font-medium">
                        {entry.formTypeLabel}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-[10px]">
                        {(entry.channelsTriggered?.email ??
                          entry.routedToEmails.length > 0) && (
                          <span className="px-1.5 py-0.5 border border-[#d8d0c2] bg-white text-[#173d31]">
                            Email
                          </span>
                        )}
                        {(entry.channelsTriggered?.whatsapp ??
                          (entry.routedToWhatsApp?.length ?? 0) > 0) && (
                          <span className="px-1.5 py-0.5 border border-[#d8d0c2] bg-white text-[#173d31]">
                            WhatsApp
                          </span>
                        )}
                        <span className="text-[#656a63]">
                          {entry.read ? 'Read' : 'Unread'}
                        </span>
                      </div>
                    </div>
                    <p className="font-medium text-sm text-[#1d211e] mt-1">
                      {entry.resolvedSubject}
                    </p>
                    <p className="text-xs text-[#656a63] mt-1 line-clamp-1">
                      Email: {entry.routedToEmails.join(', ') || 'Disabled'}
                      {whatsappTargets ? ` · WA: ${whatsappTargets}` : ''}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </section>
      </div>

      {/* Low Stock / Showroom Inventory Snapshot */}
      <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#d8d0c2]">
          <h2 className="font-serif text-xl text-[#1d211e]">
            Quick Product Inventory
          </h2>
          <button
            type="button"
            onClick={() => onSelectTab('products')}
            className="text-xs font-medium text-[#173d31] hover:text-[#b47b32] cursor-pointer"
          >
            Edit Catalogue →
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.slice(0, 4).map((prod) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => onInspectProduct(prod.id)}
              className="p-3.5 text-left border border-[#d8d0c2] bg-[#f4efe5]/40 hover:border-[#173d31] transition-colors cursor-pointer"
            >
              <p className="font-mono text-[11px] text-[#656a63]">
                {prod.sku} · {prod.publishStatus}
              </p>
              <p className="font-serif text-lg text-[#1d211e] mt-1 line-clamp-1">
                {prod.title}
              </p>
              <div className="mt-2 flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-[#173d31]">
                  {formatZar(prod.priceZar, settings.currencySymbol)}
                </span>
                <span className="text-[#656a63]">{prod.stockStatus}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
