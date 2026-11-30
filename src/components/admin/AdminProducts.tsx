import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Edit3,
  ExternalLink,
  Image as ImageIcon,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  Product,
  ProductCondition,
  PublishStatus,
  StockStatus,
  StoreSettings,
  TimberMedium,
} from '../../types';
import { formatZar } from '../../data/atelierData';
import { AtelierVisual } from '../AtelierVisual';

interface AdminProductsProps {
  products: Product[];
  categories: string[];
  settings: StoreSettings;
  initialEditingProductId?: string | null;
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onDuplicateProduct: (product: Product) => void;
  onAddCategory: (categoryName: string) => void;
  onViewProductOnStore: (product: Product) => void;
}

const TIMBER_OPTIONS: Exclude<TimberMedium, 'All Media'>[] = [
  'Reclaimed Wood',
  'American Ash',
  'Oak',
  'Oregon Pine',
  'Forged Brass & Iron',
  'Belgian Linen',
];

const CONDITION_OPTIONS: ProductCondition[] = [
  'One-of-a-Kind',
  'Made to Order',
  'Restored Vintage',
];

const STOCK_STATUS_OPTIONS: StockStatus[] = [
  'In Stock',
  'Made to Order',
  'Sold / Out of Stock',
];

function createBlankProduct(defaultCategory: string): Product {
  const uniqueSuffix = Math.floor(100 + Math.random() * 900);
  return {
    id: `prod-${Date.now()}`,
    sku: `EGD-NEW-${uniqueSuffix}`,
    title: '',
    category: defaultCategory,
    medium: 'Reclaimed Wood',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 8500,
    dimensions: '1800mm × 900mm × 760mm',
    materialsSummary: 'Handcrafted solid timber · Sandbaai studio finish',
    finishSpec: 'Hand-rubbed matte wax & natural oil',
    shortSummary: '',
    provenanceStory: '',
    images: [],
    imageAlt: "Eaton's Guys of Design bespoke piece",
    featuredOnHome: false,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: '4–6 weeks workshop fabrication',
  };
}

export const AdminProducts: React.FC<AdminProductsProps> = ({
  products,
  categories,
  settings,
  initialEditingProductId,
  onSaveProduct,
  onDeleteProduct,
  onDuplicateProduct,
  onAddCategory,
  onViewProductOnStore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState<'All' | PublishStatus>(
    'All'
  );
  const [editingProduct, setEditingProduct] = useState<Product | null>(() => {
    if (!initialEditingProductId) return null;
    return products.find((p) => p.id === initialEditingProductId) ?? null;
  });
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [newImageUrlInput, setNewImageUrlInput] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchCat =
        filterCategory === 'All' || p.category === filterCategory;
      const matchStatus =
        filterStatus === 'All' || p.publishStatus === filterStatus;
      return matchQuery && matchCat && matchStatus;
    });
  }, [products, searchQuery, filterCategory, filterStatus]);

  const handleOpenNew = () => {
    setFormError(null);
    setEditingProduct(createBlankProduct(categories[0] || 'Bespoke Furniture'));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !editingProduct) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUrl = reader.result;
          setEditingProduct((prev) => {
            if (!prev) return prev;
            const nextImages = [...prev.images, dataUrl];
            return {
              ...prev,
              images: nextImages,
              imageSrc: nextImages[0],
            };
          });
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    const trimmed = newImageUrlInput.trim();
    if (!trimmed || !editingProduct) return;
    const nextImages = [...editingProduct.images, trimmed];
    setEditingProduct({
      ...editingProduct,
      images: nextImages,
      imageSrc: nextImages[0],
    });
    setNewImageUrlInput('');
  };

  const handleMoveImage = (idx: number, dir: -1 | 1) => {
    if (!editingProduct) return;
    const target = idx + dir;
    if (target < 0 || target >= editingProduct.images.length) return;
    const nextImages = [...editingProduct.images];
    [nextImages[idx], nextImages[target]] = [
      nextImages[target],
      nextImages[idx],
    ];
    setEditingProduct({
      ...editingProduct,
      images: nextImages,
      imageSrc: nextImages[0],
    });
  };

  const handleRemoveImage = (idx: number) => {
    if (!editingProduct) return;
    const nextImages = editingProduct.images.filter((_, i) => i !== idx);
    setEditingProduct({
      ...editingProduct,
      images: nextImages,
      imageSrc: nextImages[0],
    });
  };

  const handleSaveEditor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (!editingProduct.title.trim() || !editingProduct.sku.trim()) {
      setFormError('Product Name and SKU / Slug are required.');
      return;
    }

    const derivedAvailability: Product['availability'] =
      editingProduct.stockStatus === 'Made to Order'
        ? 'Made to Order'
        : editingProduct.condition === 'One-of-a-Kind'
        ? 'One-of-a-Kind'
        : 'In Showroom';

    const finalized: Product = {
      ...editingProduct,
      title: editingProduct.title.trim(),
      sku: editingProduct.sku.trim().toUpperCase(),
      availability: derivedAvailability,
      imageSrc: editingProduct.images[0] || editingProduct.imageSrc,
      imageAlt: editingProduct.imageAlt || editingProduct.title.trim(),
    };

    onSaveProduct(finalized);
    setEditingProduct(null);
    setFormError(null);
  };

  // WordPress Meta-Box Add / Edit Product View
  if (editingProduct) {
    return (
      <form onSubmit={handleSaveEditor} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#d8d0c2]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
              Products / Editor
            </p>
            <h1 className="font-serif text-3xl text-[#1d211e] mt-1">
              {products.some((p) => p.id === editingProduct.id)
                ? `Edit Product — ${editingProduct.title || editingProduct.sku}`
                : 'Add New Studio Piece'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className="px-4 py-2 border border-[#d8d0c2] bg-[#fffdf8] text-xs font-medium text-[#1d211e] hover:border-[#173d31] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer"
            >
              Save & Sync to Storefront
            </button>
          </div>
        </div>

        {formError && (
          <div className="p-4 bg-[#fffdf8] border border-[#b47b32] text-xs text-[#1d211e]">
            {formError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Left Column (WordPress Content & Provenance Editor) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
              <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
                Primary Piece Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.title}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        title: e.target.value,
                      })
                    }
                    placeholder="e.g. Reclaimed Church Timber Banquet Table"
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] focus:border-[#173d31] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    SKU / Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.sku}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        sku: e.target.value,
                      })
                    }
                    placeholder="EGD-TBL-09"
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] focus:border-[#173d31] focus:outline-none text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Short Showroom Summary
                </label>
                <input
                  type="text"
                  value={editingProduct.shortSummary}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      shortSummary: e.target.value,
                    })
                  }
                  placeholder="Concise 1-line gallery summary"
                  className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] focus:border-[#173d31] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Full Description & Provenance Story
                </label>
                <textarea
                  rows={5}
                  value={editingProduct.provenanceStory}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      provenanceStory: e.target.value,
                    })
                  }
                  placeholder="Describe timber provenance, Sandbaai workshop fabrication, joinery details, and story..."
                  className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] focus:border-[#173d31] focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Technical Specifications Meta-Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
              <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
                Craft & Architectural Specifications
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Timber / Material Medium
                  </label>
                  <select
                    value={editingProduct.medium}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        medium: e.target.value as Exclude<
                          TimberMedium,
                          'All Media'
                        >,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
                  >
                    {TIMBER_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Condition Classification
                  </label>
                  <select
                    value={editingProduct.condition}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        condition: e.target.value as ProductCondition,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
                  >
                    {CONDITION_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Dimensions (L × W × H)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.dimensions}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        dimensions: e.target.value,
                      })
                    }
                    placeholder="2400mm × 1000mm × 760mm"
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Lead Time / Availability Note
                  </label>
                  <input
                    type="text"
                    value={editingProduct.leadTime}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        leadTime: e.target.value,
                      })
                    }
                    placeholder="4–6 weeks workshop fabrication"
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Materials Summary
                  </label>
                  <input
                    type="text"
                    value={editingProduct.materialsSummary}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        materialsSummary: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Surface Finish Spec
                  </label>
                  <input
                    type="text"
                    value={editingProduct.finishSpec}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        finishSpec: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Product Gallery Meta-Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#d8d0c2]">
                <div>
                  <h2 className="font-serif text-xl text-[#1d211e]">
                    Product Gallery
                  </h2>
                  <p className="text-xs text-[#656a63]">
                    First image acts as Featured Image on the Showroom Catalogue.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image Files</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-2">
                <input
                  type="url"
                  value={newImageUrlInput}
                  onChange={(e) => setNewImageUrlInput(e.target.value)}
                  placeholder="Paste direct image URL (https://... or /src/assets/...)"
                  className="flex-1 px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-4 py-2 border border-[#173d31] text-[#173d31] hover:bg-[#173d31] hover:text-[#fffdf8] text-xs font-medium cursor-pointer"
                >
                  Add URL
                </button>
              </div>

              {editingProduct.images.length === 0 ? (
                <div className="p-6 border border-dashed border-[#d8d0c2] bg-[#f4efe5]/40 text-center text-xs text-[#656a63]">
                  <ImageIcon className="w-6 h-6 mx-auto text-[#b47b32] mb-2" />
                  No custom gallery images added yet. Upload a photo or paste an
                  image URL above.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {editingProduct.images.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl.slice(0, 24)}-${idx}`}
                      className="border border-[#d8d0c2] bg-[#f4efe5] p-2.5 space-y-2"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-white border border-[#d8d0c2]">
                        <img
                          src={imgUrl}
                          alt={`Gallery item ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono text-[#173d31] font-medium">
                          {idx === 0 ? 'Featured' : `Slide #${idx + 1}`}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move image up"
                            className="p-1 border border-[#d8d0c2] bg-white disabled:opacity-40 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 1)}
                            disabled={idx === editingProduct.images.length - 1}
                            aria-label="Move image down"
                            className="p-1 border border-[#d8d0c2] bg-white disabled:opacity-40 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            aria-label="Remove image"
                            className="p-1 border border-[#d8d0c2] bg-white text-[#656a63] hover:text-[#1d211e] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Meta-Boxes (Publish, Pricing, Stock, Category, Bob Shop) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Publish Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5 space-y-4">
              <h3 className="font-serif text-lg text-[#1d211e] pb-2 border-b border-[#d8d0c2]">
                Publish & Visibility
              </h3>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Publish Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Published', 'Draft'] as PublishStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() =>
                        setEditingProduct({
                          ...editingProduct,
                          publishStatus: status,
                        })
                      }
                      className={`py-2 text-xs font-medium border cursor-pointer ${
                        editingProduct.publishStatus === status
                          ? 'bg-[#173d31] text-[#fffdf8] border-[#173d31]'
                          : 'bg-[#f4efe5] text-[#1d211e] border-[#d8d0c2]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#1d211e] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.featuredOnHome)}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      featuredOnHome: e.target.checked,
                    })
                  }
                  className="accent-[#173d31]"
                />
                <span>Feature on Homepage Showroom Grid</span>
              </label>
            </div>

            {/* Pricing & Inventory Meta-Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5 space-y-4">
              <h3 className="font-serif text-lg text-[#1d211e] pb-2 border-b border-[#d8d0c2]">
                Pricing & Stock ({settings.currencySymbol})
              </h3>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Price ({settings.currencySymbol} ZAR)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  required
                  value={editingProduct.priceZar}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      priceZar: Number(e.target.value),
                    })
                  }
                  className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono tabular-nums"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Compare-At ({settings.currencySymbol})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={editingProduct.compareAtZar ?? ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        compareAtZar: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="Optional"
                    className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                    Stock Qty
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editingProduct.stockQty}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stockQty: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Stock Status
                </label>
                <select
                  value={editingProduct.stockStatus}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stockStatus: e.target.value as StockStatus,
                    })
                  }
                  className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                >
                  {STOCK_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1.5">
                  Deposit / Commission Note
                </label>
                <input
                  type="text"
                  value={editingProduct.depositNote ?? ''}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      depositNote: e.target.value,
                    })
                  }
                  placeholder="e.g. 50% studio deposit on order"
                  className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                />
              </div>
            </div>

            {/* Categories Meta-Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5 space-y-4">
              <h3 className="font-serif text-lg text-[#1d211e] pb-2 border-b border-[#d8d0c2]">
                Product Category
              </h3>

              <select
                value={editingProduct.category}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    category: e.target.value,
                  })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newCategoryInput}
                  onChange={(e) => setNewCategoryInput(e.target.value)}
                  placeholder="New custom category..."
                  className="flex-1 px-3 py-1.5 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = newCategoryInput.trim();
                    if (!trimmed) return;
                    onAddCategory(trimmed);
                    setEditingProduct({
                      ...editingProduct,
                      category: trimmed,
                    });
                    setNewCategoryInput('');
                  }}
                  className="px-3 py-1.5 border border-[#173d31] text-[#173d31] text-xs font-medium cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Bob Shop Sync Meta-Box */}
            <div className="bg-[#fffdf8] border border-[#d8d0c2] p-5 space-y-3">
              <h3 className="font-serif text-lg text-[#1d211e] pb-2 border-b border-[#d8d0c2]">
                Bob Shop Verification
              </h3>
              <label className="flex items-center gap-2.5 text-xs text-[#1d211e] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.verifiedOnBobShop)}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      verifiedOnBobShop: e.target.checked,
                    })
                  }
                  className="accent-[#173d31]"
                />
                <span>Display “Verified on Bob Shop” Badge</span>
              </label>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                  Bob Shop Listing URL
                </label>
                <input
                  type="url"
                  value={editingProduct.bobShopUrl ?? ''}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      bobShopUrl: e.target.value,
                    })
                  }
                  placeholder={settings.bobShopStoreUrl}
                  className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d8d0c2]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
            WordPress Catalogue Manager
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1d211e] mt-1">
            Studio Products
          </h1>
        </div>
        <button
          type="button"
          onClick={handleOpenNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Piece</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#fffdf8] border border-[#d8d0c2] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#656a63] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product title, SKU, or category..."
            className="w-full pl-9 pr-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs focus:border-[#173d31] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div className="inline-flex border border-[#d8d0c2]">
            {(['All', 'Published', 'Draft'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-2 text-xs cursor-pointer ${
                  filterStatus === st
                    ? 'bg-[#173d31] text-[#fffdf8]'
                    : 'bg-[#fffdf8] text-[#656a63] hover:text-[#1d211e]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-[#fffdf8] border border-[#d8d0c2] overflow-x-auto">
        {filteredProducts.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="font-serif text-2xl text-[#1d211e]">
              No products found
            </p>
            <p className="text-xs text-[#656a63]">
              Adjust your search filter or create a new studio piece.
            </p>
            <button
              type="button"
              onClick={handleOpenNew}
              className="px-5 py-2 bg-[#173d31] text-[#fffdf8] text-xs font-medium cursor-pointer"
            >
              Add New Piece
            </button>
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f4efe5] text-[#656a63] uppercase tracking-[0.12em] border-b border-[#d8d0c2]">
              <tr>
                <th className="py-3 px-4 font-medium">Piece</th>
                <th className="py-3 px-4 font-medium">SKU</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium text-right">Price</th>
                <th className="py-3 px-4 font-medium">Stock</th>
                <th className="py-3 px-4 font-medium">Bob Shop</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d0c2]">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-[#f4efe5]/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3 min-w-[220px]">
                      <div className="w-12 h-10 shrink-0 border border-[#d8d0c2] overflow-hidden">
                        <AtelierVisual
                          imageSrc={product.images[0] || product.imageSrc}
                          plateKey={product.plateKey}
                          alt={product.imageAlt}
                          sku={product.sku}
                          aspectClass="aspect-[4/3]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingProduct(product)}
                        className="font-medium text-sm text-[#1d211e] hover:text-[#173d31] text-left cursor-pointer"
                      >
                        {product.title}
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-[#656a63]">
                    {product.sku}
                  </td>
                  <td className="py-3 px-4 text-[#1d211e]">
                    {product.category}
                  </td>
                  <td className="py-3 px-4 font-mono text-right font-medium text-[#173d31] tabular-nums">
                    {formatZar(product.priceZar, settings.currencySymbol)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-medium ${
                        product.stockStatus === 'Sold / Out of Stock'
                          ? 'text-[#b47b32]'
                          : 'text-[#173d31]'
                      }`}
                    >
                      {product.stockStatus}
                    </span>
                    <span className="block font-mono text-[11px] text-[#656a63] tabular-nums">
                      Qty: {product.stockQty}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSaveProduct({
                          ...product,
                          verifiedOnBobShop: !product.verifiedOnBobShop,
                        })
                      }
                      className={`px-2.5 py-1 border text-[11px] cursor-pointer ${
                        product.verifiedOnBobShop
                          ? 'border-[#b47b32] text-[#b47b32] bg-[#fffdf8]'
                          : 'border-[#d8d0c2] text-[#656a63]'
                      }`}
                    >
                      {product.verifiedOnBobShop ? 'Synced' : 'Off'}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSaveProduct({
                          ...product,
                          publishStatus:
                            product.publishStatus === 'Published'
                              ? 'Draft'
                              : 'Published',
                        })
                      }
                      className={`px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                        product.publishStatus === 'Published'
                          ? 'bg-[#173d31] text-[#fffdf8]'
                          : 'bg-[#d8d0c2]/60 text-[#1d211e]'
                      }`}
                    >
                      {product.publishStatus}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingProduct(product)}
                        title="Edit product"
                        className="p-1.5 border border-[#d8d0c2] hover:border-[#173d31] text-[#1d211e] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateProduct(product)}
                        title="Duplicate product"
                        className="p-1.5 border border-[#d8d0c2] hover:border-[#173d31] text-[#1d211e] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewProductOnStore(product)}
                        title="View on public store"
                        className="p-1.5 border border-[#d8d0c2] hover:border-[#173d31] text-[#1d211e] cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      {confirmDeleteId === product.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteProduct(product.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2 py-1 bg-[#b47b32] text-[#fffdf8] text-[11px] font-medium cursor-pointer"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(product.id)}
                          title="Delete product"
                          className="p-1.5 border border-[#d8d0c2] hover:border-[#b47b32] text-[#656a63] hover:text-[#b47b32] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
