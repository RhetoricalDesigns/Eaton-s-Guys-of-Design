import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Hammer,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { CommissionConfig, RouteView, StoreSettings } from '../types';
import {
  formatZar,
  PROCESS_STAGES,
  STUDIO_CONTACT,
  STUDIO_IMAGES,
} from '../data/atelierData';

interface CommissionsViewProps {
  settings: StoreSettings;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onSendCommissionSpec: (spec: CommissionConfig) => void;
}

const PIECE_TYPES = [
  { label: 'Dining Table', baseZar: 13500, leadWeeks: '5–7 weeks' },
  { label: 'Kitchen Island', baseZar: 18500, leadWeeks: '6–8 weeks' },
  { label: 'Console / Server', baseZar: 8200, leadWeeks: '4–5 weeks' },
  { label: 'Boardroom Table', baseZar: 21000, leadWeeks: '6–8 weeks' },
  { label: 'Custom Feature Lighting', baseZar: 7800, leadWeeks: '4–6 weeks' },
] as const;

const TIMBER_MATERIALS = [
  { label: 'Reclaimed Historic Church Timber', multiplier: 1.24 },
  { label: 'French / American Oak', multiplier: 1.32 },
  { label: 'American Ash', multiplier: 1.18 },
  { label: 'Oregon Pine', multiplier: 1.0 },
  { label: 'Sandblasted Driftwood & Forged Iron', multiplier: 1.38 },
] as const;

const HARDWARE_FINISHES = [
  { label: 'Raw Matte Wax', adderZar: 0 },
  { label: 'Hand-Rubbed Oil', adderZar: 850 },
  { label: 'Forged Blackened Steel', adderZar: 2200 },
  { label: 'Brushed Burnished Brass', adderZar: 3100 },
] as const;

const TIMBER_LIBRARY = [
  {
    name: 'Reclaimed Vintage Timber & Steelwork',
    character: 'Tables Built to Order · Matte Architectural Steel',
    notes:
      'Salvaged vintage wide-plank timber paired with hand-welded rectangular blackened steel legs built to your dining proportions.',
    image: STUDIO_IMAGES.reclaimedSteelTable,
  },
  {
    name: 'Live-Edge Slabs & Coastal Upholstery',
    character: 'Natural Live-Edge Contours · Heavy Belgian Linen',
    notes:
      'Thick monolithic reclaimed slabs seasoned in our Hermanus & Sandbaai yard alongside custom wood-and-fabric lounge daybeds.',
    image: STUDIO_IMAGES.linenDaybedCoffeeTable,
  },
  {
    name: 'Architectural Vitrines & Custom Carpentry',
    character: 'Sliding Barn-Door Hardware · Solid Timber Interiors',
    notes:
      'Hand-built glass-front steel vitrines, X-brace shelving, and bespoke cabinetry uniting carpentry and metalwork under one roof.',
    image: STUDIO_IMAGES.steelTimberVitrine,
  },
];

export const CommissionsView: React.FC<CommissionsViewProps> = ({
  settings,
  onNavigate,
  onSendCommissionSpec,
}) => {
  const [pieceType, setPieceType] = useState<string>(PIECE_TYPES[0].label);
  const [timberMaterial, setTimberMaterial] = useState<string>(
    TIMBER_MATERIALS[0].label
  );
  const [hardwareFinish, setHardwareFinish] = useState<string>(
    HARDWARE_FINISHES[2].label
  );
  const [lengthMm, setLengthMm] = useState<number>(2400);

  const estimatorResult: CommissionConfig = useMemo(() => {
    const pieceObj =
      PIECE_TYPES.find((p) => p.label === pieceType) ?? PIECE_TYPES[0];
    const timberObj =
      TIMBER_MATERIALS.find((t) => t.label === timberMaterial) ??
      TIMBER_MATERIALS[0];
    const finishObj =
      HARDWARE_FINISHES.find((h) => h.label === hardwareFinish) ??
      HARDWARE_FINISHES[0];

    const lengthFactor = 0.72 + ((lengthMm - 1200) / 2400) * 0.68;
    const midpoint =
      Math.round(
        (pieceObj.baseZar * timberObj.multiplier * lengthFactor +
          finishObj.adderZar) /
          500
      ) * 500;
    const estimateMinZar = Math.max(4500, midpoint - 1500);
    const estimateMaxZar = midpoint + 2000;

    return {
      pieceType,
      timberMaterial,
      hardwareFinish,
      lengthMm,
      estimateMinZar,
      estimateMaxZar,
      leadTime: pieceObj.leadWeeks,
    };
  }, [pieceType, timberMaterial, hardwareFinish, lengthMm]);

  const whatsappSpecText = encodeURIComponent(
    `Hello Chris & Brad, I configured a bespoke commission on your Hermanus studio page:\n• Piece: ${estimatorResult.pieceType}\n• Material: ${estimatorResult.timberMaterial}\n• Finish/Hardware: ${estimatorResult.hardwareFinish}\n• Approx. Length: ${estimatorResult.lengthMm}mm\n• Indicative Range: ${formatZar(estimatorResult.estimateMinZar, settings.currencySymbol)} – ${formatZar(estimatorResult.estimateMaxZar, settings.currencySymbol)}`
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-20">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
            Custom Carpentry & Forged Metalwork · Hermanus & Sandbaai
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-2 leading-[1.06] max-w-3xl [text-wrap:balance]">
            Bespoke Commissions, Rustic Timber Selection & Spatial Design
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#6e6a63] max-w-2xl leading-relaxed">
            Configure a custom solid-timber dining table, rustic reclaimed beam
            console, American Ash kitchen island, or architectural lighting piece
            crafted exclusively for your Hermanus, Cape Town, or South African
            home.
          </p>
        </div>
      </section>

      {/* Interactive Estimator */}
      <section className="py-16 lg:py-20 border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Custom Build Configurator</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
                  Configure Your Commission Specification
                </h2>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="commissions-piece-type"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  01. Piece Type
                </label>
                <select
                  id="commissions-piece-type"
                  value={pieceType}
                  onChange={(e) => setPieceType(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#f6f4f0] border border-[#e6e2da] text-xs font-medium text-[#1c1b19] focus:outline-none focus:border-[#1c1b19]"
                >
                  {PIECE_TYPES.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label} (Lead time: {item.leadWeeks})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="commissions-timber-material"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  02. Timber / Base Material
                </label>
                <select
                  id="commissions-timber-material"
                  value={timberMaterial}
                  onChange={(e) => setTimberMaterial(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#f6f4f0] border border-[#e6e2da] text-xs font-medium text-[#1c1b19] focus:outline-none focus:border-[#1c1b19]"
                >
                  {TIMBER_MATERIALS.map((mat) => (
                    <option key={mat.label} value={mat.label}>
                      {mat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="commissions-hardware-finish"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  03. Hardware & Surface Finish
                </label>
                <select
                  id="commissions-hardware-finish"
                  value={hardwareFinish}
                  onChange={(e) => setHardwareFinish(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#f6f4f0] border border-[#e6e2da] text-xs font-medium text-[#1c1b19] focus:outline-none focus:border-[#1c1b19]"
                >
                  {HARDWARE_FINISHES.map((fin) => (
                    <option key={fin.label} value={fin.label}>
                      {fin.label} {fin.adderZar > 0 ? `(+R${fin.adderZar})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="commissions-length-slider"
                    className="text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                  >
                    04. Approximate Length / Span
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1c1b19] tabular-nums">
                    {lengthMm}mm
                  </span>
                </div>
                <input
                  id="commissions-length-slider"
                  type="range"
                  min={1200}
                  max={3600}
                  step={100}
                  value={lengthMm}
                  onChange={(e) => setLengthMm(Number(e.target.value))}
                  className="w-full atelier-slider"
                />
                <div className="flex justify-between font-mono text-[11px] text-[#6e6a63] tabular-nums">
                  <span>1200mm (Compact)</span>
                  <span>2400mm (8-Seater)</span>
                  <span>3600mm (Banquet)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#f6f4f0] border border-[#e6e2da] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#e6e2da]">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                    Commission Estimate
                  </p>
                  <span className="font-mono text-xs text-[#6e6a63]">
                    Victoria Square · Hermanus
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6e6a63]">
                    Indicative Investment Range
                  </p>
                  <p className="font-mono text-3xl sm:text-4xl text-[#1c1b19] font-medium tabular-nums mt-2">
                    {formatZar(
                      estimatorResult.estimateMinZar,
                      settings.currencySymbol
                    )}{' '}
                    –{' '}
                    {formatZar(
                      estimatorResult.estimateMaxZar,
                      settings.currencySymbol
                    )}
                  </p>
                  <p className="text-xs text-[#6e6a63] mt-2">
                    Workshop lead time:{' '}
                    <span className="text-[#1c1b19] font-medium">
                      {estimatorResult.leadTime}
                    </span>{' '}
                    · 50% deposit upon slab & drawing sign-off.
                  </p>
                </div>

                <dl className="mt-6 border-t border-[#e6e2da] divide-y divide-[#e6e2da] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6e6a63]">Piece</dt>
                    <dd className="font-medium text-[#1c1b19] text-right">
                      {estimatorResult.pieceType}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6e6a63]">Material</dt>
                    <dd className="font-medium text-[#1c1b19] text-right">
                      {estimatorResult.timberMaterial}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6e6a63]">Finish</dt>
                    <dd className="font-medium text-[#1c1b19] text-right">
                      {estimatorResult.hardwareFinish}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6e6a63]">Length Spec</dt>
                    <dd className="font-mono text-[#1c1b19] tabular-nums">
                      {estimatorResult.lengthMm}mm
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => onSendCommissionSpec(estimatorResult)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Send Specification to Chris & Brad</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`${STUDIO_CONTACT.whatsappUrl}?text=${whatsappSpecText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#9c6b43] bg-white hover:bg-[#f6f4f0] text-[#1c1b19] text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#9c6b43]" />
                  <span>Send Spec via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rustic & Reclaimed Timber Provenance Library */}
      <section className="py-16 lg:py-20 bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#e6e2da]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Hermanus & Sandbaai Timber Yard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-1">
                Rustic Slabs, Reclaimed Timbers & Patina Finishes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="text-xs font-medium text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4 cursor-pointer"
            >
              Browse Available Pieces in Showroom
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {TIMBER_LIBRARY.map((timber, idx) => {
              const overrideKey =
                idx === 0
                  ? 'tileDining'
                  : idx === 1
                    ? 'tileDriftwood'
                    : 'tileIslands';
              const resolvedSrc =
                settings.editorialImages?.[overrideKey] || timber.image;
              return (
                <article
                  key={timber.name}
                  className="bg-white border border-[#e6e2da] flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#f6f4f0]">
                    <img
                      src={resolvedSrc}
                      alt={timber.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                <div className="p-6 space-y-2.5">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9c6b43] font-medium">
                    {timber.character}
                  </p>
                  <h3 className="font-serif text-2xl text-[#1c1b19]">
                    {timber.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6e6a63]">
                    {timber.notes}
                  </p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Stage Bespoke Build Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
              <Hammer className="w-3.5 h-3.5" />
              <span>Atelier Workflow</span>
            </div>
            <h2 className="font-serif text-3xl text-[#1c1b19]">
              How a Hermanus Custom Build Comes Together
            </h2>
            <p className="text-sm text-[#6e6a63] leading-relaxed">
              Every commission includes personal slab selection, BBG 3D
              proportion checks, and insured South Africa-wide delivery.
            </p>
            <div className="pt-2 space-y-2 text-xs text-[#1c1b19]">
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#9c6b43]" />
                <span>50% deposit upon timber & drawing approval</span>
              </p>
              <p className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#9c6b43]" />
                <span>Site measures across Hermanus, Overberg & Cape Town</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#f6f4f0] border border-[#e6e2da] p-6 space-y-2"
              >
                <span className="font-mono text-xs text-[#9c6b43]">
                  Stage {stage.step}
                </span>
                <h3 className="font-serif text-2xl text-[#1c1b19]">
                  {stage.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6e6a63]">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
