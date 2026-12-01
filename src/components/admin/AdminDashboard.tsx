import React, { useState } from 'react';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Package,
  RotateCcw,
  Settings,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  FormEventKey,
  NotificationLogEntry,
  OrderRecord,
  Product,
  RecipientEmail,
  RoutingRule,
  StoreSettings,
} from '../../types';
import { AdminOverview, AdminTab } from './AdminOverview';
import { AdminProducts } from './AdminProducts';
import { AdminOrders } from './AdminOrders';
import { AdminSettings } from './AdminSettings';
import { AdminRoutingHub } from './AdminRoutingHub';
import { buildMailtoHref, buildWhatsappHref } from '../../lib/studioStore';

interface AdminDashboardProps {
  products: Product[];
  categories: string[];
  orders: OrderRecord[];
  settings: StoreSettings;
  recipients: RecipientEmail[];
  routingRules: RoutingRule[];
  notifications: NotificationLogEntry[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onDuplicateProduct: (product: Product) => void;
  onAddCategory: (category: string) => void;
  onUpdateOrder: (order: OrderRecord) => void;
  onSaveSettings: (settings: StoreSettings) => void;
  onSaveRecipients: (recipients: RecipientEmail[]) => void;
  onSaveRoutingRules: (rules: RoutingRule[]) => void;
  onSendTestNotification: (eventKey: FormEventKey) => void;
  onUpdateNotification: (entry: NotificationLogEntry) => void;
  onClearReadNotifications: () => void;
  onResetDemoData: () => void;
  onExitToStore: () => void;
  onViewProductOnStore: (product: Product) => void;
  onOpenDriveArchive?: () => void;
}

const SIDEBAR_ITEMS: {
  id: AdminTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'settings', label: 'Store Settings', icon: Settings },
  { id: 'routing', label: 'Form Routing & Alerts', icon: Bell },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  categories,
  orders,
  settings,
  recipients,
  routingRules,
  notifications,
  onSaveProduct,
  onDeleteProduct,
  onDuplicateProduct,
  onAddCategory,
  onUpdateOrder,
  onSaveSettings,
  onSaveRecipients,
  onSaveRoutingRules,
  onSendTestNotification,
  onUpdateNotification,
  onClearReadNotifications,
  onResetDemoData,
  onExitToStore,
  onViewProductOnStore,
  onOpenDriveArchive,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [inspectingOrderId, setInspectingOrderId] = useState<string | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const STUDIO_SESSION_KEY = 'eatons_studio_session_v1';

  // Studio Login Session Gate
  const [pinUnlocked, setPinUnlocked] = useState<boolean>(() => {
    if (!settings.adminPinEnabled) return true;
    try {
      return sessionStorage.getItem(STUDIO_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [studioEmail, setStudioEmail] = useState('chriseaton344@gmail.com');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleTabSwitch = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem(STUDIO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setPinUnlocked(false);
    setPinInput('');
    onExitToStore();
  };

  if (settings.adminPinEnabled && !pinUnlocked) {
    return (
      <div className="min-h-screen bg-[#f4efe5] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#fffdf8] border border-[#d8d0c2] p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[#d8d0c2]">
            <Lock className="w-5 h-5 text-[#b47b32]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
                {settings.storeName}
              </p>
              <h1 className="font-serif text-2xl text-[#1d211e]">
                Studio Member Login
              </h1>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#656a63]">
            Private access for Chris Eaton, Brad Greeff, and authorised studio
            staff at 22 Long St, Victoria Square, Hermanus.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pinInput.trim() === settings.adminPinCode) {
                try {
                  sessionStorage.setItem(STUDIO_SESSION_KEY, 'true');
                } catch {
                  // Ignore storage errors
                }
                setPinUnlocked(true);
                setPinError(false);
              } else {
                setPinError(true);
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                Studio Email
              </label>
              <input
                type="email"
                required
                value={studioEmail}
                onChange={(e) => setStudioEmail(e.target.value)}
                placeholder="chriseaton344@gmail.com"
                className="w-full px-4 py-2.5 bg-[#f4efe5]/60 border border-[#d8d0c2] text-sm text-[#1d211e] focus:border-[#173d31] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                Studio Passcode
              </label>
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(false);
                }}
                placeholder="••••"
                className="w-full px-4 py-3 bg-[#f4efe5]/60 border border-[#d8d0c2] font-mono text-base tracking-widest focus:border-[#173d31] focus:outline-none"
              />
              {pinError && (
                <p className="text-xs text-[#b47b32] mt-1.5">
                  Incorrect studio passcode. Please try again.
                </p>
              )}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 py-3 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer"
              >
                Sign In to Studio
              </button>
              <button
                type="button"
                onClick={onExitToStore}
                className="px-4 py-3 border border-[#d8d0c2] text-xs text-[#656a63] hover:text-[#1d211e] cursor-pointer"
              >
                Back to Store
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const activeLabel =
    SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label ?? 'Overview';

  return (
    <div className="min-h-screen bg-[#f4efe5] text-[#1d211e] flex">
      {/* Desktop Left Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between bg-[#173d31] text-[#f4efe5] border-r border-[#173d31] transition-all duration-200 shrink-0 ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div>
          {/* Sidebar Brand Header */}
          <div className="h-16 px-4 border-b border-white/15 flex items-center justify-between">
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#b47b32] font-medium truncate">
                  Studio Admin
                </p>
                <p className="font-serif text-lg text-[#fffdf8] truncate">
                  Eaton’s Creative
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={
                sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
              }
              className="p-1.5 text-[#f4efe5]/80 hover:text-white cursor-pointer"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Nav Links */}
          <nav className="py-4 space-y-1 px-2">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSwitch(item.id)}
                  title={item.label}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#fffdf8] text-[#173d31]'
                      : 'text-[#f4efe5]/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#b47b32]' : ''
                      }`}
                    />
                    {!sidebarCollapsed && (
                      <span className="truncate whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {!sidebarCollapsed &&
                    item.id === 'routing' &&
                    unreadCount > 0 && (
                      <span className="font-mono text-[11px] px-1.5 py-0.5 bg-[#b47b32] text-[#fffdf8] tabular-nums">
                        {unreadCount}
                      </span>
                    )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Store & Sign Out Links */}
        <div className="p-3 border-t border-white/15 space-y-2">
          <button
            type="button"
            onClick={onExitToStore}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 border border-white/25 hover:border-[#b47b32] text-xs text-[#fffdf8] transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#b47b32]" />
            {!sidebarCollapsed && (
              <span className="whitespace-nowrap">View Live Store</span>
            )}
          </button>
          {settings.adminPinEnabled && (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs text-[#f4efe5]/75 hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              {!sidebarCollapsed && (
                <span className="whitespace-nowrap">Sign Out</span>
              )}
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#1d211e]/50"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#173d31] text-[#f4efe5] h-full flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <span className="font-serif text-xl text-[#fffdf8]">
                  Studio Admin
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-1 text-white/80"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTabSwitch(item.id)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-xs font-medium cursor-pointer ${
                        isActive
                          ? 'bg-[#fffdf8] text-[#173d31]'
                          : 'text-[#f4efe5]/85 hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </span>
                      {item.id === 'routing' && unreadCount > 0 && (
                        <span className="font-mono text-[11px] px-1.5 py-0.5 bg-[#b47b32] text-white">
                          {unreadCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={onExitToStore}
              className="w-full py-2.5 border border-white/25 text-xs text-white"
            >
              View Live Store
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#fffdf8]/95 backdrop-blur-md border-b border-[#d8d0c2] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 border border-[#d8d0c2] text-[#173d31] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs text-[#656a63] truncate">
              <span>{settings.storeName}</span>
              <span className="mx-2">/</span>
              <span className="text-[#173d31] font-medium">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleTabSwitch('routing')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#d8d0c2] bg-[#f4efe5]/60 hover:border-[#173d31] text-xs text-[#1d211e] cursor-pointer whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5 text-[#b47b32]" />
              <span className="font-mono tabular-nums">{unreadCount}</span>
              <span className="hidden sm:inline">Alerts</span>
            </button>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 border border-[#b47b32] bg-[#fffdf8] px-2.5 py-1">
                <span className="text-[11px] text-[#1d211e]">Reset all?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetDemoData();
                    setConfirmReset(false);
                  }}
                  className="px-2 py-0.5 bg-[#b47b32] text-white text-[11px] font-medium cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-1.5 py-0.5 text-[11px] text-[#656a63] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#d8d0c2] bg-white hover:border-[#b47b32] text-xs text-[#656a63] hover:text-[#1d211e] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset Demo Data</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExitToStore}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              <span>Live Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {settings.adminPinEnabled && (
              <button
                type="button"
                onClick={handleSignOut}
                title="Lock and sign out of Studio Dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#d8d0c2] bg-white hover:border-[#b47b32] text-xs text-[#656a63] hover:text-[#1d211e] cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
          </div>
        </header>

        {/* Active Panel */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <AdminOverview
              products={products}
              orders={orders}
              notifications={notifications}
              settings={settings}
              onSelectTab={handleTabSwitch}
              onInspectOrder={(orderId) => {
                setInspectingOrderId(orderId);
                handleTabSwitch('orders');
              }}
              onInspectProduct={(productId) => {
                setEditingProductId(productId);
                handleTabSwitch('products');
              }}
            />
          )}

          {activeTab === 'products' && (
            <AdminProducts
              key={editingProductId || 'list'}
              products={products}
              categories={categories}
              settings={settings}
              initialEditingProductId={editingProductId}
              onSaveProduct={(prod) => {
                onSaveProduct(prod);
                setEditingProductId(null);
              }}
              onDeleteProduct={onDeleteProduct}
              onDuplicateProduct={onDuplicateProduct}
              onAddCategory={onAddCategory}
              onViewProductOnStore={onViewProductOnStore}
            />
          )}

          {activeTab === 'orders' && (
            <AdminOrders
              orders={orders}
              settings={settings}
              initialOrderId={inspectingOrderId}
              onUpdateOrder={onUpdateOrder}
            />
          )}

          {activeTab === 'settings' && (
            <AdminSettings
              settings={settings}
              onSaveSettings={onSaveSettings}
              onOpenDriveArchive={onOpenDriveArchive}
            />
          )}

          {activeTab === 'routing' && (
            <AdminRoutingHub
              recipients={recipients}
              routingRules={routingRules}
              notifications={notifications}
              settings={settings}
              onSaveRecipients={onSaveRecipients}
              onSaveRoutingRules={onSaveRoutingRules}
              onSendTestNotification={onSendTestNotification}
              onUpdateNotification={onUpdateNotification}
              onClearReadNotifications={onClearReadNotifications}
              buildMailtoHref={buildMailtoHref}
              buildWhatsappHref={buildWhatsappHref}
            />
          )}
        </main>
      </div>
    </div>
  );
};
