import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CommissionConfig,
  FormEventKey,
  NotificationLogEntry,
  StoreSettings,
} from '../types';
import { formatZar, STUDIO_CONTACT } from '../data/atelierData';

interface ContactViewProps {
  settings: StoreSettings;
  prefilledCommission: CommissionConfig | null;
  onClearPrefilledCommission: () => void;
  onSubmitFormBrief: (payload: {
    eventKey: FormEventKey;
    formTypeLabel: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    summary: string;
    details: Record<string, string>;
  }) => NotificationLogEntry;
}

const BRIEF_TYPES = [
  'Bespoke Furniture Commission',
  'Furniture Upcycling / Restoration',
  'Interior Design & Upholstery',
  'BBG Architectural 3D Concept',
  'Showroom Piece Enquiry',
] as const;

export const ContactView: React.FC<ContactViewProps> = ({
  settings,
  prefilledCommission,
  onClearPrefilledCommission,
  onSubmitFormBrief,
}) => {
  const [briefType, setBriefType] = useState<string>(BRIEF_TYPES[0]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [timeline, setTimeline] = useState('Within 4–8 weeks');
  const [notes, setNotes] = useState('');
  const [dispatchedEntry, setDispatchedEntry] =
    useState<NotificationLogEntry | null>(null);

  useEffect(() => {
    if (!prefilledCommission) return;
    setBriefType('Bespoke Furniture Commission');
    setDimensions(`${prefilledCommission.lengthMm}mm length`);
    setTimeline(prefilledCommission.leadTime);
    setNotes(
      `Configured from Studio Estimator:\n• Piece: ${prefilledCommission.pieceType}\n• Material: ${prefilledCommission.timberMaterial}\n• Finish / Hardware: ${prefilledCommission.hardwareFinish}\n• Approximate Length: ${prefilledCommission.lengthMm}mm\n• Indicative Range: ${formatZar(prefilledCommission.estimateMinZar, settings.currencySymbol)} – ${formatZar(prefilledCommission.estimateMaxZar, settings.currencySymbol)}`
    );
  }, [prefilledCommission, settings.currencySymbol]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let eventKey: FormEventKey = 'contact_consultation';
    if (prefilledCommission) {
      eventKey = 'commission_estimator';
    } else if (
      briefType === 'Furniture Upcycling / Restoration' ||
      briefType === 'BBG Architectural 3D Concept'
    ) {
      eventKey = 'upcycling_bbg';
    } else if (briefType === 'Showroom Piece Enquiry') {
      eventKey = 'product_enquiry';
    }

    const entry = onSubmitFormBrief({
      eventKey,
      formTypeLabel: briefType,
      customerName: clientName.trim(),
      customerEmail: clientEmail.trim(),
      customerPhone: clientPhone.trim(),
      summary: `${briefType} (${timeline}${dimensions ? `, ${dimensions}` : ''}) — ${notes.trim().slice(0, 140)}`,
      details: {
        Discipline: briefType,
        Timeline: timeline,
        Dimensions: dimensions.trim() || 'To be confirmed',
        Notes: notes.trim(),
      },
    });

    setDispatchedEntry(entry);
  };

  const whatsappDirectText = encodeURIComponent(
    `Hello Chris & Brad, I am submitting a ${briefType} enquiry.\nName: ${clientName || 'Studio Visitor'}\nDimensions: ${dimensions || 'To be discussed'}\nTimeline: ${timeline}\nNotes: ${notes}`
  );

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
        <div className="pb-8 border-b border-[#e6e2da]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
            Visit, Commission or Collaborate
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-2">
            Studio Contact & Consultation Booking
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6e6a63] max-w-2xl">
            Whether commissioning a reclaimed banquet table, restoring a family
            heirloom, or briefing Brad Greeff on a residential architecture
            project, connect directly with our Hermanus showroom.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Multi-Purpose Project Brief Form */}
          <div className="lg:col-span-7 bg-[#f6f4f0] border border-[#e6e2da] p-6 sm:p-10">
            {dispatchedEntry ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#1c1b19] mx-auto" />
                <h2 className="font-serif text-3xl text-[#1c1b19]">
                  Consultation Brief Routed & Logged
                </h2>
                <p className="text-sm text-[#6e6a63] max-w-md mx-auto">
                  Thank you, {dispatchedEntry.customerName}. Your brief has been
                  routed via{' '}
                  {dispatchedEntry.routedToEmails.length > 0 && (
                    <>
                      email to{' '}
                      <span className="font-mono text-xs text-[#1c1b19]">
                        {dispatchedEntry.routedToEmails.join(', ')}
                      </span>
                    </>
                  )}
                  {dispatchedEntry.routedToEmails.length > 0 &&
                    (dispatchedEntry.routedToWhatsApp?.length ?? 0) > 0 &&
                    ' and '}
                  {(dispatchedEntry.routedToWhatsApp?.length ?? 0) > 0 && (
                    <>
                      WhatsApp alert to{' '}
                      <span className="font-mono text-xs text-[#1c1b19]">
                        {dispatchedEntry.routedToWhatsApp
                          ?.map((t) => `${t.name} (${t.phone})`)
                          .join(', ')}
                      </span>
                    </>
                  )}{' '}
                  in our Studio Notification Hub.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={`${STUDIO_CONTACT.whatsappUrl}?text=${whatsappDirectText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c1b19] text-white text-xs font-medium"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also Send Copy via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setDispatchedEntry(null);
                      onClearPrefilledCommission();
                    }}
                    className="px-6 py-3 border border-[#e6e2da] bg-white text-xs font-medium text-[#1c1b19] cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1c1b19]">
                    Project Brief & Consultation Request
                  </h2>
                  {prefilledCommission && (
                    <div className="mt-3 p-3.5 bg-white border border-[#9c6b43] flex items-center justify-between gap-3 text-xs">
                      <span className="text-[#1c1b19]">
                        Pre-populated with your{' '}
                        <strong>{prefilledCommission.pieceType}</strong>{' '}
                        estimator specification ({prefilledCommission.lengthMm}mm).
                      </span>
                      <button
                        type="button"
                        onClick={onClearPrefilledCommission}
                        className="text-[#6e6a63] hover:text-[#1c1b19] underline cursor-pointer shrink-0"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] mb-2">
                    Enquiry Discipline
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BRIEF_TYPES.map((type) => {
                      const active = briefType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setBriefType(type)}
                          className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                              : 'bg-white text-[#1c1b19] border-[#e6e2da] hover:border-[#1c1b19]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Full name"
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
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="name@domain.co.za"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+27 71 448 2218"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                    >
                      <option>Immediate Showroom Collection</option>
                      <option>Within 4–8 weeks</option>
                      <option>2–3 Months (Renovation / New Build)</option>
                      <option>Architectural Concept Planning</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                    Room or Piece Dimensions (Optional)
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="e.g. Dining room 4800mm × 3900mm, seeking 2400mm table"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6e6a63] mb-1.5">
                    Project Notes, Timbers & Architectural Context
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred timbers, finishes, heirloom restoration details, or site location in Hermanus / Cape Town..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#e6e2da] focus:border-[#1c1b19] focus:outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Studio Brief</span>
                  </button>
                  <a
                    href={`${STUDIO_CONTACT.whatsappUrl}?text=${whatsappDirectText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#9c6b43] bg-white text-[#1c1b19] hover:bg-[#f6f4f0] text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9c6b43]" />
                    <span>WhatsApp Studio</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Direct Studio Details & Architectural Location Card */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#e6e2da] p-6 sm:p-8 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Direct Studio Coordinates
              </p>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9c6b43] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1c1b19]">
                      Address & Spaces
                    </p>
                    <p className="text-[#6e6a63] mt-0.5">
                      {STUDIO_CONTACT.streetAddress}
                    </p>
                    <p className="text-[#6e6a63]">{STUDIO_CONTACT.cityPostal}</p>
                    <p className="text-xs text-[#9c6b43] mt-1">
                      {STUDIO_CONTACT.spacesNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9c6b43] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1c1b19]">
                      Phone & WhatsApp
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono">
                      <a
                        href={STUDIO_CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4"
                      >
                        {STUDIO_CONTACT.primaryPhoneDisplay}
                      </a>
                      <span className="text-[#6e6a63]">/</span>
                      <a
                        href={STUDIO_CONTACT.whatsappSecondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4"
                      >
                        {STUDIO_CONTACT.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9c6b43] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="font-medium text-[#1c1b19]">Direct Email</p>
                    <p className="text-xs text-[#6e6a63]">
                      Showroom, Commissions & Architectural Enquiries:{' '}
                      <a
                        href={`mailto:${STUDIO_CONTACT.chrisEmail}`}
                        className="font-mono text-[#1c1b19] underline underline-offset-4 block mt-0.5"
                      >
                        {STUDIO_CONTACT.chrisEmail}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#e6e2da]">
                  <Clock className="w-4 h-4 text-[#9c6b43] shrink-0 mt-1" />
                  <div className="w-full">
                    <p className="font-medium text-[#1c1b19] mb-2">
                      Showroom Trading Hours
                    </p>
                    <dl className="space-y-1.5 text-xs">
                      {STUDIO_CONTACT.hours.map((row) => (
                        <div
                          key={row.day}
                          className="flex justify-between text-[#6e6a63]"
                        >
                          <dt>{row.day}</dt>
                          <dd className="font-mono text-[#1c1b19] tabular-nums">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Architectural Victoria Square · Hermanus Map Card */}
            <div className="bg-[#1c1b19] text-white p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-white/70">
                <span>Victoria Square · Hermanus</span>
                <span className="font-mono">34°25′S · 19°14′E</span>
              </div>

              <svg
                viewBox="0 0 360 150"
                className="w-full h-36 border border-white/20 bg-[#141312]"
                fill="none"
                aria-hidden="true"
              >
                <line x1="0" y1="36" x2="360" y2="36" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
                <text x="16" y="28" fill="#ffffff" fillOpacity="0.6" fontSize="9" fontFamily="monospace">
                  MAIN ROAD · HERMANUS CENTRAL
                </text>
                <line x1="120" y1="36" x2="120" y2="150" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />
                <line x1="60" y1="102" x2="320" y2="102" stroke="#c79569" strokeWidth="2" />
                <text x="195" y="94" fill="#ffffff" fillOpacity="0.85" fontSize="9" fontFamily="monospace">
                  LONG STREET
                </text>
                <circle cx="242" cy="102" r="6" fill="#c79569" />
                <circle cx="242" cy="102" r="12" stroke="#c79569" strokeOpacity="0.45" strokeWidth="1" />
                <text x="242" y="128" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="serif">
                  22 Long St · Victoria Square
                </text>
              </svg>

              <p className="text-xs leading-relaxed text-white/75">
                Visit our primary gallery at 22 Long St, Victoria Square,
                Hermanus, 7200 — with workshop and showroom presence in
                Sandbaai.
              </p>

              <a
                href="https://maps.google.com/?q=22+Long+St+Victoria+Square+Hermanus+7200"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full py-2.5 border border-[#c79569] text-xs font-medium text-white hover:bg-white/10 transition-colors"
              >
                Open Directions in Google Maps
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
