/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  CartItem,
  CommissionConfig,
  DeliveryMethod,
  EditorialImageKey,
  FormEventKey,
  LegalDocType,
  NotificationLogEntry,
  OrderRecord,
  PaymentMethod,
  Product,
  ProductCategory,
  RecipientEmail,
  RouteView,
  RoutingRule,
  StoreSettings,
} from './types';
import { formatZar } from './data/atelierData';
import {
  dispatchOptionalWebhook,
  dispatchWhatsappWebhook,
  getDefaultStudioState,
  loadStudioState,
  resolveRoutingNotification,
  saveStudioState,
  StudioPersistedState,
} from './lib/studioStore';
import {
  applyDocumentSeo,
  buildPageSeoMetadata,
  buildRoutePath,
  resolveRouteFromPathname,
} from './lib/seo';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ShowroomView } from './components/ShowroomView';
import { CategoryView } from './components/CategoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { CommissionsView } from './components/CommissionsView';
import { AboutView } from './components/AboutView';
import { CheckoutView } from './components/CheckoutView';
import { ContactView } from './components/ContactView';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { PopiaBanner } from './components/PopiaBanner';
import { DriveArchiveModal } from './components/DriveArchiveModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

const CART_STORAGE_KEY = 'eatons_atelier_bag_v2';
const DELIVERY_STORAGE_KEY = 'eatons_atelier_delivery_v2';
const POPIA_STORAGE_KEY = 'eatons_popia_acknowledged_v1';

export default function App() {
  const [studioState, setStudioState] = useState<StudioPersistedState>(() =>
    loadStudioState()
  );

  const initialRoute = resolveRouteFromPathname(
    typeof window !== 'undefined' ? window.location.pathname : '/',
    studioState.products
  );

  const [currentView, setCurrentView] = useState<RouteView>(initialRoute.view);
  const [catalogueCategory, setCatalogueCategory] = useState<ProductCategory>(
    initialRoute.category || 'All Pieces'
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [driveArchiveOpen, setDriveArchiveOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(
    initialRoute.product ?? null
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);
  const [prefilledCommission, setPrefilledCommission] =
    useState<CommissionConfig | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(() => {
    try {
      const saved = localStorage.getItem(DELIVERY_STORAGE_KEY);
      if (
        saved === 'pickup' ||
        saved === 'overberg' ||
        saved === 'cape_town' ||
        saved === 'national'
      ) {
        return saved;
      }
      return 'pickup';
    } catch {
      return 'pickup';
    }
  });

  const [showPopiaBanner, setShowPopiaBanner] = useState<boolean>(() => {
    try {
      return localStorage.getItem(POPIA_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    saveStudioState(studioState);
  }, [studioState]);

  useEffect(() => {
    const meta = buildPageSeoMetadata({
      view: currentView,
      category: catalogueCategory,
      product: inspectedProduct,
      products: studioState.products,
      settings: studioState.settings,
    });
    applyDocumentSeo(meta);
  }, [
    currentView,
    catalogueCategory,
    inspectedProduct,
    studioState.products,
    studioState.settings,
  ]);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPathname(
        window.location.pathname,
        studioState.products
      );
      setCurrentView(next.view);
      if (next.category) setCatalogueCategory(next.category);
      setInspectedProduct(next.product ?? null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [studioState.products]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(DELIVERY_STORAGE_KEY, deliveryMethod);
    } catch {
      // Ignore storage quota errors
    }
  }, [deliveryMethod]);

  const pushRouteUrl = (
    view: RouteView,
    opts?: { category?: string; productId?: string }
  ) => {
    try {
      const targetPath = buildRoutePath(view, opts);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    } catch {
      // Ignore history errors in restricted contexts
    }
  };

  const navigateTo = (view: RouteView, sectionId?: string) => {
    setCurrentView(view);
    if (view !== 'product') {
      setInspectedProduct(null);
    }
    pushRouteUrl(view, {
      category: catalogueCategory,
      productId: inspectedProduct?.id,
    });
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenProductPage = (product: Product) => {
    setInspectedProduct(product);
    setCurrentView('product');
    pushRouteUrl('product', { productId: product.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dispatchNotification = (params: {
    eventKey: FormEventKey;
    formTypeLabel: string;
    customerName: string;
    customerEmail?: string;
    customerPhone?: string;
    orderId?: string;
    totalZar?: number;
    summary: string;
    details: Record<string, string>;
  }): NotificationLogEntry => {
    const entry = resolveRoutingNotification({
      eventKey: params.eventKey,
      customerName: params.customerName,
      customerEmail: params.customerEmail,
      customerPhone: params.customerPhone,
      formTypeLabel: params.formTypeLabel,
      orderId: params.orderId,
      totalZar: params.totalZar,
      payloadSummary: params.summary,
      payloadDetails: params.details,
      recipients: studioState.recipients,
      routingRules: studioState.routingRules,
      settings: studioState.settings,
    });

    setStudioState((prev) => ({
      ...prev,
      notifications: [entry, ...prev.notifications],
    }));

    if (studioState.settings.webhookEndpoint.trim()) {
      void dispatchOptionalWebhook(
        studioState.settings.webhookEndpoint,
        entry
      ).then((ok) => {
        if (ok) {
          setStudioState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) =>
              n.id === entry.id ? { ...n, webhookDispatched: true } : n
            ),
          }));
        }
      });
    }

    if (
      entry.channelsTriggered?.whatsapp &&
      studioState.settings.whatsappWebhookEndpoint?.trim()
    ) {
      void dispatchWhatsappWebhook(
        studioState.settings.whatsappWebhookEndpoint,
        entry
      ).then((ok) => {
        if (ok) {
          setStudioState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) =>
              n.id === entry.id ? { ...n, whatsappWebhookDispatched: true } : n
            ),
          }));
        }
      });
    }

    return entry;
  };

  const handleAddToCart = (product: Product) => {
    if (product.stockStatus === 'Sold / Out of Stock') return;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, product, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const handleCreateOrder = (payload: {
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
  }): OrderRecord => {
    const existingNums = studioState.orders
      .map((o) => Number(o.id.replace(/\D/g, '')))
      .filter((n) => !Number.isNaN(n) && n > 0);
    const nextNum = (existingNums.length > 0 ? Math.max(...existingNums) : 1042) + 1;
    const orderId = `EGD-${nextNum}`;

    const paymentStatus: OrderRecord['paymentStatus'] =
      payload.paymentMethod === 'payfast' || payload.paymentMethod === 'yoco'
        ? 'Paid'
        : payload.paymentMethod === 'cash_deposit'
          ? 'Deposit Received'
          : 'Pending EFT';

    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      fulfillmentType: payload.fulfillmentType,
      shippingAddress: payload.shippingAddress,
      deliveryNotes: payload.deliveryNotes,
      paymentMethod: payload.paymentMethod,
      paymentStatus,
      orderStatus: 'New',
      items: payload.items.map(({ product, quantity }) => ({
        productId: product.id,
        sku: product.sku,
        title: product.title,
        priceZar: product.priceZar,
        quantity,
      })),
      subtotalZar: payload.subtotalZar,
      deliveryZar: payload.deliveryZar,
      totalZar: payload.totalZar,
    };

    const orderedQtyMap = new Map(
      payload.items.map(({ product, quantity }) => [product.id, quantity])
    );

    const notificationEntry = resolveRoutingNotification({
      eventKey: 'new_order',
      formTypeLabel: 'New Store Order',
      customerName: newOrder.customerName,
      customerEmail: newOrder.customerEmail,
      customerPhone: newOrder.customerPhone,
      orderId: newOrder.id,
      totalZar: newOrder.totalZar,
      payloadSummary: `${newOrder.id} · ${newOrder.items.map((i) => `${i.quantity}x ${i.title}`).join(', ')} (${formatZar(newOrder.totalZar, studioState.settings.currencySymbol)})`,
      payloadDetails: {
        OrderID: newOrder.id,
        PaymentMethod: `${newOrder.paymentMethod.toUpperCase()} (${newOrder.paymentStatus})`,
        Fulfillment: newOrder.shippingAddress,
        Items: newOrder.items.map((i) => `${i.sku}: ${i.quantity}x ${i.title}`).join(' | '),
        Total: formatZar(newOrder.totalZar, studioState.settings.currencySymbol),
      },
      recipients: studioState.recipients,
      routingRules: studioState.routingRules,
      settings: studioState.settings,
    });

    setStudioState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      notifications: [notificationEntry, ...prev.notifications],
      products: prev.products.map((prod) => {
        const bought = orderedQtyMap.get(prod.id);
        if (!bought) return prod;
        if (prod.stockStatus !== 'In Stock') return prod;
        const remaining = Math.max(0, prod.stockQty - bought);
        return {
          ...prod,
          stockQty: remaining,
          stockStatus:
            remaining === 0 ? 'Sold / Out of Stock' : prod.stockStatus,
          availability:
            remaining === 0 ? 'Made to Order' : prod.availability,
        };
      }),
    }));

    if (studioState.settings.webhookEndpoint.trim()) {
      void dispatchOptionalWebhook(
        studioState.settings.webhookEndpoint,
        notificationEntry
      ).then((ok) => {
        if (ok) {
          setStudioState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) =>
              n.id === notificationEntry.id
                ? { ...n, webhookDispatched: true }
                : n
            ),
          }));
        }
      });
    }

    if (
      notificationEntry.channelsTriggered?.whatsapp &&
      studioState.settings.whatsappWebhookEndpoint?.trim()
    ) {
      void dispatchWhatsappWebhook(
        studioState.settings.whatsappWebhookEndpoint,
        notificationEntry
      ).then((ok) => {
        if (ok) {
          setStudioState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) =>
              n.id === notificationEntry.id
                ? { ...n, whatsappWebhookDispatched: true }
                : n
            ),
          }));
        }
      });
    }

    setCartItems([]);
    return newOrder;
  };

  const handleSubmitFormBrief = (payload: {
    eventKey: FormEventKey;
    formTypeLabel: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    summary: string;
    details: Record<string, string>;
  }): NotificationLogEntry => {
    return dispatchNotification(payload);
  };

  const handleSubmitProductEnquiry = (payload: {
    product: Product;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    message: string;
  }) => {
    dispatchNotification({
      eventKey: 'product_enquiry',
      formTypeLabel: `Showroom Piece Enquiry (${payload.product.sku})`,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      totalZar: payload.product.priceZar,
      summary: `${payload.product.title} (${payload.product.sku}) — ${payload.message}`,
      details: {
        Piece: `${payload.product.title} (${payload.product.sku})`,
        Price: formatZar(
          payload.product.priceZar,
          studioState.settings.currencySymbol
        ),
        Message: payload.message,
      },
    });
  };

  const handleFilterCatalogue = (category: ProductCategory) => {
    if (category === 'All Pieces') {
      setCatalogueCategory('All Pieces');
      navigateTo('shop');
      return;
    }
    setCatalogueCategory(category);
    setInspectedProduct(null);
    setCurrentView('category');
    pushRouteUrl('category', { category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendCommissionSpec = (spec: CommissionConfig) => {
    setPrefilledCommission(spec);
    navigateTo('contact');
  };

  const handleAssignDriveImage = (productId: string, objectUrl: string) => {
    setStudioState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        if (p.id !== productId) return p;
        const nextImages = [
          objectUrl,
          ...(p.images ?? []).filter((img) => img !== objectUrl),
        ];
        return {
          ...p,
          images: nextImages,
          imageSrc: objectUrl,
        };
      }),
    }));
  };

  const handleAssignEditorialImage = (
    slotKey: EditorialImageKey,
    persistentDataUrl: string
  ) => {
    setStudioState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        editorialImages: {
          ...(prev.settings.editorialImages ?? {}),
          [slotKey]: persistentDataUrl,
        },
      },
    }));
  };

  // Admin Dashboard CRUD Handlers
  const handleSaveProduct = (saved: Product) => {
    setStudioState((prev) => {
      const exists = prev.products.some((p) => p.id === saved.id);
      const nextProducts = exists
        ? prev.products.map((p) => (p.id === saved.id ? saved : p))
        : [saved, ...prev.products];
      return { ...prev, products: nextProducts };
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setStudioState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const handleDuplicateProduct = (source: Product) => {
    const copyId = `prod-${Date.now()}`;
    const copy: Product = {
      ...source,
      id: copyId,
      sku: `${source.sku}-COPY`,
      title: `${source.title} (Copy)`,
      publishStatus: 'Draft',
      featuredOnHome: false,
    };
    setStudioState((prev) => ({
      ...prev,
      products: [copy, ...prev.products],
    }));
  };

  const handleAddCategory = (category: string) => {
    const clean = category.trim();
    if (!clean) return;
    setStudioState((prev) =>
      prev.categories.includes(clean)
        ? prev
        : { ...prev, categories: [...prev.categories, clean] }
    );
  };

  const handleUpdateOrder = (updated: OrderRecord) => {
    setStudioState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === updated.id ? updated : o)),
    }));
  };

  const handleSaveSettings = (settings: StoreSettings) => {
    setStudioState((prev) => ({ ...prev, settings }));
  };

  const handleSaveRecipients = (recipients: RecipientEmail[]) => {
    setStudioState((prev) => ({ ...prev, recipients }));
  };

  const handleSaveRoutingRules = (routingRules: RoutingRule[]) => {
    setStudioState((prev) => ({ ...prev, routingRules }));
  };

  const handleSendTestNotification = (eventKey: FormEventKey) => {
    const rule = studioState.routingRules.find((r) => r.eventKey === eventKey);
    dispatchNotification({
      eventKey,
      formTypeLabel: rule?.label ?? 'Studio Test Notification',
      customerName: 'Studio Test Dispatch',
      customerEmail: 'chriseaton344@gmail.com',
      customerPhone: '+27 71 448 2218',
      orderId: eventKey === 'new_order' ? 'EGD-TEST' : undefined,
      totalZar: eventKey === 'new_order' ? 14500 : undefined,
      summary: `Test alert triggered from Admin Routing Hub for "${rule?.label ?? eventKey}".`,
      details: {
        TestTrigger: 'Manual test from Studio Admin Dashboard',
        EmailWebhookConfigured: studioState.settings.webhookEndpoint
          ? 'Yes'
          : 'No',
        WhatsAppWebhookConfigured: studioState.settings.whatsappWebhookEndpoint
          ? 'Yes'
          : 'No',
      },
    });
  };

  const handleUpdateNotification = (entry: NotificationLogEntry) => {
    setStudioState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === entry.id ? entry : n
      ),
    }));
  };

  const handleClearReadNotifications = () => {
    setStudioState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => !n.read),
    }));
  };

  const handleResetDemoData = () => {
    const defaults = getDefaultStudioState();
    setStudioState(defaults);
    setCartItems([]);
  };

  const handleAcknowledgePopia = () => {
    setShowPopiaBanner(false);
    try {
      localStorage.setItem(POPIA_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (currentView === 'admin') {
    return (
      <>
        <AdminDashboard
          products={studioState.products}
          categories={studioState.categories}
          orders={studioState.orders}
          settings={studioState.settings}
          recipients={studioState.recipients}
          routingRules={studioState.routingRules}
          notifications={studioState.notifications}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onDuplicateProduct={handleDuplicateProduct}
          onAddCategory={handleAddCategory}
          onUpdateOrder={handleUpdateOrder}
          onSaveSettings={handleSaveSettings}
          onSaveRecipients={handleSaveRecipients}
          onSaveRoutingRules={handleSaveRoutingRules}
          onSendTestNotification={handleSendTestNotification}
          onUpdateNotification={handleUpdateNotification}
          onClearReadNotifications={handleClearReadNotifications}
          onResetDemoData={handleResetDemoData}
          onExitToStore={() => navigateTo('home')}
          onViewProductOnStore={handleOpenProductPage}
          onOpenDriveArchive={() => setDriveArchiveOpen(true)}
        />
        <DriveArchiveModal
          isOpen={driveArchiveOpen}
          onClose={() => setDriveArchiveOpen(false)}
          catalogue={studioState.products}
          onAssignDriveImage={handleAssignDriveImage}
          onAssignEditorialImage={handleAssignEditorialImage}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c1b19]">
      <Header
        currentView={currentView}
        activeCategory={catalogueCategory}
        categories={studioState.categories}
        onNavigate={navigateTo}
        onSelectCategory={handleFilterCatalogue}
        cartCount={cartCount}
        storeName={studioState.settings.storeName}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            catalogue={studioState.products}
            settings={studioState.settings}
            onNavigate={navigateTo}
            onInspectProduct={handleOpenProductPage}
            onAddToCart={handleAddToCart}
            onFilterCatalogue={handleFilterCatalogue}
            onSendCommissionSpec={handleSendCommissionSpec}
          />
        )}

        {currentView === 'shop' && (
          <ShowroomView
            key={catalogueCategory}
            initialCategory={catalogueCategory}
            catalogue={studioState.products}
            categories={studioState.categories}
            settings={studioState.settings}
            onInspectProduct={handleOpenProductPage}
            onSelectCategory={handleFilterCatalogue}
            onAddToCart={handleAddToCart}
            onOpenDriveArchive={() => setDriveArchiveOpen(true)}
          />
        )}

        {currentView === 'category' && (
          <CategoryView
            key={catalogueCategory}
            categoryName={catalogueCategory}
            catalogue={studioState.products}
            categories={studioState.categories}
            settings={studioState.settings}
            onNavigate={navigateTo}
            onSelectCategory={handleFilterCatalogue}
            onInspectProduct={handleOpenProductPage}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'product' && inspectedProduct && (
          <ProductDetailView
            key={inspectedProduct.id}
            product={inspectedProduct}
            catalogue={studioState.products}
            settings={studioState.settings}
            onNavigate={navigateTo}
            onSelectCategory={handleFilterCatalogue}
            onInspectProduct={handleOpenProductPage}
            onAddToCart={handleAddToCart}
            onSubmitProductEnquiry={handleSubmitProductEnquiry}
          />
        )}

        {currentView === 'commissions' && (
          <CommissionsView
            settings={studioState.settings}
            onNavigate={navigateTo}
            onSendCommissionSpec={handleSendCommissionSpec}
          />
        )}

        {currentView === 'about' && (
          <AboutView settings={studioState.settings} onNavigate={navigateTo} />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            items={cartItems}
            deliveryMethod={deliveryMethod}
            settings={studioState.settings}
            onChangeDeliveryMethod={setDeliveryMethod}
            onCreateOrder={handleCreateOrder}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'contact' && (
          <ContactView
            settings={studioState.settings}
            prefilledCommission={prefilledCommission}
            onClearPrefilledCommission={() => setPrefilledCommission(null)}
            onSubmitFormBrief={handleSubmitFormBrief}
          />
        )}
      </main>

      <Footer
        settings={studioState.settings}
        categories={studioState.categories}
        onNavigate={navigateTo}
        onSelectCategory={handleFilterCatalogue}
        onOpenLegal={setActiveLegalDoc}
        onOpenDriveArchive={() => setDriveArchiveOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        deliveryMethod={deliveryMethod}
        settings={studioState.settings}
        onChangeDeliveryMethod={setDeliveryMethod}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => navigateTo('checkout')}
        onBrowseCatalogue={() => navigateTo('shop')}
      />

      <DriveArchiveModal
        isOpen={driveArchiveOpen}
        onClose={() => setDriveArchiveOpen(false)}
        catalogue={studioState.products}
        onAssignDriveImage={handleAssignDriveImage}
        onAssignEditorialImage={handleAssignEditorialImage}
      />

      <LegalModal
        activeDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      <PopiaBanner
        visible={showPopiaBanner}
        onAccept={handleAcknowledgePopia}
        onOpenPolicy={setActiveLegalDoc}
      />
    </div>
  );
}

