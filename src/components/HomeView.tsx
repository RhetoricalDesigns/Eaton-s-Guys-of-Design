import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  CommissionConfig,
  Product,
  ProductCategory,
  RouteView,
  StoreSettings,
} from '../types';
import {
  FACEBOOK_TIMELINE_HIGHLIGHTS,
  formatZar,
  STUDIO_CONTACT,
  STUDIO_DISCIPLINES,
  STUDIO_IMAGES,
  STUDIO_TESTIMONIALS,
} from '../data/atelierData';
import { AtelierVisual } from './AtelierVisual';

interface HomeViewProps {
  catalogue: Product[];
  settings: StoreSettings;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onFilterCatalogue: (category: ProductCategory) => void;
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

const ROOM_COLLECTION_TILES: {
  key: 'tileDining' | 'tileIslands' | 'tileDriftwood' | 'tileLighting';
  title: string;
  subtitle: string;
  category: ProductCategory;
  imageSrc: string;
}[] = [
  {
    key: 'tileDining',
    title: 'Reclaimed Timber Tables',
    subtitle: 'Tables built to order from reclaimed vintage wood',
    category: 'Bespoke Furniture',
    imageSrc: STUDIO_IMAGES.reclaimedSteelTable,
  },
  {
    key: 'tileIslands',
    title: 'Steelwork & Vitrine Cabinetry',
    subtitle: 'Sliding-door steel vitrines & welded consoles',
    category: 'Forged Metalwork',
    imageSrc: STUDIO_IMAGES.steelTimberVitrine,
  },
  {
    key: 'tileDriftwood',
    title: 'Upholstery & Live-Edge Suites',
    subtitle: 'Wood, steel & extensive showroom fabrics',
    category: 'Upholstery',
    imageSrc: STUDIO_IMAGES.linenDaybedCoffeeTable,
  },
  {
    key: 'tileLighting',
    title: 'Handmade Beaded Art Lighting',
    subtitle: 'Hand-strung wood beads with a warm earthy glow',
    category: 'Chandeliers & Lighting',
    imageSrc: STUDIO_IMAGES.beadedChandelierDark,
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  catalogue,
  settings,
  onNavigate,
  onInspectProduct,
  onAddToCart,
  onFilterCatalogue,
  onSendCommissionSpec,
}) => {
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0);

  // Hero Slider state & controls
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const heroSlides = useMemo(
    () => [
      {
        id: 'luxury-dining-room',
        image:
          settings.editorialImages?.heroAtelier ||
          STUDIO_IMAGES.luxuryDiningRoom,
        alt: "Eaton's bespoke solid timber banquet dining table with blackened steel frame, beam chandelier, and upholstered chairs",
        kicker:
          '22 Long St, Victoria Square · Hermanus · For the Love of Beautiful Things',
        titlePrefix: 'Bespoke & Rustic ',
        titleItalic: 'Exclusive Furniture',
        description:
          'Handmade timeless pieces from reclaimed vintage wood, custom steelwork, carpentry, handmade beaded art lighting, upholstery, curtaining, and antique restoration.',
        objectPosition: 'object-[center_42%]',
        primaryButton: {
          label: 'Shop the Showroom',
          action: () => onNavigate('shop'),
        },
        secondaryButton: {
          label: 'Commission a Piece',
          action: () => onNavigate('commissions'),
        },
      },
      {
        id: 'nesting-coffee-tables',
        image: STUDIO_IMAGES.nestingCoffeeTables,
        alt: 'Artisanal circular reclaimed timber nesting coffee tables with welded steel hoops in modern living room',
        kicker: 'Living & Lounging · Reclaimed Timber & Forged Steel',
        titlePrefix: 'Circular Timber & ',
        titleItalic: 'Steel Nesting Tables',
        description:
          'Handcrafted round coffee tables with thick solid timber tops banded in forged blackened steel. Modular proportions suited to contemporary coastal interiors.',
        objectPosition: 'object-[center_55%]',
        primaryButton: {
          label: 'Explore Coffee Tables',
          action: () => onFilterCatalogue('Coffee & Side Tables'),
        },
        secondaryButton: {
          label: 'Custom Dimensions',
          action: () => onNavigate('commissions'),
        },
      },
      {
        id: 'pergola-outdoor-dining',
        image: STUDIO_IMAGES.pergolaOutdoorDining,
        alt: 'Sculptural rough-hewn live edge slab patio dining table on industrial steel frame under sunny pergola',
        kicker: 'Outdoor & Patio Living · Built to Weather the Coast',
        titlePrefix: 'Rough-Hewn ',
        titleItalic: 'Live-Edge Dining',
        description:
          'Massive solid wood slabs with rich natural bark contouring resting on heavy-duty steel bases. Built to host unforgettable gatherings in the open air.',
        objectPosition: 'object-[center_48%]',
        primaryButton: {
          label: 'Explore Dining Tables',
          action: () => onFilterCatalogue('Dining Tables'),
        },
        secondaryButton: {
          label: 'Commission Outdoor',
          action: () => onNavigate('commissions'),
        },
      },
      {
        id: 'industrial-media-console',
        image: STUDIO_IMAGES.industrialMediaConsole,
        alt: 'Low timber slatted media console with open center shelf on heavy bolted industrial steel frame',
        kicker: 'Architectural Storage & Media · Sandbaai Workshop',
        titlePrefix: 'Slatted Hardwood & ',
        titleItalic: 'Steel Consoles',
        description:
          'Sleek horizontal slat doors concealing entertainment components, set atop a riveted steel chassis with gusset plate detailing.',
        objectPosition: 'object-[center_52%]',
        primaryButton: {
          label: 'Explore Consoles',
          action: () => onFilterCatalogue('Cabinets & Storage'),
        },
        secondaryButton: {
          label: 'Inquire Custom Fit',
          action: () => onNavigate('contact'),
        },
      },
      {
        id: 'courtyard-garden-mirrors',
        image: STUDIO_IMAGES.courtyardGardenMirrors,
        alt: 'Twin multi-pane industrial steel framed garden mirrors reflecting courtyard deck and succulent plants',
        kicker: 'Architectural Steelwork · Bespoke Glazing & Mirrors',
        titlePrefix: 'Patinated Steel ',
        titleItalic: 'Courtyard Mirrors',
        description:
          'Custom multi-pane industrial steel mirrors designed for outdoor courtyards and indoor spaces, creating depth, reflecting greenery, and introducing industrial character.',
        objectPosition: 'object-[center_46%]',
        primaryButton: {
          label: 'Explore Showroom',
          action: () => onNavigate('shop'),
        },
        secondaryButton: {
          label: 'Custom Mirror Spec',
          action: () => onNavigate('commissions'),
        },
      },
      {
        id: 'sculptural-slab-table',
        image: STUDIO_IMAGES.sculpturalSlabTable,
        alt: "One-of-a-kind natural tree trunk cross-cut coffee table slab in modern lounge setting",
        kicker: "Rare Timber Finds · Nature's Raw Sculptures",
        titlePrefix: 'Natural Trunk ',
        titleItalic: 'Slab Coffee Tables',
        description:
          "Naturally cured organic timber cross-sections with rich grain and raw live edges, finished with non-toxic oils on tailored metal legs.",
        objectPosition: 'object-[center_50%]',
        primaryButton: {
          label: 'Explore Living Pieces',
          action: () => onFilterCatalogue('Coffee & Side Tables'),
        },
        secondaryButton: {
          label: 'Visit Showroom',
          action: () => onNavigate('contact'),
        },
      },
    ],
    [settings.editorialImages?.heroAtelier, onNavigate, onFilterCatalogue]
  );

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }, [heroSlides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, heroSlides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    if (diff > 50) {
      prevSlide();
    } else if (diff < -50) {
      nextSlide();
    }
    touchStartXRef.current = null;
  };

  // Bespoke Commission & Timber Estimator state
  const [pieceType, setPieceType] = useState<string>(PIECE_TYPES[0].label);
  const [timberMaterial, setTimberMaterial] = useState<string>(
    TIMBER_MATERIALS[0].label
  );
  const [hardwareFinish, setHardwareFinish] = useState<string>(
    HARDWARE_FINISHES[2].label
  );
  const [lengthMm, setLengthMm] = useState<number>(2400);

  const activeDiscipline = STUDIO_DISCIPLINES[activeDisciplineIndex];
  const publishedProducts = useMemo(
    () => catalogue.filter((item) => item.publishStatus === 'Published'),
    [catalogue]
  );
  const featuredProducts = useMemo(() => {
    const featured = publishedProducts.filter((item) => item.featuredOnHome);
    return featured.length > 0 ? featured : publishedProducts.slice(0, 4);
  }, [publishedProducts]);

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
    `Hello Chris & Brad, I configured a bespoke commission on your website:\n• Piece: ${estimatorResult.pieceType}\n• Material: ${estimatorResult.timberMaterial}\n• Finish/Hardware: ${estimatorResult.hardwareFinish}\n• Approx. Length: ${estimatorResult.lengthMm}mm\n• Indicative Range: ${formatZar(estimatorResult.estimateMinZar)} – ${formatZar(estimatorResult.estimateMaxZar)}`
  );

  return (
    <div className="bg-white">
      {/* 1. FULL-BLEED HIGH-RESOLUTION HERO SLIDER */}
      <section
        className="relative w-full min-h-[580px] sm:min-h-[620px] lg:min-h-[700px] flex items-end overflow-hidden bg-[#1c1b19] select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-roledescription="carousel"
        aria-label="Eaton's featured showcase"
      >
        {/* Background slide images with subtle crossfade & gentle zoom */}
        {heroSlides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  slide.objectPosition || 'object-[center_48%]'
                } block transition-transform duration-[8000ms] ease-out ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
              />
            </div>
          );
        })}

        {/* Multi-directional high-contrast gradients for flawless legibility across screen sizes */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25 pointer-events-none z-1" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20 pointer-events-none z-1" />

        {/* Previous / Next Arrow Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-lg focus:outline-none focus:ring-2 focus:ring-white/80"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-lg focus:outline-none focus:ring-2 focus:ring-white/80"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-20 pb-12 sm:pb-14 lg:py-20">
          <div className="max-w-2xl text-white">
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/85 font-medium transition-all duration-500">
              {heroSlides[currentSlide].kicker}
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-white mt-3 [text-wrap:balance]">
              {heroSlides[currentSlide].titlePrefix}
              <span className="italic font-normal">
                {heroSlides[currentSlide].titleItalic}
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/90 max-w-xl min-h-[48px]">
              {heroSlides[currentSlide].description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={heroSlides[currentSlide].primaryButton.action}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-[#f6f4f0] text-[#1c1b19] text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shadow-md hover:shadow-lg"
              >
                <span>{heroSlides[currentSlide].primaryButton.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={heroSlides[currentSlide].secondaryButton.action}
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/80 bg-black/25 hover:bg-white hover:text-[#1c1b19] text-white text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap backdrop-blur-xs"
              >
                <span>{heroSlides[currentSlide].secondaryButton.label}</span>
              </button>
            </div>
          </div>

          {/* Slider Controls Bar: Slide Counter, Indicators & Play/Pause */}
          <div className="mt-10 sm:mt-12 pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 text-white/85 text-xs">
            {/* Slide Indicator Dots / Bars */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Hero slider pagination"
            >
              {heroSlides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1}: ${slide.titlePrefix}${slide.titleItalic}`}
                    onClick={() => goToSlide(index)}
                    className={`group relative h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/80 ${
                      isActive
                        ? 'w-10 bg-white'
                        : 'w-3 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
            </div>

            {/* Counter & Play/Pause Toggle */}
            <div className="flex items-center gap-4 text-xs font-mono tracking-wider">
              <span className="text-white font-medium">
                0{currentSlide + 1}{' '}
                <span className="text-white/40 font-normal">
                  / 0{heroSlides.length}
                </span>
              </span>

              <span className="text-white/30">|</span>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused
                    ? 'Resume hero slider autoplay'
                    : 'Pause hero slider autoplay'
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/30 hover:bg-black/50 border border-white/15 text-white/80 hover:text-white transition-colors cursor-pointer text-[11px]"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span className="font-sans">Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 fill-current" />
                    <span className="font-sans">Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOUTH AFRICAN CRAFT & DELIVERY VALUE PROPOSITION BAR */}
      <section className="bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="flex items-center gap-3">
            <Compass className="w-4 h-4 text-[#9c6b43] shrink-0" />
            <div>
              <p className="font-medium text-[#1c1b19]">
                Handcrafted in Hermanus
              </p>
              <p className="text-[#6e6a63]">
                22 Long St, Victoria Square · Workshop in Sandbaai
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#9c6b43] shrink-0" />
            <div>
              <p className="font-medium text-[#1c1b19]">
                Reclaimed & Solid Hardwoods
              </p>
              <p className="text-[#6e6a63]">
                Oak, Ash, Oregon Pine & Driftwood
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-[#9c6b43] shrink-0" />
            <div>
              <p className="font-medium text-[#1c1b19]">
                BBG Architectural Design
              </p>
              <p className="text-[#6e6a63]">
                As Featured on Top Billing
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="w-4 h-4 text-[#9c6b43] shrink-0" />
            <div>
              <p className="font-medium text-[#1c1b19]">
                Showroom Pickup & SA Delivery
              </p>
              <p className="text-[#6e6a63]">
                Overberg, Cape Town & Nationwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY LIVING SPACE & COLLECTION (4-TILE VISUAL GRID) */}
      <section id="collections-grid" className="py-16 lg:py-24 border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
              Shop by Space &amp; Craft · Hermanus, South Africa
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#1c1b19] mt-2">
              Handcrafted Rustic &amp; Exclusive Collections
            </h2>
            <p className="mt-3 text-sm text-[#6e6a63]">
              No flat-packs. No shortcuts. Every singular piece is proportioned
              to order or rescued from historic Western Cape timber.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROOM_COLLECTION_TILES.map((tile) => {
              const resolvedTileSrc =
                settings.editorialImages?.[tile.key] || tile.imageSrc;
              return (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() => onFilterCatalogue(tile.category)}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#f6f4f0] text-left cursor-pointer"
                >
                  <img
                    src={resolvedTileSrc}
                    alt={tile.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-serif text-2xl leading-snug">
                    {tile.title}
                  </h3>
                  <p className="text-xs text-white/80 mt-1">{tile.subtitle}</p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white mt-3 border-b border-white/60 pb-0.5">
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED SHOWROOM PIECES (CLEAN INCANDA PRODUCT GRID) */}
      <section className="py-16 lg:py-24 border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#e6e2da]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                Showroom Drops & Studio Editions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
                Featured Showroom Pieces
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#1c1b19] hover:text-[#9c6b43] transition-colors cursor-pointer"
              >
                <span>View Full Catalogue ({publishedProducts.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product) => {
              const isSoldOut = product.stockStatus === 'Sold / Out of Stock';
              const primaryImage = product.images?.[0] || product.imageSrc;
              return (
                <article key={product.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="w-full text-left cursor-pointer block bg-[#f6f4f0] overflow-hidden"
                  >
                    <AtelierVisual
                      imageSrc={primaryImage}
                      plateKey={product.plateKey}
                      alt={product.imageAlt}
                      sku={product.sku}
                      dimensions={product.dimensions}
                      title={product.title}
                      aspectClass="aspect-[4/5]"
                    />
                  </button>

                  <div className="pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#6e6a63]">
                        {product.stockStatus} · {product.condition}
                      </p>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="mt-1.5 text-left cursor-pointer block"
                      >
                        <h3 className="font-serif text-xl text-[#1c1b19] group-hover:text-[#9c6b43] leading-snug transition-colors">
                          {product.title}
                        </h3>
                      </button>
                      <p className="mt-1 font-mono text-[11px] text-[#6e6a63] tabular-nums">
                        {product.dimensions}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e6e2da] flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-sm font-medium text-[#1c1b19] tabular-nums">
                          {formatZar(product.priceZar, settings.currencySymbol)}
                        </span>
                        {product.compareAtZar &&
                          product.compareAtZar > product.priceZar && (
                            <span className="ml-2 font-mono text-xs text-[#6e6a63] line-through tabular-nums">
                              {formatZar(
                                product.compareAtZar,
                                settings.currencySymbol
                              )}
                            </span>
                          )}
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-[#6e6a63] hover:text-[#1c1b19] underline underline-offset-4 cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => onAddToCart(product)}
                          className={`px-3.5 py-1.5 font-medium transition-colors ${
                            isSoldOut
                              ? 'bg-[#e6e2da] text-[#6e6a63] cursor-not-allowed'
                              : 'bg-[#1c1b19] hover:bg-[#9c6b43] text-white cursor-pointer'
                          }`}
                        >
                          {isSoldOut ? 'Sold Out' : 'Add to Bag'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CURATED BY EATON'S — RE-IMAGINED HERITAGE & BBG TOP BILLING */}
      <section className="bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 space-y-16">
          {/* Split 1: Re-Imagined by Eaton's */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 aspect-[4/5] sm:aspect-[5/4] bg-white overflow-hidden">
              <img
                src={
                  settings.editorialImages?.craftsmanWorkshop ||
                  STUDIO_IMAGES.linenDaybedCoffeeTable
                }
                alt="Eaton's Hermanus bespoke wood, steel, and tailored linen upholstery suite"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                For the Love of Beautiful Things · 22 Long St, Hermanus
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] leading-tight">
                Reclaimed Vintage Wood, Custom Steelwork &amp; Extensive
                Upholstery Fabrics
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6e6a63]">
                At Eaton’s we create that special piece—uniting carpentry,
                steelwork, handmade restoration of your old loved heirlooms,
                custom curtains, specialist painting, and a large range of
                showroom upholstery fabrics under one roof in Hermanus.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onFilterCatalogue('Restored & Reinvented Antiques')
                  }
                  className="px-6 py-3 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Explore Restored & Bespoke
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1c1b19] hover:text-[#9c6b43] cursor-pointer"
                >
                  <span>Read Our Provenance Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Split 2: Six Studio Disciplines Interactive Index */}
          <div className="pt-12 border-t border-[#e6e2da]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                  Full-Scope Atelier & BBG Architecture
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
                  Six Studio Disciplines Under One Roof
                </h2>
              </div>
              <p className="text-xs text-[#6e6a63] max-w-sm">
                As featured on <span className="italic">Top Billing</span> for
                Brad Greeff’s Cape Town container home architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 bg-white border border-[#e6e2da] divide-y divide-[#e6e2da]">
                {STUDIO_DISCIPLINES.map((discipline, idx) => {
                  const isSelected = idx === activeDisciplineIndex;
                  return (
                    <button
                      key={discipline.number}
                      type="button"
                      onMouseEnter={() => setActiveDisciplineIndex(idx)}
                      onFocus={() => setActiveDisciplineIndex(idx)}
                      onClick={() => setActiveDisciplineIndex(idx)}
                      className={`w-full py-4 px-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1c1b19] text-white'
                          : 'bg-white text-[#1c1b19] hover:bg-[#f6f4f0]'
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-[#d6a97f]' : 'text-[#9c6b43]'
                          }`}
                        >
                          {discipline.number}.
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl truncate">
                            {discipline.title}
                          </h3>
                          <p
                            className={`text-xs truncate ${
                              isSelected ? 'text-white/75' : 'text-[#6e6a63]'
                            }`}
                          >
                            {discipline.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6 bg-white border border-[#e6e2da] p-6 sm:p-8">
                <div className="aspect-[5/4] overflow-hidden bg-[#f6f4f0]">
                  <img
                    src={activeDiscipline.imageSrc}
                    alt={activeDiscipline.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[#6e6a63]">
                    <span className="uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                      Discipline {activeDiscipline.number}
                    </span>
                    <span>{activeDiscipline.leadArtisan}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1c1b19] mt-2">
                    {activeDiscipline.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6e6a63]">
                    {activeDiscipline.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#e6e2da] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-[#1c1b19]">
                    {activeDiscipline.materialsAndScope.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9c6b43] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onFilterCatalogue(activeDiscipline.targetCategory)
                      }
                      className="px-5 py-2.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      Shop Related Pieces
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="text-xs font-medium text-[#1c1b19] hover:text-[#9c6b43] underline underline-offset-4 cursor-pointer"
                    >
                      Book Consultation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE BESPOKE COMMISSION & TIMBER ESTIMATOR */}
      <section
        id="commission-estimator"
        className="py-16 lg:py-24 border-b border-[#e6e2da] bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Custom Build Configurator</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
                  Bespoke Commission & Timber Estimator
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#6e6a63] max-w-2xl">
                  Select your piece, solid timber species, finish, and exact
                  length to receive an instant ZAR investment guide before
                  sending your specification to Chris & Brad.
                </p>
              </div>

              {/* Piece Type */}
              <div className="space-y-2">
                <label
                  htmlFor="home-piece-type"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  01. Piece Type
                </label>
                <select
                  id="home-piece-type"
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

              {/* Timber / Material */}
              <div className="space-y-2">
                <label
                  htmlFor="home-timber-material"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  02. Timber / Base Material
                </label>
                <select
                  id="home-timber-material"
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

              {/* Hardware & Finish */}
              <div className="space-y-2">
                <label
                  htmlFor="home-hardware-finish"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                >
                  03. Hardware & Surface Finish
                </label>
                <select
                  id="home-hardware-finish"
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

              {/* Length Slider */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="length-slider"
                    className="text-xs uppercase tracking-[0.14em] text-[#6e6a63] font-medium"
                  >
                    04. Approximate Length / Span
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1c1b19] tabular-nums">
                    {lengthMm}mm
                  </span>
                </div>
                <input
                  id="length-slider"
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

            {/* Estimator Result Card */}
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
                    {formatZar(estimatorResult.estimateMinZar)} –{' '}
                    {formatZar(estimatorResult.estimateMaxZar)}
                  </p>
                  <p className="text-xs text-[#6e6a63] mt-2">
                    Estimated workshop lead time:{' '}
                    <span className="text-[#1c1b19] font-medium">
                      {estimatorResult.leadTime}
                    </span>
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
                    <dt className="text-[#6e6a63]">Primary Material</dt>
                    <dd className="font-medium text-[#1c1b19] text-right">
                      {estimatorResult.timberMaterial}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6e6a63]">Hardware & Finish</dt>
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

      {/* 6.5 FROM EATON'S FACEBOOK STUDIO FEED */}
      <section className="py-16 lg:py-24 bg-[#f6f4f0] border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#e6e2da]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                Live From 22 Long St, Hermanus · @Eaton’s
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
                Recent Pieces &amp; Highlights From Our Facebook Page
              </h2>
            </div>

            <a
              href={STUDIO_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#1c1b19] hover:text-[#9c6b43] transition-colors whitespace-nowrap"
            >
              <span>Follow Eaton’s on Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {FACEBOOK_TIMELINE_HIGHLIGHTS.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#e6e2da] flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onFilterCatalogue(post.category)}
                    className="w-full aspect-[4/5] overflow-hidden bg-[#ebe4d7] block cursor-pointer"
                  >
                    <img
                      src={post.imageSrc}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-4 space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#9c6b43] font-medium">
                      {post.category}
                    </p>
                    <h3 className="font-serif text-lg text-[#1c1b19] leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#6e6a63]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-4 py-3 border-t border-[#e6e2da] flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#6e6a63] truncate">
                    {post.callToAction}
                  </span>
                  <button
                    type="button"
                    onClick={() => onFilterCatalogue(post.category)}
                    className="text-[#1c1b19] hover:text-[#9c6b43] font-medium underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    Explore
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT & ARCHITECT TESTIMONIALS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
              Patron & Architect Perspectives
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
              Trusted Across the Cape Whale Coast
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {STUDIO_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-white border border-[#e6e2da] p-8 flex flex-col justify-between"
              >
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1c1b19]">
                  “{item.quote}”
                </p>
                <footer className="mt-8 pt-5 border-t border-[#e6e2da] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-medium text-sm text-[#1c1b19]">
                      {item.author}
                    </p>
                    <p className="text-[#6e6a63] mt-0.5">
                      {item.role} · {item.location}
                    </p>
                  </div>
                  <span className="text-[#9c6b43]">{item.projectNote}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
