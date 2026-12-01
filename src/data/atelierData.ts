import {
  Discipline,
  NotificationLogEntry,
  OrderRecord,
  Product,
  RecipientEmail,
  RoutingRule,
  StoreSettings,
} from '../types';

export const STUDIO_IMAGES = {
  heroAtelier: '/assets/facebook/fb_og.jpg',
  trestleDiningSuite: '/assets/facebook/fb_0.jpg',
  reclaimedSteelTable: '/assets/facebook/fb_2.jpg',
  rollingBeamConsole: '/assets/facebook/fb_3.jpg',
  beadedChandelierDark: '/assets/facebook/fb_4.jpg',
  beadedChandelierOmbre: '/assets/facebook/fb_5.jpg',
  steelTimberVitrine: '/assets/facebook/fb_6.jpg',
  linenDaybedCoffeeTable: '/assets/facebook/fb_7.jpg',
  antiqueCurioTableau: '/assets/facebook/fb_og.jpg',
  // Curated authentic showcase photography from Eaton's portfolio
  luxuryDiningRoom:
    '/assets/aistudio/hermanus_interior_decor_eatons_crative_studio_client_image_14_1733987681_d7264cf1.jpg',
  nestingCoffeeTables:
    '/assets/aistudio/hermanus_interior_decor_eatons_crative_studio_client_image_7_1733987560_9b0aa241.jpg',
  pergolaOutdoorDining:
    '/assets/aistudio/492878414_1221177413347829_3530335586127279733_n_71c64e31.jpg',
  industrialMediaConsole:
    '/assets/aistudio/hermanus_interior_decor_eatons_crative_studio_client_image_10_1733987650_8689491a.jpg',
  courtyardGardenMirrors:
    '/assets/aistudio/571123340_1384115310387371_5648936328163589473_n_9e1bd12e.jpg',
  sculpturalSlabTable:
    '/assets/aistudio/hermanus_interior_decor_eatons_crative_studio_client_image_21_1733987438_f1942004.jpg',
} as const;

export const FACEBOOK_TIMELINE_HIGHLIGHTS = [
  {
    id: 'fb-post-tables',
    title: 'Tables Built to Order from Reclaimed Vintage Wood',
    excerpt:
      'At Eaton’s we specialize in handmade timeless pieces created from reclaimed vintage wood—alongside custom steelwork, carpentry, upholstery, curtains, and a full interior service.',
    imageSrc: STUDIO_IMAGES.reclaimedSteelTable,
    category: 'Bespoke Furniture',
    callToAction: '22 Long St, Hermanus · 071 448 2218',
  },
  {
    id: 'fb-post-restoration',
    title: 'Furniture Restoration & Custom Studio Consoles',
    excerpt:
      'We create that special piece and offer handmade furniture restoration for your old loved pieces, complete interior décor service, carpentry, steelwork, upholstery, curtains, and specialist painting.',
    imageSrc: STUDIO_IMAGES.rollingBeamConsole,
    category: 'Forged Metalwork',
    callToAction: 'Visit Eaton’s · 22 Long St, Hermanus',
  },
  {
    id: 'fb-post-lighting',
    title: 'Handmade Beads Strung into Art Lighting',
    excerpt:
      'Handmade wooden beads strung into art lighting creating a warm earthy glow. Come and talk to us to make your vision come to life—upholstery, carpentry, steelwork, and bespoke décor pieces.',
    imageSrc: STUDIO_IMAGES.beadedChandelierDark,
    category: 'Chandeliers & Lighting',
    callToAction: 'Eaton’s Studio · 22 Long St, Hermanus',
  },
  {
    id: 'fb-post-vitrine',
    title: 'Bespoke Art Furniture from Artisans',
    excerpt:
      'Our artisans create timeless pieces for that special place: upholstery, carpentry, steelwork, bespoke art furniture, and antique restoration curated at our Hermanus showroom.',
    imageSrc: STUDIO_IMAGES.steelTimberVitrine,
    category: 'Forged Metalwork',
    callToAction: 'Visit for Décor Ideas · 22 Long St',
  },
  {
    id: 'fb-post-fabrics',
    title: 'Wood, Steel & Large Showroom Fabric Library',
    excerpt:
      'Handmade art furniture crafted from wood, steel, and fabric. Visit our showroom to explore our extensive fabric range and let us help with all your custom upholstery needs.',
    imageSrc: STUDIO_IMAGES.linenDaybedCoffeeTable,
    category: 'Upholstery',
    callToAction: '22 Long St, Hermanus · 071 448 2218',
  },
] as const;

export const DEFAULT_CATEGORIES: string[] = [
  'Bespoke Furniture',
  'Restored & Reinvented Antiques',
  'Sculpture & Driftwood',
  'Chandeliers & Lighting',
  'Forged Metalwork',
  'Upholstery',
];

export const STUDIO_CONTACT = {
  brandName: "Eaton's Guys of Design",
  studioAlias: "Eaton's Creative Studio",
  tagline: 'For The Love Of Beautiful Things',
  streetAddress: '22 Long St, Victoria Square',
  cityPostal: 'Hermanus, 7200, Western Cape, South Africa',
  spacesNote: 'With workshop and showroom presence in Sandbaai',
  phoneDisplay: '+27 71 448 2218 / +27 73 885 7402',
  primaryPhoneDisplay: '+27 71 448 2218',
  secondaryPhoneDisplay: '+27 73 885 7402',
  whatsappUrl: 'https://wa.me/27714482218',
  whatsappSecondaryUrl: 'https://wa.me/27738857402',
  chrisEmail: 'chriseaton344@gmail.com',
  bradEmail: 'chriseaton344@gmail.com',
  facebookUrl: 'https://www.facebook.com/p/Eatons-100063667443968/',
  hours: [
    { day: 'Monday – Friday', time: '08:00 – 17:00' },
    { day: 'Saturday & Public Holidays', time: '08:00 – 15:00' },
    { day: 'Sunday', time: 'Closed' },
  ],
} as const;

export const STUDIO_DISCIPLINES: Discipline[] = [
  {
    number: '01',
    title: 'Reclaimed Timber Tables & Carpentry',
    subtitle: 'Tables Built to Order from Reclaimed Vintage Wood',
    leadArtisan: 'Chris Eaton · 22 Long St, Hermanus & Sandbaai Workshop',
    description:
      'Handmade timeless dining tables, trestle banquets, and architectural cabinetry crafted from reclaimed vintage wood, French Oak, American Ash, and Oregon Pine tailored to your exact space.',
    materialsAndScope: [
      'Tables Built to Order',
      'Reclaimed Vintage & Solid Timber',
      'Custom Carpentry & Cabinetmaking',
    ],
    targetCategory: 'Bespoke Furniture',
    imageSrc: STUDIO_IMAGES.reclaimedSteelTable,
  },
  {
    number: '02',
    title: 'Antique Restoration & Décor Curation',
    subtitle: 'Restoring Your Old Loved Pieces With Timeless Poise',
    leadArtisan: 'Chris Eaton · Hermanus Restoration Bench',
    description:
      'Handmade restoration of cherished family heirlooms alongside curated antique brassware, gilt mirrors, vintage frames, and full interior décor services from our 22 Long St showroom.',
    materialsAndScope: [
      'Antique & Heirloom Restoration',
      'Specialist Timber & Paint Finishes',
      'Curated Décor Pieces & Mirrors',
    ],
    targetCategory: 'Restored & Reinvented Antiques',
    imageSrc: STUDIO_IMAGES.antiqueCurioTableau,
  },
  {
    number: '03',
    title: 'Handmade Beaded Art Lighting',
    subtitle: 'Hand-Strung Natural Beads Creating a Warm Earthy Glow',
    leadArtisan: 'Eaton’s Lighting & Sculpture Studio · Hermanus',
    description:
      'Artisanal wooden bead chandeliers hand-strung onto wrought steel frames—creating a warm, earthy architectural glow alongside live-edge slab and coastal driftwood sculptural pieces.',
    materialsAndScope: [
      'Hand-Strung Wooden Bead Chandeliers',
      'Live-Edge & Driftwood Sculpture',
      'Custom Drops & Warm Lighting',
    ],
    targetCategory: 'Chandeliers & Lighting',
    imageSrc: STUDIO_IMAGES.beadedChandelierDark,
  },
  {
    number: '04',
    title: 'Custom Steelwork & Art Furniture',
    subtitle: 'Hand-Welded Steel Frames, Cast-Iron Wheels & Vitrines',
    leadArtisan: 'Eaton’s Steel & Wood Bench · Hermanus & Sandbaai',
    description:
      'Architectural mild steel frames, sliding glass barn-door vitrines, rolling heavy-beam consoles on cast-iron wheels, forged hardware, and bespoke metalwork built in-house.',
    materialsAndScope: [
      'Welded Blackened Steel Structures',
      'Sliding-Door Glass & Timber Vitrines',
      'Reclaimed Wood & Steel Consoles',
    ],
    targetCategory: 'Forged Metalwork',
    imageSrc: STUDIO_IMAGES.steelTimberVitrine,
  },
  {
    number: '05',
    title: 'Upholstery, Curtaining & Fabric Library',
    subtitle: 'Explore Our Extensive Range of Fabrics at 22 Long St',
    leadArtisan: 'Eaton’s Soft Interiors Studio · Hermanus',
    description:
      'Bespoke daybeds, tailored dining seating, complete reupholstery, and custom curtaining crafted from natural Belgian linens, textured bouclé, and curated showroom upholstery textiles.',
    materialsAndScope: [
      'Extensive Showroom Fabric Swatches',
      'Custom Daybeds, Sofas & Chairs',
      'Tailored Curtaining & Full Interiors',
    ],
    targetCategory: 'Upholstery',
    imageSrc: STUDIO_IMAGES.linenDaybedCoffeeTable,
  },
  {
    number: '06',
    title: 'Full Interior Service & BBG Architecture',
    subtitle: 'Complete Interior Service & Spatial Planning Under One Roof',
    leadArtisan: 'Brad Greeff · BBG Architectural Design',
    description:
      'Full interior styling, bespoke dining suites, 3D visualisations, and architectural coordination—uniting Brad Greeff’s spatial direction with Chris Eaton’s bespoke furniture workshop.',
    materialsAndScope: [
      'Full Interior Design & Styling',
      '3D Spatial & Architectural Concepts',
      'Turnkey Residential & Hospitality',
    ],
    targetCategory: 'All Pieces',
    imageSrc: STUDIO_IMAGES.trestleDiningSuite,
  },
];

export const INITIAL_CATALOGUE: Product[] = [
  {
    id: 'reclaimed-steel-dining-table',
    sku: 'EGD-TBL-01',
    title: 'Reclaimed Vintage Timber & Matte Steel Dining Table',
    category: 'Bespoke Furniture',
    medium: 'Reclaimed Wood',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 3,
    publishStatus: 'Published',
    priceZar: 18500,
    compareAtZar: 21000,
    depositNote: 'Tables built to order · 50% studio deposit on confirmation',
    dimensions: '2400mm × 1000mm × 760mm',
    materialsSummary:
      'Reclaimed vintage thick-plank timber top · Welded blackened steel frame legs',
    finishSpec:
      'Warm honeyed oil & hand-rubbed wax over seasoned vintage timber grain',
    shortSummary:
      'Tables built to order from reclaimed vintage wood paired with bold matte-black architectural steelwork.',
    provenanceStory:
      'Crafted to order in our Hermanus & Sandbaai studio from salvaged vintage timber planks laminated and finished for enduring warmth. Anchored on precision-welded rectangular steel legs fabricated in our metalwork bench.',
    images: [STUDIO_IMAGES.reclaimedSteelTable],
    imageSrc: STUDIO_IMAGES.reclaimedSteelTable,
    imageAlt:
      "Eaton's Hermanus handcrafted reclaimed vintage wood dining table on black steel legs",
    featuredOnHome: true,
    leadTime: '4–6 weeks workshop fabrication',
  },
  {
    id: 'victoria-square-trestle-banquet',
    sku: 'EGD-TBL-02',
    title: 'Victoria Square Trestle Timber Table & Bouclé Dining Suite',
    category: 'Bespoke Furniture',
    medium: 'Reclaimed Wood',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 2,
    publishStatus: 'Published',
    priceZar: 24500,
    depositNote: 'Table available standalone or as a full bespoke dining suite',
    dimensions: '2800mm × 1050mm × 760mm',
    materialsSummary:
      'Wide-plank raw seasoned timber · Traditional pegged stretcher trestle base',
    finishSpec:
      'Natural raw-look coastal limewash wax seal with textured bouclé dining seating',
    shortSummary:
      'Long sunlit coastal banquet table with pegged timber trestle stretchers and custom upholstered dining chairs.',
    provenanceStory:
      'Showcasing our full interior service from 22 Long St, Hermanus—pairing a grand reclaimed-look solid timber trestle dining table with tailored oatmeal bouclé dining chairs and turned wooden table vessels.',
    images: [STUDIO_IMAGES.trestleDiningSuite],
    imageSrc: STUDIO_IMAGES.trestleDiningSuite,
    imageAlt:
      "Eaton's Hermanus sunlit showroom dining suite with long solid timber trestle table and bouclé chairs",
    featuredOnHome: true,
    leadTime: '5–7 weeks tailored dining build',
  },
  {
    id: 'reclaimed-beam-wheel-console',
    sku: 'EGD-MTL-03',
    title: 'Reclaimed Heavy-Beam Studio Console on Cast-Iron Wheels',
    category: 'Forged Metalwork',
    medium: 'Forged Brass & Iron',
    condition: 'One-of-a-Kind',
    availability: 'In Showroom',
    stockStatus: 'In Stock',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 13800,
    dimensions: '1550mm × 480mm × 860mm',
    materialsSummary:
      'Rough-hewn reclaimed timber sleeper top · Welded steel frame & industrial cast-iron wheels',
    finishSpec:
      'Raw character-rich aged beam seal paired with graphite hand-finished steel',
    shortSummary:
      'Statement entrance or living console combining rough-hewn reclaimed timber sleepers with custom steelwork and vintage wheels.',
    provenanceStory:
      'Created to celebrate raw texture and industrial utility—this signature Eaton’s piece pairs a thick salvaged timber beam top and lower slatted shelf with a hand-welded steel frame resting on heavy cast-iron caster wheels.',
    images: [STUDIO_IMAGES.rollingBeamConsole],
    imageSrc: STUDIO_IMAGES.rollingBeamConsole,
    imageAlt:
      "Eaton's reclaimed heavy timber beam console table on welded steel frame and cast-iron wheels",
    featuredOnHome: true,
    leadTime: 'In Hermanus showroom — custom lengths built to order',
  },
  {
    id: 'steel-timber-vitrine-cabinet',
    sku: 'EGD-MTL-04',
    title: 'Artisanal Steel & Timber Sliding-Door Vitrine Display Cabinet',
    category: 'Forged Metalwork',
    medium: 'Forged Brass & Iron',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 2,
    publishStatus: 'Published',
    priceZar: 22800,
    depositNote: '50% studio deposit upon architectural dimension confirmation',
    dimensions: '1850mm W × 460mm D × 2150mm H',
    materialsSummary:
      'Hand-welded structural steel & X-brace side framing · Solid hardwood interior shelves & sliding glass barn doors',
    finishSpec:
      'Rubbed blackened gunmetal steel patina with warm oiled solid timber cabinet interior',
    shortSummary:
      'Architectural glass-front steel vitrine cabinet with rolling top track hardware, warm wood interior, and open X-brace shelves.',
    provenanceStory:
      'Uniting carpentry and architectural steelwork under one roof in Hermanus—hand-built with exposed rolling barn-door pulleys, central glass display cabinetry lined in warm timber, and open X-braced side bays.',
    images: [STUDIO_IMAGES.steelTimberVitrine],
    imageSrc: STUDIO_IMAGES.steelTimberVitrine,
    imageAlt:
      "Eaton's bespoke steel and solid wood sliding glass door vitrine display cabinet",
    featuredOnHome: true,
    leadTime: '6–8 weeks workshop & steel bay fabrication',
  },
  {
    id: 'beaded-art-chandelier-dark',
    sku: 'EGD-LGT-05',
    title: 'Handmade Charcoal Wooden Bead 3-Tier Art Chandelier',
    category: 'Chandeliers & Lighting',
    medium: 'Forged Brass & Iron',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 4,
    publishStatus: 'Published',
    priceZar: 8900,
    depositNote: 'Custom diameters & drop lengths made to order',
    dimensions: '720mm Ø × 1050mm Drop',
    materialsSummary:
      'Hand-turned timber beads stained in charcoal & earthy umber · Blackened steel suspension rings',
    finishSpec:
      'Natural matte bead patina casting warm ambient light patterns',
    shortSummary:
      'Handmade beads strung into sculptural three-tier art lighting creating a warm, earthy glow.',
    provenanceStory:
      'Strung by hand bead-by-bead onto custom-rolled steel rings at our Hermanus studio. Designed to cast a soft, atmospheric earthy glow across dining tables, stairwells, and coastal living rooms.',
    images: [
      STUDIO_IMAGES.beadedChandelierDark,
      STUDIO_IMAGES.beadedChandelierOmbre,
    ],
    imageSrc: STUDIO_IMAGES.beadedChandelierDark,
    imageAlt:
      "Eaton's handmade charcoal wooden bead three-tier art lighting chandelier",
    featuredOnHome: true,
    leadTime: '3–4 weeks custom hand-stringing & wiring',
  },
  {
    id: 'beaded-empire-chandelier-ombre',
    sku: 'EGD-LGT-06',
    title: 'Ombre Natural-to-Earth Beaded Empire Art Chandelier',
    category: 'Chandeliers & Lighting',
    medium: 'Reclaimed Wood',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 3,
    publishStatus: 'Published',
    priceZar: 9600,
    depositNote: 'Tailored to ceiling pitch and warm-filament specifications',
    dimensions: '680mm Ø × 1180mm Drop',
    materialsSummary:
      'Graduated raw pale & earthy charcoal hand-strung wood beads · Draped tassel drop & steel collar',
    finishSpec:
      'Organic graduated natural timber bead tones with forged suspension chain',
    shortSummary:
      'Sculptural empire-silhouette beaded pendant graduating from raw blonde timber to deep earthy charcoal.',
    provenanceStory:
      'Part of Eaton’s bespoke beaded art lighting series—hand-strung with graduated wooden beads that transition smoothly from pale coastal timber to rich charcoal, finished with a central draped bead tassel.',
    images: [
      STUDIO_IMAGES.beadedChandelierOmbre,
      STUDIO_IMAGES.beadedChandelierDark,
    ],
    imageSrc: STUDIO_IMAGES.beadedChandelierOmbre,
    imageAlt:
      "Eaton's handmade ombre natural-to-charcoal wooden bead empire chandelier",
    featuredOnHome: false,
    leadTime: '3–5 weeks custom fabrication',
  },
  {
    id: 'live-edge-coffee-daybed-suite',
    sku: 'EGD-UPH-07',
    title: 'Tailored Linen Timber-Base Daybed & Upholstered Lounge Suite',
    category: 'Upholstery',
    medium: 'Belgian Linen',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 2,
    publishStatus: 'Published',
    priceZar: 26500,
    depositNote:
      'Choose from our extensive showroom fabric library at 22 Long St, Hermanus',
    dimensions: '2800mm × 1850mm L-Configuration · 420mm Seat H',
    materialsSummary:
      'Solid timber architectural plinth base · High-density architectural foam & heavyweight natural Belgian linen',
    finishSpec:
      'Removable piped linen seat cushions paired with custom scatter pillows in earthy wool & velvet',
    shortSummary:
      'Handmade wood-and-fabric sectional daybed crafted in our Hermanus upholstery bay with your choice of showroom fabrics.',
    provenanceStory:
      'Reflecting our passion for pairing raw architectural timber with tactile textiles—visit our showroom at 22 Long St, Hermanus to touch our extensive fabric swatch books and tailor every cushion depth and tone.',
    images: [STUDIO_IMAGES.linenDaybedCoffeeTable],
    imageSrc: STUDIO_IMAGES.linenDaybedCoffeeTable,
    imageAlt:
      "Eaton's custom wood and linen upholstered daybed sectional with live-edge coffee table",
    featuredOnHome: true,
    leadTime: '5–7 weeks tailored upholstery & joinery',
  },
  {
    id: 'live-edge-reclaimed-coffee-slab',
    sku: 'EGD-SCL-08',
    title: 'Monumental Live-Edge Reclaimed Slab Coffee Table',
    category: 'Sculpture & Driftwood',
    medium: 'Reclaimed Wood',
    condition: 'One-of-a-Kind',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 15800,
    depositNote: 'Hand-selected singular slab built to your lounge proportions',
    dimensions: '2000mm × 850mm × 340mm',
    materialsSummary:
      'Thick monolithic reclaimed slab with natural live-edge bark silhouette · Recessed timber plinth',
    finishSpec:
      'Brushed weathered grain sealed with matte organic mineral wax',
    shortSummary:
      'Sculptural low-profile slab coffee table celebrating raw coastal weathered timber grain and live-edge contours.',
    provenanceStory:
      'Carved by time and seasoned in our timber yard, each monolithic coffee table highlights untouched live-edge contours, natural fissures, and warm tactile patinas suited to contemporary stone and timber interiors.',
    images: [STUDIO_IMAGES.linenDaybedCoffeeTable],
    imageSrc: STUDIO_IMAGES.linenDaybedCoffeeTable,
    imageAlt:
      "Eaton's monumental live-edge reclaimed timber coffee table in Hermanus architectural lounge",
    featuredOnHome: false,
    leadTime: '4–6 weeks bespoke slab selection & finishing',
  },
  {
    id: 'heritage-gilt-antique-curio',
    sku: 'EGD-ANT-09',
    title: 'Restored Heritage Gilt Swivel Mirror & Curated Antique Ensemble',
    category: 'Restored & Reinvented Antiques',
    medium: 'Oak',
    condition: 'Restored Vintage',
    availability: 'In Showroom',
    stockStatus: 'In Stock',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 7400,
    dimensions: 'Mirror 640mm H · Curated Atelier Vignette',
    materialsSummary:
      'Restored ornate gilt-brass vanity mirror, vintage frames, patinated urn & antique sculptural objects',
    finishSpec:
      'Stabilized heirloom patina paired with solid restored timber chest display',
    shortSummary:
      'Hand-restored vintage gilt mirror and curated antique décor pieces from our 22 Long St Hermanus showroom.',
    provenanceStory:
      'From our signature Facebook studio profile vignette—representing Eaton’s dedication to restoring old loved pieces, framing heritage artworks, and pairing rare antique curiosities with handcrafted timber furniture.',
    images: [STUDIO_IMAGES.antiqueCurioTableau],
    imageSrc: STUDIO_IMAGES.antiqueCurioTableau,
    imageAlt:
      "Eaton's Hermanus showroom restored vintage gilt mirror, antique urn, and heirloom décor pieces",
    featuredOnHome: false,
    leadTime: 'In Victoria Square showroom — bespoke client restorations welcome',
  },
];

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  storeName: "Eaton's Guys of Design",
  tradingAlias: "Eaton's Creative Studio",
  showroomAddress: '22 Long St, Victoria Square, Hermanus, 7200',
  tradingHoursSummary:
    'Mon–Fri 08:00–17:00 · Sat & Public Holidays 08:00–15:00 · Sun Closed',
  currencySymbol: 'R',
  vatMode: 'VAT Inclusive',
  vatNote:
    'All showroom prices listed in ZAR. Custom furniture commissions require a 50% workshop deposit on drawing sign-off.',
  freePickupLabel: 'Hermanus Showroom Pickup (22 Long St, Victoria Square)',
  overbergDeliveryZar: 650,
  capeTownDeliveryZar: 950,
  nationalDeliveryZar: 1850,
  payfastMerchantLabel: "PayFast Instant Payment (Eaton's Creative Studio)",
  yocoMerchantLabel: "Yoco Card & Tap Gateway (Hermanus Showroom)",
  eftBankInstructions:
    "FNB / Capitec Business · Account: Eaton's Guys of Design (Pty) Ltd · Branch: Hermanus · Use Order ID as reference and email POP to chriseaton344@gmail.com.",
  cashDepositInstructions:
    'Pay 50% studio deposit in-person at 22 Long St, Victoria Square, Hermanus via card or cash upon timber inspection.',
  webhookEndpoint: '',
  emailAlertsEnabled: true,
  whatsappAlertsEnabled: true,
  primaryWhatsappNumber: '+27 71 448 2218',
  secondaryWhatsappNumber: '+27 73 885 7402',
  whatsappWebhookEndpoint: '',
  adminPinEnabled: true,
  adminPinCode: '2001',
};

export const INITIAL_RECIPIENTS: RecipientEmail[] = [
  {
    id: 'rec-chris',
    name: 'Chris Eaton',
    role: 'Master Craftsman · Showroom & Commissions',
    email: 'chriseaton344@gmail.com',
    whatsappNumber: '+27 71 448 2218',
    emailEnabled: true,
    whatsappEnabled: true,
    enabled: true,
  },
  {
    id: 'rec-brad',
    name: 'Brad Greeff',
    role: 'Principal Architectural Designer · BBG Design',
    email: 'chriseaton344@gmail.com',
    whatsappNumber: '+27 73 885 7402',
    emailEnabled: true,
    whatsappEnabled: true,
    enabled: true,
  },
  {
    id: 'rec-accounts',
    name: 'Hermanus Studio Accounts',
    role: 'EFT Verification & Dispatch',
    email: 'chriseaton344@gmail.com',
    whatsappNumber: '+27 71 448 2218',
    emailEnabled: true,
    whatsappEnabled: false,
    enabled: false,
  },
];

export const INITIAL_ROUTING_RULES: RoutingRule[] = [
  {
    eventKey: 'commission_estimator',
    label: 'Bespoke Commission & Timber Estimator Form',
    description:
      'Triggered when a visitor configures timber, finish, and dimensions and submits to Chris & Brad.',
    toRecipientIds: ['rec-chris'],
    ccRecipientIds: ['rec-brad'],
    subjectTemplate: '[Eaton’s Commission] {{form_type}} — {{customer_name}}',
    emailAlert: true,
    dashboardBadge: true,
    whatsappSummary: true,
  },
  {
    eventKey: 'contact_consultation',
    label: 'General Contact & Showroom Consultation Form',
    description:
      'General showroom visits, hospitality briefs, and studio appointments.',
    toRecipientIds: ['rec-chris'],
    ccRecipientIds: ['rec-brad'],
    subjectTemplate: '[Showroom Consultation] {{customer_name}} — {{form_type}}',
    emailAlert: true,
    dashboardBadge: true,
    whatsappSummary: true,
  },
  {
    eventKey: 'upcycling_bbg',
    label: 'Furniture Upcycling / Restoration & Architectural (BBG) Enquiry',
    description:
      'Heirloom restoration requests and BBG 3D architectural spatial planning briefs.',
    toRecipientIds: ['rec-brad'],
    ccRecipientIds: ['rec-chris'],
    subjectTemplate: '[BBG & Restoration] {{form_type}} from {{customer_name}}',
    emailAlert: true,
    dashboardBadge: true,
    whatsappSummary: true,
  },
  {
    eventKey: 'product_enquiry',
    label: 'Single Product / WhatsApp & Stock Enquiry',
    description:
      'Direct piece enquiries logged from Single Product Provenance view.',
    toRecipientIds: ['rec-chris'],
    ccRecipientIds: [],
    subjectTemplate: '[Product Enquiry] {{customer_name}} — {{form_type}}',
    emailAlert: true,
    dashboardBadge: true,
    whatsappSummary: true,
  },
  {
    eventKey: 'new_order',
    label: 'New eCommerce Order Placed',
    description:
      'Fired immediately whenever a customer completes South African checkout.',
    toRecipientIds: ['rec-chris'],
    ccRecipientIds: ['rec-brad'],
    subjectTemplate: '[Order {{order_id}}] {{customer_name}} · {{total}}',
    emailAlert: true,
    dashboardBadge: true,
    whatsappSummary: true,
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'EGD-1041',
    createdAt: '2026-11-26T10:15:00.000Z',
    customerName: 'Alison Coutts',
    customerEmail: 'alison@couttsinteriors.co.za',
    customerPhone: '082 412 8890',
    fulfillmentType: 'overberg',
    shippingAddress: '28 Marine Drive, Voëlklip, Hermanus, 7200',
    deliveryNotes: 'Double-volume living room entrance',
    paymentMethod: 'eft',
    paymentStatus: 'Paid',
    orderStatus: 'Ready for Collection / Dispatched',
    items: [
      {
        productId: 'oregon-pine-console',
        sku: 'EGD-TBL-07',
        title: 'Oregon Pine Live-Edge Hallway Console',
        priceZar: 8900,
        quantity: 1,
      },
    ],
    subtotalZar: 8900,
    deliveryZar: 650,
    totalZar: 9550,
    internalNotes: 'Beeswax final coat cured; scheduled for Friday morning van.',
  },
  {
    id: 'EGD-1042',
    createdAt: '2026-11-28T14:40:00.000Z',
    customerName: 'Jean-Denis Sacre',
    customerEmail: 'jdsacre@overbergestates.co.za',
    customerPhone: '083 551 0912',
    fulfillmentType: 'pickup',
    shippingAddress: 'Hermanus Showroom Pickup (22 Long St, Victoria Square)',
    paymentMethod: 'yoco',
    paymentStatus: 'Deposit Received',
    orderStatus: 'In Workshop / Preparing',
    items: [
      {
        productId: 'forged-brass-ring-chandelier',
        sku: 'EGD-LGT-03',
        title: 'Hand-Forged Brass & Wrought Iron Ring Chandelier',
        priceZar: 9400,
        quantity: 1,
      },
      {
        productId: 'forged-estate-plaque',
        sku: 'EGD-MTL-08',
        title: 'Custom Forged Architectural House Number & Estate Plaque',
        priceZar: 1850,
        quantity: 1,
      },
    ],
    subtotalZar: 11250,
    deliveryZar: 0,
    totalZar: 11250,
    internalNotes: 'Plaque numerals set to "22". Brass rivets polished.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationLogEntry[] = [
  {
    id: 'notif-1042',
    createdAt: '2026-11-28T14:40:05.000Z',
    eventKey: 'new_order',
    formTypeLabel: 'New eCommerce Order Placed',
    customerName: 'Jean-Denis Sacre',
    customerEmail: 'jdsacre@overbergestates.co.za',
    customerPhone: '083 551 0912',
    routedToEmails: ['chriseaton344@gmail.com'],
    routedCcEmails: [],
    routedToWhatsApp: [
      { name: 'Chris Eaton', phone: '+27 71 448 2218' },
      { name: 'Brad Greeff', phone: '+27 73 885 7402' },
    ],
    channelsTriggered: {
      email: true,
      whatsapp: true,
      dashboardBadge: true,
    },
    whatsappMessage:
      "*Eaton's Studio Alert — [Order EGD-1042] Jean-Denis Sacre · R11,250*\nType: New eCommerce Order Placed\nClient: Jean-Denis Sacre (083 551 0912)\nSummary: Yoco deposit received for Ring Chandelier + Custom Forged Plaque (Pickup at 22 Long St, Victoria Square).",
    resolvedSubject: '[Order EGD-1042] Jean-Denis Sacre · R11,250',
    payloadSummary:
      'Yoco deposit received for Ring Chandelier + Custom Forged Plaque (Pickup at 22 Long St, Victoria Square).',
    payloadDetails: {
      OrderID: 'EGD-1042',
      Payment: 'Yoco (Deposit Received)',
      Fulfillment: 'Showroom Pickup — Victoria Square, Hermanus',
      Total: 'R11,250',
    },
    read: false,
    resolved: false,
  },
  {
    id: 'notif-comm-09',
    createdAt: '2026-11-27T09:18:00.000Z',
    eventKey: 'upcycling_bbg',
    formTypeLabel: 'BBG Architectural 3D Concept',
    customerName: 'Pieter van der Merwe',
    customerEmail: 'pieter@fernklookholdings.co.za',
    customerPhone: '079 304 1182',
    routedToEmails: ['chriseaton344@gmail.com'],
    routedCcEmails: [],
    routedToWhatsApp: [
      { name: 'Brad Greeff', phone: '+27 73 885 7402' },
      { name: 'Chris Eaton', phone: '+27 71 448 2218' },
    ],
    channelsTriggered: {
      email: true,
      whatsapp: true,
      dashboardBadge: true,
    },
    whatsappMessage:
      "*Eaton's Studio Alert — [BBG & Restoration] BBG Architectural 3D Concept from Pieter van der Merwe*\nType: BBG Architectural 3D Concept\nClient: Pieter van der Merwe (079 304 1182)\nSummary: Requesting 3D spatial concept and custom American Ash kitchen island for Fernkloof residence.",
    resolvedSubject:
      '[BBG & Restoration] BBG Architectural 3D Concept from Pieter van der Merwe',
    payloadSummary:
      'Requesting 3D spatial concept and custom American Ash kitchen island for Fernkloof residence.',
    payloadDetails: {
      Discipline: 'BBG Architectural 3D Concept',
      Location: 'Fernkloof, Hermanus',
      Timeline: '2–3 Months (Renovation / New Build)',
    },
    read: false,
    resolved: false,
  },
];

export const STUDIO_TESTIMONIALS = [
  {
    quote:
      'Chris and Brad operate with an instinct for materiality that is increasingly rare. From custom dining pieces milled from historic timber to architectural detailing on site, their work anchors an entire residence without ever feeling forced.',
    author: 'Alison Coutts',
    role: 'Interior & Architectural Specifier',
    location: 'Hermanus & Cape Town',
    projectNote: 'Bespoke Dining & Architectural Cabinetry',
  },
  {
    quote:
      'What sets Eaton’s apart is their refusal to take shortcuts. They took our salvaged heirlooms and rough spatial sketches and turned them into timeless, deeply grounded pieces built to outlast generations.',
    author: 'Jean-Denis Sacre',
    role: 'Private Residence & Hospitality Patron',
    location: 'Overberg Coast',
    projectNote: 'Heirloom Reinvention & Driftwood Sculpture',
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Showroom or Site Consultation',
    detail:
      'Meet Chris Eaton and Brad Greeff at 22 Long St, Victoria Square in Hermanus—with workshop and showroom presence in Sandbaai—or invite us onto your site across the Overberg or Cape Town to evaluate room light and scale.',
  },
  {
    step: '02',
    title: '3D Visualisation & Timber Selection',
    detail:
      'Select exact slabs of reclaimed church beam, French Oak, American Ash, or 400-year-old driftwood alongside forged brass hardware samples and BBG 3D spatial drawings before a single cut is made.',
  },
  {
    step: '03',
    title: 'Workshop & Craft Fabrication',
    detail:
      'Every mortise, tenon, welded steel trestle, and hand-rubbed wax coat is executed in-house with workshop and showroom presence in Sandbaai and Hermanus, with progress milestones shared directly with you.',
  },
  {
    step: '04',
    title: 'White-Glove Delivery & Installation',
    detail:
      'Free collection at 22 Long St, Victoria Square in Hermanus, or insured white-glove installation across the Overberg, Cape Town Winelands, and nationwide courier crating across South Africa.',
  },
];

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy (POPIA Compliance)',
    updated: 'Effective 2026 · Protection of Personal Information Act (POPIA)',
    sections: [
      {
        heading: '1. Responsible Party & Contact',
        body: "Eaton's Guys of Design (operating as Eaton's Creative Studio), located at 22 Long St, Victoria Square, Hermanus, 7200 (with workshop and showroom presence in Sandbaai), respects your constitutional right to privacy in full accordance with the South African Protection of Personal Information Act, 4 of 2013 (POPIA).",
      },
      {
        heading: '2. Information We Collect',
        body: 'We collect only personal details voluntarily submitted through our studio consultation briefs, order checkout forms, or direct WhatsApp and email correspondence (such as your name, telephone number, email address, delivery address, and project specifications).',
      },
      {
        heading: '3. Purpose & Retention',
        body: 'Your information is used strictly to prepare bespoke design quotes, coordinate workshop fabrication, arrange courier or white-glove delivery, and issue statutory invoices. We never sell, rent, or distribute client records to third-party marketing lists.',
      },
      {
        heading: '4. Your Rights Under POPIA',
        body: 'You may request access to, correction of, or deletion of your personal information held by our studio at any time by writing to chriseaton344@gmail.com or calling +27 71 448 2218 / +27 73 885 7402.',
      },
    ],
  },
  returns: {
    title: 'Returns & Bespoke Commission Policy',
    updated: 'Studio Terms · Consumer Protection Act (CPA) Aligned',
    sections: [
      {
        heading: '1. Ready-Made Showroom Pieces',
        body: 'Existing showroom pieces purchased without customization may be inspected at 22 Long St, Victoria Square, Hermanus prior to dispatch. Should an uncustomized showroom piece arrive damaged in transit or materially differ from its agreed specification, notify us within 7 calendar days for repair, replacement, or refund.',
      },
      {
        heading: '2. Bespoke Commissions & Custom Sizes',
        body: 'Custom-built furniture, tailored upholstery, architectural metalwork, and pieces fabricated to client dimensions require a 50% studio deposit upon timber and drawing sign-off, with the 50% balance payable prior to dispatch or installation. Custom commissions cannot be cancelled once workshop timber milling has commenced.',
      },
      {
        heading: '3. Natural Timber & Reclaimed Character',
        body: 'Reclaimed Cape church beams, Oregon Pine, and 400-year-old sandblasted driftwood exhibit organic knots, historic mortise marks, patina variation, and subtle seasonal movement. These authentic characteristics testify to genuine provenance and do not constitute defects.',
      },
      {
        heading: '4. Collection & Delivery',
        body: 'Showroom collection at 22 Long St, Victoria Square, Hermanus is complimentary during trading hours. White-glove Overberg, Cape Town, and nationwide crated courier transport are quoted transparently per piece dimensions.',
      },
    ],
  },
  cookies: {
    title: 'Cookie & Local Storage Policy',
    updated: 'Studio Browser Preferences',
    sections: [
      {
        heading: '1. Strictly Necessary Studio Storage',
        body: "This website uses minimal browser localStorage strictly to preserve your Shopping Bag, studio catalogue records, orders, and your POPIA cookie acknowledgement across page refreshes. No invasive advertising trackers or third-party behavioral ad pixels are installed.",
      },
      {
        heading: '2. Managing Preferences',
        body: 'You may clear your browser storage at any time via your browser settings. Clearing local storage will reset your current Shopping Bag and local demo data.',
      },
    ],
  },
} as const;

export function formatZar(amount: number, symbol = 'R'): string {
  return `${symbol}${amount.toLocaleString('en-ZA')}`;
}
