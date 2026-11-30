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
  heroAtelier: '/src/assets/images/hero_eatons_atelier_1795961194333.jpg',
  churchTimberTable: '/src/assets/images/table_church_timber_1795961194088.jpg',
  driftwoodMonolith: '/src/assets/images/sculpture_driftwood_monolith_1795961195359.jpg',
  forgedChandelier: '/src/assets/images/chandelier_forged_brass_1795961196309.jpg',
  ashKitchenIsland: '/src/assets/images/kitchen_island_ash_1795961195172.jpg',
  craftsmanWorkshop: '/src/assets/images/studio_craftsman_workshop_1795961196682.jpg',
} as const;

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
  streetAddress: '98 Bergsig Street, Sandbaai Industria',
  cityPostal: 'Hermanus, 7200, Western Cape, South Africa',
  phoneDisplay: '071 448 2218',
  whatsappUrl: 'https://wa.me/27714482218',
  chrisEmail: 'chris@eatonsguysofdesign.co.za',
  bradEmail: 'brad@eatonsguysofdesign.co.za',
  facebookUrl:
    "https://www.facebook.com/search/top?q=Eaton%27s%20Guys%20of%20Design%20Hermanus",
  bobShopUrl: 'https://www.bobshop.co.za/',
  hours: [
    { day: 'Monday – Friday', time: '08:00 – 17:00' },
    { day: 'Saturday & Public Holidays', time: '08:00 – 15:00' },
    { day: 'Sunday', time: 'Closed' },
  ],
} as const;

export const STUDIO_DISCIPLINES: Discipline[] = [
  {
    number: '01',
    title: 'Bespoke Furniture & Carpentry',
    subtitle: 'Architectural Joinery Built to Exact Room Proportions',
    leadArtisan: 'Chris Eaton · Sandbaai Workshop',
    description:
      'Solid French and American Oak, American Ash, and reclaimed Oregon Pine crafted into heirloom dining tables, kitchen islands, consoles, and architectural cabinetry built strictly to your spatial tolerances.',
    materialsAndScope: [
      'Solid Oak, American Ash & Oregon Pine',
      'Custom Kitchen Islands & Dining Tables',
      'Traditional Mortise & Tenon Joinery',
    ],
    targetCategory: 'Bespoke Furniture',
    imageSrc: STUDIO_IMAGES.churchTimberTable,
  },
  {
    number: '02',
    title: 'Antique Reinvention & Upcycling',
    subtitle: 'Restoring & Reimagining Heirlooms With Contemporary Poise',
    leadArtisan: 'Chris Eaton · Restoration Bench',
    description:
      'Client heirlooms, historic Cape stinkwood frames, and architectural salvage are stripped back, structurally reinforced, and reimagined with modern proportions, forged hardware, and natural finishes.',
    materialsAndScope: [
      'Historic Timber Stabilization',
      'Heirloom Structural Re-engineering',
      'Raw Wax, Oil & Belgian Linen Pairings',
    ],
    targetCategory: 'Restored & Reinvented Antiques',
    imageSrc: STUDIO_IMAGES.craftsmanWorkshop,
  },
  {
    number: '03',
    title: 'Sculpture, Chandeliers & Roof Art',
    subtitle: '400-Year-Old Sandblasted Driftwood & Statement Lighting',
    leadArtisan: 'Chris Eaton · Gallery & Forge',
    description:
      'One-of-a-kind natural wood sculptures carved by wind and tide—including rare 400-year-old sandblasted coastal driftwood mounted on hand-forged plinths—alongside monumental ring chandeliers and architectural roof art.',
    materialsAndScope: [
      '400-Year-Old Sandblasted Driftwood',
      'Double-Volume Ring Chandeliers',
      'Bespoke Exterior Roof & Courtyard Art',
    ],
    targetCategory: 'Sculpture & Driftwood',
    imageSrc: STUDIO_IMAGES.driftwoodMonolith,
  },
  {
    number: '04',
    title: 'Custom Metalwork & Forged Hardware',
    subtitle: 'Architectural Iron, Burnished Brass & Bespoke Signage',
    leadArtisan: 'Sandbaai Forge & Metal Bench',
    description:
      'Hand-forged furniture pulls, trestle bases, fireplace screens, hearth tool sets, custom house numbers, and estate plaques engineered to weather gracefully in coastal Overberg air.',
    materialsAndScope: [
      'Blackened Mild Steel Trestles',
      'Hand-Hammered Burnished Brass Pulls',
      'Fireplace Covers & Architectural Plaques',
    ],
    targetCategory: 'Forged Metalwork',
    imageSrc: STUDIO_IMAGES.forgedChandelier,
  },
  {
    number: '05',
    title: 'Upholstery & Soft Furnishings',
    subtitle: 'Tailored Coastal Textiles & High-Density Foam Craft',
    leadArtisan: 'Eaton’s Soft Studio · Hermanus',
    description:
      'Complete re-upholstery, tailored natural linen curtaining, window-seat cushions, and precision cut-to-size high-density architectural foam specified for residential and boutique hospitality interiors.',
    materialsAndScope: [
      'Belgian Linen & Textured Bouclé',
      'Cut-to-Size High-Density Foam',
      'Custom Architectural Curtaining',
    ],
    targetCategory: 'Upholstery',
    imageSrc: STUDIO_IMAGES.heroAtelier,
  },
  {
    number: '06',
    title: 'Architectural Concept Design (BBG)',
    subtitle: '3D Visualisation, Spatial Planning & Project Management',
    leadArtisan: 'Brad Greeff · BBG Architectural Design',
    description:
      'Led by principal architectural designer Brad Greeff—featured on Top Billing for his Cape Town container home architecture—delivering 3D visualisations, structural coordination, and turnkey residential or hospitality execution.',
    materialsAndScope: [
      '3D Spatial & Material Visualisations',
      'Container & Sustainable Architecture',
      'Turnkey Site & Engineering Management',
    ],
    targetCategory: 'All Pieces',
    imageSrc: STUDIO_IMAGES.ashKitchenIsland,
  },
];

export const INITIAL_CATALOGUE: Product[] = [
  {
    id: 'reclaimed-church-banquet-table',
    sku: 'EGD-TBL-01',
    title: 'Reclaimed Church Timber Banquet Table',
    category: 'Bespoke Furniture',
    medium: 'Reclaimed Wood',
    condition: 'One-of-a-Kind',
    availability: 'In Showroom',
    stockStatus: 'In Stock',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 18500,
    compareAtZar: 21000,
    depositNote: '50% deposit option for custom lengths',
    dimensions: '2400mm × 1000mm × 760mm',
    materialsSummary: 'Historic Cape church beams · Blackened steel trestle',
    finishSpec: 'Hand-brushed matte beeswax seal over raw seasoned grain',
    shortSummary:
      'Monumental 8–10 seater banquet table milled from century-old Western Cape chapel roof beams.',
    provenanceStory:
      'Milled from structural roof beams salvaged from a century-old Western Cape chapel. Each plank retains authentic mortise scars and hand-hewn saw marks, stabilized with concealed steel dovetail battens and anchored onto a forged trestle base fabricated in our Sandbaai workshop.',
    images: [STUDIO_IMAGES.churchTimberTable],
    imageSrc: STUDIO_IMAGES.churchTimberTable,
    imageAlt:
      'Reclaimed Church Timber Banquet Table in sunlit limestone showroom',
    featuredOnHome: true,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: 'Available for immediate collection or delivery',
  },
  {
    id: 'driftwood-monolith-sculpture',
    sku: 'EGD-SCL-02',
    title: '400-Year-Old Sandblasted Driftwood Monolith Sculpture',
    category: 'Sculpture & Driftwood',
    medium: 'Reclaimed Wood',
    condition: 'One-of-a-Kind',
    availability: 'One-of-a-Kind',
    stockStatus: 'In Stock',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 12800,
    dimensions: '1450mm H × 620mm W × 420mm D',
    materialsSummary: '400-year coastal driftwood · Forged blackened iron plinth',
    finishSpec: 'Fine garnet-sandblasted surface with raw UV mineral oil',
    shortSummary:
      'Singular coastal driftwood monolith recovered from Overberg shores and mounted on forged steel.',
    provenanceStory:
      'Recovered along the rugged Overberg coastline and patiently dried for over two years in our Sandbaai yard. Gently sandblasted to reveal dense heartwood striations formed over four centuries, then cantilevered onto a solid 12mm blackened steel plinth.',
    images: [STUDIO_IMAGES.driftwoodMonolith],
    imageSrc: STUDIO_IMAGES.driftwoodMonolith,
    imageAlt:
      'Vertical 400-year-old sandblasted driftwood monolith on forged iron plinth',
    featuredOnHome: true,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: 'Singular museum piece — ready in showroom',
  },
  {
    id: 'forged-brass-ring-chandelier',
    sku: 'EGD-LGT-03',
    title: 'Hand-Forged Brass & Wrought Iron Ring Chandelier',
    category: 'Chandeliers & Lighting',
    medium: 'Forged Brass & Iron',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 4,
    publishStatus: 'Published',
    priceZar: 9400,
    depositNote: '50% studio deposit on order confirmation',
    dimensions: '1100mm Ø × 850mm Drop (Adjustable)',
    materialsSummary: 'Hammered wrought iron · Burnished solid brass straps',
    finishSpec: 'Hot-waxed dark iron patina with hand-riveted brass joinery',
    shortSummary:
      'Architectural ring chandelier hand-rolled and riveted in our Sandbaai metal forge.',
    provenanceStory:
      'Rolled and hot-riveted by hand for double-volume coastal living spaces and dining rooms. Features solid brass collar straps, warm dimmable filament holders, and custom chain drop lengths tailored to your ceiling pitch.',
    images: [STUDIO_IMAGES.forgedChandelier],
    imageSrc: STUDIO_IMAGES.forgedChandelier,
    imageAlt:
      'Hand-Forged Brass and Wrought Iron Ring Chandelier in double-volume room',
    featuredOnHome: true,
    verifiedOnBobShop: false,
    leadTime: '4–5 weeks fabrication in Sandbaai',
  },
  {
    id: 'american-ash-kitchen-island',
    sku: 'EGD-KIT-04',
    title: 'Bespoke American Ash & Brass Kitchen Island',
    category: 'Bespoke Furniture',
    medium: 'American Ash',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 3,
    publishStatus: 'Published',
    priceZar: 24500,
    depositNote: '50% deposit upon BBG drawing sign-off',
    dimensions: '2200mm × 950mm × 900mm',
    materialsSummary: 'Solid American Ash · Custom forged brass cabinet pulls',
    finishSpec:
      'Food-safe cold-pressed tung oil top with satin cabinet lacquer',
    shortSummary:
      'Architectural centrepiece kitchen island crafted in solid American Ash with forged brass pulls.',
    provenanceStory:
      'Architectural centrepiece cabinetry combining thick end-edge American Ash worktops with deep dovetailed drawers and soft-close brass hardware forged specifically for each commission. Built to integrate seamlessly into Brad Greeff’s spatial kitchen layouts.',
    images: [STUDIO_IMAGES.ashKitchenIsland],
    imageSrc: STUDIO_IMAGES.ashKitchenIsland,
    imageAlt:
      'Bespoke Solid American Ash Kitchen Island with forged brass pulls',
    featuredOnHome: true,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: '6–8 weeks tailored workshop build',
  },
  {
    id: 'cape-colonial-armchair',
    sku: 'EGD-ANT-05',
    title: 'Reinvented Cape Colonial Armchair in Raw Linen',
    category: 'Restored & Reinvented Antiques',
    medium: 'Oak',
    condition: 'Restored Vintage',
    availability: 'In Showroom',
    stockStatus: 'In Stock',
    stockQty: 2,
    publishStatus: 'Published',
    priceZar: 7200,
    dimensions: '780mm W × 820mm D × 880mm H',
    materialsSummary:
      'Restored heritage timber frame · High-density foam & Belgian linen',
    finishSpec:
      'Natural hand-rubbed shellac & wax timber with undyed oatmeal linen',
    shortSummary:
      'Restored early Cape timber armchair reupholstered in high-density foam and Belgian flax linen.',
    provenanceStory:
      'An early Cape vernacular frame rescued and structurally re-pegged in our restoration bay. Re-sprung with high-density architectural foam and tailored in heavyweight Belgian flax linen with hand-stitched piping.',
    images: [],
    plateKey: 'armchair_elevation',
    imageAlt:
      'Architectural measured elevation drawing of Reinvented Cape Colonial Armchair',
    featuredOnHome: false,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: 'Available now in Sandbaai showroom',
  },
  {
    id: 'forged-fireplace-screen',
    sku: 'EGD-MTL-06',
    title: 'Forged Iron Fireplace Screen & Hearth Tool Set',
    category: 'Forged Metalwork',
    medium: 'Forged Brass & Iron',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 5,
    publishStatus: 'Published',
    priceZar: 5600,
    dimensions: '950mm W × 750mm H',
    materialsSummary:
      'Hand-forged mild steel · Solid brass rivets & fine mesh',
    finishSpec:
      'Graphite heat-cured iron finish with burnished brass accents',
    shortSummary:
      'Heavy-gauge forged hearth screen with brass corner rivets and matching 3-piece tool stand.',
    provenanceStory:
      'Designed for open-hearth Hermanus winter evenings. Heavy-gauge hand-drawn steel framing riveted in solid brass, paired with a matching three-piece forged poker, shovel, and ash brush set on a weighted hearth stand.',
    images: [],
    plateKey: 'fireplace_elevation',
    imageAlt:
      'Architectural measured elevation drawing of Forged Iron Fireplace Screen and Hearth Tools',
    featuredOnHome: false,
    verifiedOnBobShop: false,
    leadTime: '3–4 weeks custom sizing available',
  },
  {
    id: 'oregon-pine-console',
    sku: 'EGD-TBL-07',
    title: 'Oregon Pine Live-Edge Hallway Console',
    category: 'Bespoke Furniture',
    medium: 'Oregon Pine',
    condition: 'One-of-a-Kind',
    availability: 'In Showroom',
    stockStatus: 'In Stock',
    stockQty: 1,
    publishStatus: 'Published',
    priceZar: 8900,
    dimensions: '1600mm × 420mm × 800mm',
    materialsSummary:
      'Reclaimed Oregon Pine · Architectural through-mortise joinery',
    finishSpec: 'Warm honeyed oil finish preserving live-edge bark contours',
    shortSummary:
      'Slender hallway console milled from aged Oregon Pine beams with wedged through-tenons.',
    provenanceStory:
      'Cut from aged structural Oregon Pine beams featuring tight vertical growth rings and a tactile natural front edge. Wedged through-tenons lock the apron and splayed legs together without visible metal fasteners.',
    images: [],
    plateKey: 'console_elevation',
    imageAlt:
      'Architectural measured elevation drawing of Oregon Pine Live-Edge Hallway Console',
    featuredOnHome: false,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: 'In showroom — ready for collection or dispatch',
  },
  {
    id: 'forged-estate-plaque',
    sku: 'EGD-MTL-08',
    title: 'Custom Forged Architectural House Number & Estate Plaque',
    category: 'Forged Metalwork',
    medium: 'Forged Brass & Iron',
    condition: 'Made to Order',
    availability: 'Made to Order',
    stockStatus: 'Made to Order',
    stockQty: 12,
    publishStatus: 'Published',
    priceZar: 1850,
    dimensions: '450mm × 220mm × 6mm',
    materialsSummary:
      'Weather-sealed forged iron · Raised burnished brass numerals',
    finishSpec:
      'Marine-grade coastal clear coat engineered for sea-spray exposure',
    shortSummary:
      'Hand-textured forged steel plaque with raised burnished brass numerals sealed for coastal air.',
    provenanceStory:
      'Hand-textured steel backplate paired with raised solid brass numerals cut and brushed to order for coastal homes, wine estates, and architectural gates across the Overberg and Cape Town.',
    images: [],
    plateKey: 'plaque_elevation',
    imageAlt:
      'Architectural measured drawing of Custom Forged Architectural House Number Plaque',
    featuredOnHome: false,
    verifiedOnBobShop: true,
    bobShopUrl: 'https://www.bobshop.co.za/',
    leadTime: '2–3 weeks custom lettering & numbering',
  },
];

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  storeName: "Eaton's Guys of Design",
  tradingAlias: "Eaton's Creative Studio",
  showroomAddress: '98 Bergsig Street, Sandbaai Industria, Hermanus, 7200',
  tradingHoursSummary:
    'Mon–Fri 08:00–17:00 · Sat & Public Holidays 08:00–15:00 · Sun Closed',
  currencySymbol: 'R',
  vatMode: 'VAT Inclusive',
  vatNote:
    'All showroom prices listed in ZAR. Custom furniture commissions require a 50% workshop deposit on drawing sign-off.',
  freePickupLabel: 'Hermanus Showroom Pickup (98 Bergsig St, Sandbaai)',
  overbergDeliveryZar: 650,
  capeTownDeliveryZar: 950,
  nationalDeliveryZar: 1850,
  payfastMerchantLabel: "PayFast Instant Payment (Eaton's Creative Studio)",
  yocoMerchantLabel: "Yoco Card & Tap Gateway (Hermanus Showroom)",
  eftBankInstructions:
    "FNB / Capitec Business · Account: Eaton's Guys of Design (Pty) Ltd · Branch: Hermanus · Use Order ID as reference and email POP to chris@eatonsguysofdesign.co.za.",
  cashDepositInstructions:
    'Pay 50% studio deposit in-person at 98 Bergsig Street, Sandbaai Industria via card or cash upon timber inspection.',
  bobShopStoreUrl: 'https://www.bobshop.co.za/',
  bobShopDefaultSync: true,
  webhookEndpoint: '',
  adminPinEnabled: false,
  adminPinCode: '2001',
};

export const INITIAL_RECIPIENTS: RecipientEmail[] = [
  {
    id: 'rec-chris',
    name: 'Chris Eaton',
    role: 'Master Craftsman · Showroom & Commissions',
    email: 'chris@eatonsguysofdesign.co.za',
    enabled: true,
  },
  {
    id: 'rec-brad',
    name: 'Brad Greeff',
    role: 'Principal Architectural Designer · BBG Design',
    email: 'brad@eatonsguysofdesign.co.za',
    enabled: true,
  },
  {
    id: 'rec-accounts',
    name: 'Sandbaai Studio Accounts',
    role: 'EFT Verification & Dispatch',
    email: 'accounts@eatonsguysofdesign.co.za',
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
    shippingAddress: 'Hermanus Showroom Pickup (98 Bergsig St, Sandbaai)',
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
    internalNotes: 'Plaque numerals set to "14". Brass rivets polished.',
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
    routedToEmails: ['chris@eatonsguysofdesign.co.za'],
    routedCcEmails: ['brad@eatonsguysofdesign.co.za'],
    resolvedSubject: '[Order EGD-1042] Jean-Denis Sacre · R11,250',
    payloadSummary:
      'Yoco deposit received for Ring Chandelier + Custom Forged Plaque (Pickup at 98 Bergsig St).',
    payloadDetails: {
      OrderID: 'EGD-1042',
      Payment: 'Yoco (Deposit Received)',
      Fulfillment: 'Showroom Pickup — Sandbaai',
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
    routedToEmails: ['brad@eatonsguysofdesign.co.za'],
    routedCcEmails: ['chris@eatonsguysofdesign.co.za'],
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
      'Meet Chris Eaton and Brad Greeff at 98 Bergsig Street in Sandbaai Industria—or invite us onto your site in Hermanus, the Overberg, or Cape Town—to evaluate room light, architectural lines, and functional scale.',
  },
  {
    step: '02',
    title: '3D Visualisation & Timber Selection',
    detail:
      'Select exact slabs of reclaimed church beam, French Oak, American Ash, or 400-year-old driftwood alongside forged brass hardware samples and BBG 3D spatial drawings before a single cut is made.',
  },
  {
    step: '03',
    title: 'Sandbaai Workshop Fabrication',
    detail:
      'Every mortise, tenon, welded steel trestle, and hand-rubbed wax coat is executed in-house at our Hermanus workshop with progress milestones shared directly with you.',
  },
  {
    step: '04',
    title: 'White-Glove Delivery & Installation',
    detail:
      'Free collection at our Sandbaai showroom, or insured white-glove installation across the Overberg, Cape Town Winelands, and nationwide courier crating across South Africa.',
  },
];

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy (POPIA Compliance)',
    updated: 'Effective 2026 · Protection of Personal Information Act (POPIA)',
    sections: [
      {
        heading: '1. Responsible Party & Contact',
        body: "Eaton's Guys of Design (operating as Eaton's Creative Studio), located at 98 Bergsig Street, Sandbaai Industria, Hermanus, 7200, respects your constitutional right to privacy in full accordance with the South African Protection of Personal Information Act, 4 of 2013 (POPIA).",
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
        body: 'You may request access to, correction of, or deletion of your personal information held by our studio at any time by writing to chris@eatonsguysofdesign.co.za or calling 071 448 2218.',
      },
    ],
  },
  returns: {
    title: 'Returns & Bespoke Commission Policy',
    updated: 'Studio Terms · Consumer Protection Act (CPA) Aligned',
    sections: [
      {
        heading: '1. Ready-Made Showroom Pieces',
        body: 'Existing showroom pieces purchased without customization may be inspected at 98 Bergsig Street prior to dispatch. Should an uncustomized showroom piece arrive damaged in transit or materially differ from its agreed specification, notify us within 7 calendar days for repair, replacement, or refund.',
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
        body: 'Showroom collection in Sandbaai Industria is complimentary during trading hours. White-glove Overberg, Cape Town, and nationwide crated courier transport are quoted transparently per piece dimensions.',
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
