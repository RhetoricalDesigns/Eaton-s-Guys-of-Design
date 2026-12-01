import React, { useEffect, useState } from 'react';
import { Check, FolderOpen, RotateCcw, Save } from 'lucide-react';
import { EditorialImageKey, StoreSettings } from '../../types';
import { STUDIO_IMAGES } from '../../data/atelierData';
import { EDITORIAL_SLOTS } from '../DriveArchiveModal';

interface AdminSettingsProps {
  settings: StoreSettings;
  onSaveSettings: (next: StoreSettings) => void;
  onOpenDriveArchive?: () => void;
}

const DEFAULT_EDITORIAL_MAP: Record<EditorialImageKey, string> = {
  heroAtelier: STUDIO_IMAGES.heroAtelier,
  craftsmanWorkshop: STUDIO_IMAGES.linenDaybedCoffeeTable,
  tileDining: STUDIO_IMAGES.reclaimedSteelTable,
  tileIslands: STUDIO_IMAGES.steelTimberVitrine,
  tileDriftwood: STUDIO_IMAGES.rollingBeamConsole,
  tileLighting: STUDIO_IMAGES.beadedChandelierDark,
};

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  settings,
  onSaveSettings,
  onOpenDriveArchive,
}) => {
  const [draft, setDraft] = useState<StoreSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d8d0c2]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
            Storefront, Payments & Logistics
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1d211e] mt-1">
            eCommerce Store Settings
          </h1>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer whitespace-nowrap"
        >
          {savedNotice ? (
            <>
              <Check className="w-4 h-4" />
              <span>Settings Saved</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Store Settings</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Studio Identity & Trading Hours */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Studio Identity & Showroom Address
          </h2>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Store Name
            </label>
            <input
              type="text"
              value={draft.storeName}
              onChange={(e) => setDraft({ ...draft, storeName: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Legal / Trading Alias
            </label>
            <input
              type="text"
              value={draft.tradingAlias}
              onChange={(e) =>
                setDraft({ ...draft, tradingAlias: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Showroom & Workshop Address
            </label>
            <input
              type="text"
              value={draft.showroomAddress}
              onChange={(e) =>
                setDraft({ ...draft, showroomAddress: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Trading Hours Summary
            </label>
            <input
              type="text"
              value={draft.tradingHoursSummary}
              onChange={(e) =>
                setDraft({ ...draft, tradingHoursSummary: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
            />
          </div>
        </section>

        {/* Currency & VAT Configuration */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Currency & South African VAT Display
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Currency Symbol
              </label>
              <input
                type="text"
                value={draft.currencySymbol}
                onChange={(e) =>
                  setDraft({ ...draft, currencySymbol: e.target.value })
                }
                className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
                VAT Display Mode
              </label>
              <select
                value={draft.vatMode}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    vatMode: e.target.value as StoreSettings['vatMode'],
                  })
                }
                className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm"
              >
                <option value="VAT Inclusive">VAT Inclusive</option>
                <option value="Non-VAT Registered">Non-VAT Registered</option>
                <option value="Plus 15% VAT">Plus 15% VAT</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              VAT & Bespoke Deposit Note
            </label>
            <textarea
              rows={3}
              value={draft.vatNote}
              onChange={(e) => setDraft({ ...draft, vatNote: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>
        </section>

        {/* Shipping & Collection Rules */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Delivery & Showroom Collection Tiers
          </h2>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Free Showroom Collection Label
            </label>
            <input
              type="text"
              value={draft.freePickupLabel}
              onChange={(e) =>
                setDraft({ ...draft, freePickupLabel: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Overberg Tier ({draft.currencySymbol})
              </label>
              <input
                type="number"
                min={0}
                value={draft.overbergDeliveryZar}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    overbergDeliveryZar: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Cape Town Tier ({draft.currencySymbol})
              </label>
              <input
                type="number"
                min={0}
                value={draft.capeTownDeliveryZar}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    capeTownDeliveryZar: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                National Courier ({draft.currencySymbol})
              </label>
              <input
                type="number"
                min={0}
                value={draft.nationalDeliveryZar}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    nationalDeliveryZar: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono tabular-nums"
              />
            </div>
          </div>
        </section>

        {/* Payment Gateway & EFT Instructions */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Payment Gateways & EFT Instructions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                PayFast Merchant Label
              </label>
              <input
                type="text"
                value={draft.payfastMerchantLabel}
                onChange={(e) =>
                  setDraft({ ...draft, payfastMerchantLabel: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Yoco Merchant Label
              </label>
              <input
                type="text"
                value={draft.yocoMerchantLabel}
                onChange={(e) =>
                  setDraft({ ...draft, yocoMerchantLabel: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              EFT Bank Reference Instructions
            </label>
            <textarea
              rows={2}
              value={draft.eftBankInstructions}
              onChange={(e) =>
                setDraft({ ...draft, eftBankInstructions: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Cash / Showroom Deposit Instructions
            </label>
            <input
              type="text"
              value={draft.cashDepositInstructions}
              onChange={(e) =>
                setDraft({ ...draft, cashDepositInstructions: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>
        </section>



        {/* Email & WhatsApp Notification Channels */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Email & WhatsApp Alert Channels
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center gap-2.5 text-xs text-[#1d211e] cursor-pointer p-2.5 bg-[#f4efe5]/40 border border-[#d8d0c2]">
              <input
                type="checkbox"
                checked={draft.emailAlertsEnabled}
                onChange={(e) =>
                  setDraft({ ...draft, emailAlertsEnabled: e.target.checked })
                }
                className="accent-[#173d31]"
              />
              <span>Enable Email Alerts</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-[#1d211e] cursor-pointer p-2.5 bg-[#f4efe5]/40 border border-[#d8d0c2]">
              <input
                type="checkbox"
                checked={draft.whatsappAlertsEnabled}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    whatsappAlertsEnabled: e.target.checked,
                  })
                }
                className="accent-[#173d31]"
              />
              <span>Enable WhatsApp Alerts</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Primary Studio WhatsApp (Chris)
              </label>
              <input
                type="tel"
                value={draft.primaryWhatsappNumber}
                onChange={(e) =>
                  setDraft({ ...draft, primaryWhatsappNumber: e.target.value })
                }
                placeholder="+27 71 448 2218"
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
                Secondary WhatsApp (Brad / BBG)
              </label>
              <input
                type="tel"
                value={draft.secondaryWhatsappNumber}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    secondaryWhatsappNumber: e.target.value,
                  })
                }
                placeholder="+27 73 885 7402"
                className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Email / Unified Notification Webhook URL (Optional)
            </label>
            <input
              type="url"
              value={draft.webhookEndpoint}
              onChange={(e) =>
                setDraft({ ...draft, webhookEndpoint: e.target.value })
              }
              placeholder="https://formspree.io/f/your-id (optional)"
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              WhatsApp Automation Webhook URL (Make / Zapier / Meta API)
            </label>
            <input
              type="url"
              value={draft.whatsappWebhookEndpoint}
              onChange={(e) =>
                setDraft({ ...draft, whatsappWebhookEndpoint: e.target.value })
              }
              placeholder="https://hook.eu2.make.com/your-whatsapp-hook (optional)"
              className="w-full px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
            />
            <p className="text-[11px] text-[#656a63] mt-1">
              Posts structured JSON with routed E.164 WhatsApp numbers and
              formatted message text on every order, enquiry, or brief.
            </p>
          </div>
        </section>

        {/* Studio Admin Access PIN */}
        <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-4">
          <h2 className="font-serif text-xl text-[#1d211e] pb-3 border-b border-[#d8d0c2]">
            Studio Dashboard Access Control
          </h2>

          <label className="flex items-center gap-2.5 text-xs text-[#1d211e] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.adminPinEnabled}
              onChange={(e) =>
                setDraft({ ...draft, adminPinEnabled: e.target.checked })
              }
              className="accent-[#173d31]"
            />
            <span>Require Studio Passcode PIN when opening Studio Dashboard</span>
          </label>

          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Studio Passcode PIN
            </label>
            <input
              type="text"
              value={draft.adminPinCode}
              onChange={(e) =>
                setDraft({ ...draft, adminPinCode: e.target.value })
              }
              className="w-40 px-3.5 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-sm font-mono"
            />
            <p className="text-[11px] text-[#656a63] mt-1">
              Leave PIN lock off for direct one-click studio mode testing, or
              toggle on and customize the PIN for live deployment.
            </p>
          </div>
        </section>

        {/* Site & Editorial Photography (Non-Product Photos) */}
        <section className="lg:col-span-2 bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#d8d0c2]">
            <div>
              <h2 className="font-serif text-xl text-[#1d211e]">
                Site &amp; Editorial Photography (Non-Product Stock Slots)
              </h2>
              <p className="text-xs text-[#656a63] mt-0.5">
                Replace hero, workshop, and living-space editorial stock photos
                with real photos from Google Drive (`/Client Folders/Eaton’s`).
              </p>
            </div>
            {onOpenDriveArchive && (
              <button
                type="button"
                onClick={onOpenDriveArchive}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-white text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#b47b32]" />
                <span>Pick From Google Drive</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EDITORIAL_SLOTS.map((slot) => {
              const currentSrc =
                draft.editorialImages?.[slot.key] ||
                DEFAULT_EDITORIAL_MAP[slot.key];
              const isOverridden = Boolean(draft.editorialImages?.[slot.key]);
              return (
                <div
                  key={slot.key}
                  className="border border-[#d8d0c2] bg-[#f4efe5]/40 p-3 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#ebe4d7] overflow-hidden mb-2.5">
                      <img
                        src={currentSrc}
                        alt={slot.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-xs font-medium text-[#1d211e]">
                      {slot.label}
                    </p>
                    <p className="text-[11px] text-[#656a63] mt-0.5">
                      {isOverridden
                        ? 'Custom Google Drive photo active'
                        : 'Default studio photo'}
                    </p>
                  </div>

                  {isOverridden && (
                    <button
                      type="button"
                      onClick={() => {
                        const nextImages = { ...(draft.editorialImages ?? {}) };
                        delete nextImages[slot.key];
                        const nextSettings = {
                          ...draft,
                          editorialImages: nextImages,
                        };
                        setDraft(nextSettings);
                        onSaveSettings(nextSettings);
                      }}
                      className="inline-flex items-center gap-1.5 text-[11px] text-[#b47b32] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Revert to Default</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </form>
  );
};
