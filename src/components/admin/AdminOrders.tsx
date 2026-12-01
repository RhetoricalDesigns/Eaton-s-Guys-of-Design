import React, { useMemo, useState } from 'react';
import { Download, Mail, MessageCircle, Search, X } from 'lucide-react';
import {
  OrderRecord,
  OrderStatus,
  PaymentStatus,
  StoreSettings,
} from '../../types';
import { formatZar } from '../../data/atelierData';
import {
  buildCustomerOrderMailtoHref,
  buildCustomerOrderWhatsappHref,
  ordersToCsv,
} from '../../lib/studioStore';

interface AdminOrdersProps {
  orders: OrderRecord[];
  settings: StoreSettings;
  initialOrderId?: string | null;
  onUpdateOrder: (updated: OrderRecord) => void;
}

const PAYMENT_STATUS_OPTIONS: PaymentStatus[] = [
  'Pending EFT',
  'Paid',
  'Deposit Received',
  'Refunded',
];

const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  'New',
  'In Workshop / Preparing',
  'Ready for Collection / Dispatched',
  'Completed',
];

export const AdminOrders: React.FC<AdminOrdersProps> = ({
  orders,
  settings,
  initialOrderId,
  onUpdateOrder,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    initialOrderId ?? orders[0]?.id ?? null
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...orders]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .filter((o) => {
        const matchQuery =
          !q ||
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q);
        const matchStatus =
          statusFilter === 'All' || o.orderStatus === statusFilter;
        return matchQuery && matchStatus;
      });
  }, [orders, searchQuery, statusFilter]);

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  const handleDownloadCsv = () => {
    const csv = ordersToCsv(filteredOrders);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `eatons-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const json = JSON.stringify(filteredOrders, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `eatons-orders-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d8d0c2]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
            eCommerce Records & Fulfillment
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1d211e] mt-1">
            Orders & Workshop Ledger
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#d8d0c2] bg-[#fffdf8] hover:border-[#173d31] text-xs font-medium text-[#1d211e] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#b47b32]" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#d8d0c2] bg-[#fffdf8] hover:border-[#173d31] text-xs font-medium text-[#1d211e] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#b47b32]" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#fffdf8] border border-[#d8d0c2] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#656a63] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID, client name, or email..."
            className="w-full pl-9 pr-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs focus:border-[#173d31] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'All' | OrderStatus)
          }
          className="px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
        >
          <option value="All">All Order Statuses</option>
          {ORDER_STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Orders Table */}
        <div className="lg:col-span-7 bg-[#fffdf8] border border-[#d8d0c2] overflow-x-auto">
          {filteredOrders.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#656a63]">
              No matching orders recorded yet.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f4efe5] text-[#656a63] uppercase tracking-[0.12em] border-b border-[#d8d0c2]">
                <tr>
                  <th className="py-3 px-4 font-medium">Order ID</th>
                  <th className="py-3 px-4 font-medium">Client</th>
                  <th className="py-3 px-4 font-medium">Fulfillment</th>
                  <th className="py-3 px-4 font-medium">Payment</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8d0c2]">
                {filteredOrders.map((order) => {
                  const active = order.id === selectedOrder?.id;
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrderId(order.id)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-[#f4efe5]' : 'hover:bg-[#f4efe5]/50'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-medium text-[#173d31]">
                        {order.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#1d211e]">
                          {order.customerName}
                        </p>
                        <p className="text-[11px] text-[#656a63]">
                          {new Date(order.createdAt).toLocaleDateString(
                            'en-ZA'
                          )}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-[#656a63]">
                        {order.fulfillmentType === 'pickup'
                          ? 'Showroom Pickup'
                          : 'Courier'}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[#b47b32] font-medium">
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#1d211e]">
                        {order.orderStatus}
                      </td>
                      <td className="py-3 px-4 font-mono text-right font-medium text-[#173d31] tabular-nums">
                        {formatZar(order.totalZar, settings.currencySymbol)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Selected Order Inspector */}
        <div className="lg:col-span-5 bg-[#fffdf8] border border-[#d8d0c2] p-6">
          {!selectedOrder ? (
            <p className="text-sm text-[#656a63] text-center py-8">
              Select an order row to manage payment status, workshop progress,
              and internal notes.
            </p>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start justify-between pb-4 border-b border-[#d8d0c2]">
                <div>
                  <p className="font-mono text-xs text-[#b47b32]">
                    Order {selectedOrder.id}
                  </p>
                  <h2 className="font-serif text-2xl text-[#1d211e] mt-0.5">
                    {selectedOrder.customerName}
                  </h2>
                  <p className="text-xs text-[#656a63] mt-0.5">
                    {selectedOrder.customerEmail} ·{' '}
                    <span className="font-mono">
                      {selectedOrder.customerPhone}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderId(null)}
                  aria-label="Close order inspector"
                  className="p-1.5 text-[#656a63] hover:text-[#1d211e] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Line Items */}
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#656a63]">
                  Ordered Pieces
                </p>
                <div className="divide-y divide-[#d8d0c2] border-t border-b border-[#d8d0c2] text-xs">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={`${item.sku}-${idx}`}
                      className="py-2.5 flex justify-between gap-2"
                    >
                      <div>
                        <p className="font-medium text-[#1d211e]">
                          {item.title}
                        </p>
                        <p className="font-mono text-[11px] text-[#656a63]">
                          {item.sku} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-[#173d31] tabular-nums">
                        {formatZar(
                          item.priceZar * item.quantity,
                          settings.currencySymbol
                        )}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm font-medium pt-1">
                  <span>Total (incl. delivery)</span>
                  <span className="font-mono text-[#173d31] tabular-nums">
                    {formatZar(selectedOrder.totalZar, settings.currencySymbol)}
                  </span>
                </div>
              </div>

              {/* Address & Payment Method */}
              <div className="p-3.5 bg-[#f4efe5] border border-[#d8d0c2] text-xs space-y-1">
                <p>
                  <strong>Fulfillment:</strong> {selectedOrder.shippingAddress}
                </p>
                <p>
                  <strong>Payment Gateway:</strong>{' '}
                  {selectedOrder.paymentMethod.toUpperCase()}
                </p>
                {selectedOrder.deliveryNotes && (
                  <p>
                    <strong>Client Notes:</strong> {selectedOrder.deliveryNotes}
                  </p>
                )}
              </div>

              {/* Editable Status Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                    Payment Status
                  </label>
                  <select
                    value={selectedOrder.paymentStatus}
                    onChange={(e) =>
                      onUpdateOrder({
                        ...selectedOrder,
                        paymentStatus: e.target.value as PaymentStatus,
                      })
                    }
                    className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                  >
                    {PAYMENT_STATUS_OPTIONS.map((ps) => (
                      <option key={ps} value={ps}>
                        {ps}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                    Workshop / Order Status
                  </label>
                  <select
                    value={selectedOrder.orderStatus}
                    onChange={(e) =>
                      onUpdateOrder({
                        ...selectedOrder,
                        orderStatus: e.target.value as OrderStatus,
                      })
                    }
                    className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                  >
                    {ORDER_STATUS_OPTIONS.map((os) => (
                      <option key={os} value={os}>
                        {os}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                  Internal Studio Notes
                </label>
                <textarea
                  rows={3}
                  value={selectedOrder.internalNotes ?? ''}
                  onChange={(e) =>
                    onUpdateOrder({
                      ...selectedOrder,
                      internalNotes: e.target.value,
                    })
                  }
                  placeholder="Timber batch, wax cure date, courier waybill..."
                  className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                />
              </div>

              {/* Client Alert Actions (WhatsApp + Email) */}
              <div className="pt-4 border-t border-[#d8d0c2] space-y-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#656a63]">
                  Notify Client of Order Status
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildCustomerOrderWhatsappHref(selectedOrder, settings)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Status Update</span>
                  </a>
                  <a
                    href={buildCustomerOrderMailtoHref(selectedOrder, settings)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#d8d0c2] bg-white hover:border-[#173d31] text-xs font-medium text-[#1d211e]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#b47b32]" />
                    <span>Email Status Update</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
