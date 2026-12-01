import { ProductCategory } from '../types';

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategorySeoProfile {
  slug: string;
  categoryName: ProductCategory;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  heroKicker: string;
  heroHeadline: string;
  heroSubheading: string;
  editorialNarrative: string;
  craftPillars: { title: string; detail: string }[];
  timbersAndMaterials: string[];
  localServiceNote: string;
  faqs: CategoryFaq[];
}

export const CATEGORY_SEO_PROFILES: CategorySeoProfile[] = [
  {
    slug: 'bespoke-furniture',
    categoryName: 'Bespoke Furniture',
    seoTitle: 'Bespoke Rustic Furniture Hermanus | Eaton’s Guys of Design',
    metaDescription:
      'Custom rustic dining tables, American Ash kitchen islands, and reclaimed timber consoles handcrafted in Hermanus & Sandbaai with South Africa-wide delivery.',
    keywords: [
      'bespoke furniture Hermanus',
      'rustic wooden furniture South Africa',
      'custom solid wood dining tables Western Cape',
      'reclaimed church timber banquet table',
      'American Ash kitchen island Hermanus',
      'Oregon Pine live-edge console Overberg',
    ],
    heroKicker: 'Solid & Reclaimed Timber · Hermanus & Sandbaai Workshop',
    heroHeadline: 'Bespoke Rustic & Architectural Solid-Timber Furniture',
    heroSubheading:
      'One-of-a-kind banquet tables, kitchen islands, carved hardwood tables, and raw coastal pine cabinetry milled to your room tolerances.',
    editorialNarrative:
      'Built from century-old salvaged Cape church beams, seasoned American Ash, European Oak, and knot-rich Oregon Pine, every Eaton’s furniture piece balances weathered rustic patina with crisp architectural proportions. Designed under one roof by Chris Eaton and Brad Greeff for coastal Hermanus estates, Winelands homesteads, and Cape Town residences.',
    craftPillars: [
      {
        title: 'Reclaimed Heritage Timbers',
        detail:
          'Salvaged chapel roof beams and historic Oregon Pine planks kiln-stabilized and hand-rubbed with raw beeswax.',
      },
      {
        title: 'Forged & Welded Structural Bases',
        detail:
          'Paired with blackened mild-steel trestles and square-tube frames welded and finished in our Sandbaai metal bay.',
      },
      {
        title: 'Tailored to Architectural Plans',
        detail:
          'Custom lengths from 1200mm apartment consoles to 3600mm coastal banquet tables coordinated with BBG 3D layouts.',
      },
    ],
    timbersAndMaterials: [
      'Reclaimed Cape Church Beams',
      'French & American Oak',
      'Solid American Ash',
      'Kiln-Dried Oregon Pine',
      'Blackened Mild Steel & Forged Brass',
    ],
    localServiceNote:
      'Inspect slabs in person at 22 Long St, Victoria Square, Hermanus, with workshop fabrication in Sandbaai and insured delivery across the Overberg, Cape Town, and South Africa.',
    faqs: [
      {
        question:
          'Can I commission bespoke rustic furniture to custom dimensions in Hermanus?',
        answer:
          'Yes. Almost every table, kitchen island, and console can be built to your exact millimeter length, width, and height tolerances at our Hermanus and Sandbaai workshop.',
      },
      {
        question:
          'Do you deliver solid wood bespoke furniture outside the Overberg?',
        answer:
          'Yes. Alongside complimentary pickup at 22 Long St, Victoria Square in Hermanus, we offer white-glove delivery across the Overberg and Cape Town plus custom timber-crated national courier across South Africa.',
      },
      {
        question:
          'What finishes protect your rustic and reclaimed timber tops?',
        answer:
          'We finish tops with cold-pressed food-safe tung oil, hand-rubbed natural wax, or matte architectural sealers tailored for coastal Hermanus humidity.',
      },
    ],
  },
  {
    slug: 'restored-antiques',
    categoryName: 'Restored & Reinvented Antiques',
    seoTitle: 'Restored & Reinvented Antiques SA | Eaton’s Hermanus',
    metaDescription:
      'Heirloom furniture restoration, Cape stinkwood reinvention, and bespoke rustic timber upcycling in Hermanus, Western Cape. Nationwide courier delivery.',
    keywords: [
      'antique furniture restoration Hermanus',
      'reinvented Cape antiques South Africa',
      'heirloom furniture upcycling Western Cape',
      'restored stinkwood chairs Overberg',
      'rustic antique reinvention Chris Eaton',
    ],
    heroKicker: 'Heritage Preservation · Sustainable Luxury Craft',
    heroHeadline: 'Restored & Reinvented South African Antiques',
    heroSubheading:
      'Giving 19th-century Cape stinkwood, blackwood, and architectural salvage a bold second life for modern interiors.',
    editorialNarrative:
      'We reject disposable flat-pack culture. In our Hermanus restoration bench, Chris Eaton stabilizes loose mortise-and-tenon heirloom frames, gently removes dated varnish to reveal honest timber grain, and reimagines classic silhouettes in undyed Belgian linen, velvet, and hand-forged hardware.',
    craftPillars: [
      {
        title: 'Structural Re-Pegging & Stabilization',
        detail:
          'Authentic traditional wood joinery repairs that restore multi-generational strength without erasing historic tool marks.',
      },
      {
        title: 'Raw Patina & Wax Finishes',
        detail:
          'Heavy orange lacquers are stripped back to celebrate natural Cape stinkwood, Oregon pine, and aged oak warmth.',
      },
      {
        title: 'Client Heirloom Commissions',
        detail:
          'Bring family pieces to Victoria Square or send photographs via WhatsApp for a tailored restoration & reinvention quote.',
      },
    ],
    timbersAndMaterials: [
      'Antique Cape Stinkwood & Yellowwood',
      'Historic Oregon Pine',
      'Undyed Belgian Flax Linen',
      'High-Density Architectural Foam',
    ],
    localServiceNote:
      'Collection and drop-off assessments available across Hermanus, Onrus, Stanford, Somerset West, and Greater Cape Town.',
    faqs: [
      {
        question:
          'Do you restore family heirlooms supplied by clients in South Africa?',
        answer:
          'Yes. Clients across Hermanus, the Overberg, and Cape Town regularly bring cherished dining chairs, sideboards, and armchairs for structural restoration and contemporary reupholstery.',
      },
      {
        question:
          'How do you preserve the rustic patina of antique furniture?',
        answer:
          'Rather than over-sanding historic timber flat, we carefully lift failed coatings and seal seasoned pores with natural shellac and beeswax.',
      },
      {
        question:
          'Are your showroom restored antiques strictly one-of-a-kind?',
        answer:
          'Yes, every reinvented antique piece in our Hermanus gallery is an authentic singular find.',
      },
    ],
  },
  {
    slug: 'driftwood-sculpture',
    categoryName: 'Sculpture & Driftwood',
    seoTitle: '400-Year Driftwood Sculptures Hermanus | Eaton’s Studio',
    metaDescription:
      'Exclusive 400-year-old sandblasted coastal driftwood sculptures mounted on forged iron plinths. Museum-grade natural art crafted in Hermanus, SA.',
    keywords: [
      'driftwood sculpture South Africa',
      '400 year old driftwood Hermanus',
      'coastal wood sculpture Overberg',
      'bespoke timber monolith Cape Town',
      'organic wood art forged steel plinth',
    ],
    heroKicker: 'Overberg Coastal Provenance · Singular Artworks',
    heroHeadline: '400-Year-Old Driftwood Monoliths & Timber Sculpture',
    heroSubheading:
      'Weathered by centuries of Atlantic tide and wind, fine-sandblasted in Sandbaai, and cantilevered onto hand-forged blackened iron.',
    editorialNarrative:
      'Each sculptural monolith begins as an ancient fallen hardwood root or trunk recovered along rugged Western Cape and Overberg shorelines. After two years of patient air seasoning, Chris Eaton sandblasts away soft outer pulp to expose dense, rhythmic heartwood grain before balancing the work on solid 12mm forged steel plinths.',
    craftPillars: [
      {
        title: 'Centuries-Old Natural Patina',
        detail:
          'Dense gnarled grain sculpted by wind, salt, and sandblasting—impossible to replicate mechanically.',
      },
      {
        title: 'Museum-Grade Steel Plinths',
        detail:
          'Custom hand-welded blackened iron bases engineered to anchor monumental forms cleanly in double-volume foyers.',
      },
      {
        title: 'Certified Singular Editions',
        detail:
          'Every driftwood monolith is strictly one-of-a-kind and accompanied by studio provenance notes.',
      },
    ],
    timbersAndMaterials: [
      '400-Year-Old Coastal Driftwood',
      'Garnet-Sandblasted Heartwood',
      'Solid 12mm Forged Mild Steel',
      'Raw UV Mineral Oil Seal',
    ],
    localServiceNote:
      'View our current sculptural editions at 22 Long St, Victoria Square, Hermanus, or arrange crated courier transport to Johannesburg, Pretoria, Durban, and Cape Town.',
    faqs: [
      {
        question:
          'How old is the driftwood used in Eaton’s Guys of Design sculptures?',
        answer:
          'Many of our dense coastal hardwood monoliths exhibit centuries of growth rings and ocean weathering estimated at 300–400+ years, dried for over two years before mounting.',
      },
      {
        question:
          'Can driftwood sculptures stand outdoors on a coastal stoep or courtyard?',
        answer:
          'They thrive best in covered coastal verandas, foyers, and double-volume galleries. For fully exposed garden installations, we apply marine-grade steel primers and breathable timber oils.',
      },
      {
        question: 'Can you source a sculptural piece for a specific niche?',
        answer:
          'Yes—share your niche or foyer dimensions via our Consultation page and Brad and Chris will curate unmounted driftwood forms from our Sandbaai yard.',
      },
    ],
  },
  {
    slug: 'chandeliers-lighting',
    categoryName: 'Chandeliers & Lighting',
    seoTitle: 'Hand-Forged Chandeliers & Lighting SA | Eaton’s Design',
    metaDescription:
      'Bespoke forged brass & wrought iron ring chandeliers and rustic coastal statement lighting crafted in Hermanus for South African luxury homes.',
    keywords: [
      'forged iron chandelier South Africa',
      'custom brass ring chandelier Hermanus',
      'double volume lighting Western Cape',
      'rustic bespoke chandelier Cape Town',
      'handmade wrought iron light fixtures SA',
    ],
    heroKicker: 'Hand-Rolled Wrought Iron · Burnished Solid Brass',
    heroHeadline: 'Bespoke Forged Chandeliers & Architectural Lighting',
    heroSubheading:
      'Double-volume ring chandeliers and coastal pendant statements hot-riveted in our Hermanus & Sandbaai forge.',
    editorialNarrative:
      'Mass-produced lighting rarely matches the scale of South African vaulted trusses and timber dining rooms. Our metal bench rolls, hammers, and hot-rivets heavy wrought-iron bands accented with hand-worked solid brass straps, specifying bespoke drop heights for pitches from 2.7m ceilings to 6m double-volume foyers.',
    craftPillars: [
      {
        title: 'Custom Ring Diameters & Drops',
        detail:
          'Made to order from 850mm dining pendants up to dramatic multi-tier 1800mm atrium installations.',
      },
      {
        title: 'Hot-Waxed Iron & Living Brass',
        detail:
          'Hand-patinated metals engineered to age gracefully in coastal Overberg salt air without flaking chrome.',
      },
      {
        title: 'Warm Dimmable Architectural Glow',
        detail:
          'Precision-wired with dimmable warm-filament sockets compliant with South African electrical standards.',
      },
    ],
    timbersAndMaterials: [
      'Hammered Wrought Iron',
      'Burnished Solid Brass',
      'Hot-Waxed Patina Ironwork',
      'Reclaimed Timber Beams',
    ],
    localServiceNote:
      'Lighting fixtures are wired and tested in Hermanus with nationwide insulated crating and electrician suspension notes.',
    faqs: [
      {
        question:
          'Can chandelier drop height and diameter be customized for high ceilings?',
        answer:
          'Yes. Share your ceiling height and dining table length and we fabricate bespoke chain drops and ring diameters to suit.',
      },
      {
        question: 'Are Eaton’s chandeliers suitable for Hermanus sea air?',
        answer:
          'Yes. Our hot-waxed wrought iron and solid unlacquered brass age naturally rather than peeling like thin electroplated imports.',
      },
      {
        question: 'What is the workshop lead time for custom chandeliers?',
        answer:
          'Hand-forged lighting typically requires 4–5 weeks in our Hermanus & Sandbaai metal bay.',
      },
    ],
  },
  {
    slug: 'forged-metalwork',
    categoryName: 'Forged Metalwork',
    seoTitle: 'Custom Forged Metalwork & Brass Hardware | Eaton’s Hermanus',
    metaDescription:
      'Bespoke forged steel fireplace screens, handcrafted brass cabinet pulls, estate house plaques, and roof art forged in Hermanus, Western Cape.',
    keywords: [
      'forged metalwork Hermanus',
      'wrought iron fireplace screen South Africa',
      'custom brass house numbers Western Cape',
      'handmade cabinet pulls forged brass',
      'architectural ironwork Overberg',
    ],
    heroKicker: 'Sandbaai Forge & Metal Bench · Architectural Iron & Brass',
    heroHeadline: 'Hand-Forged Architectural Metalwork, Hearths & Plaques',
    heroSubheading:
      'Custom fireplace spark guards, estate house numbers, sculpted roof art, and solid brass hardware forged by hand.',
    editorialNarrative:
      'True rustic and architectural craft shows in the details people touch daily: the weight of a hand-hammered brass drawer pull, the crisp edge of a blackened steel fireplace screen, or a bespoke house number anchoring a limestone entrance gate in Voëlklip or Fernkloof.',
    craftPillars: [
      {
        title: 'Architectural Hardware & Pulls',
        detail:
          'Hand-forged brass and blackened iron cabinet handles forged to exact hole centers for custom joinery.',
      },
      {
        title: 'Hearth Covers & Fireplace Screens',
        detail:
          'Made-to-measure mild steel frames with heavy-gauge woven brass mesh built for wood-burning South African hearths.',
      },
      {
        title: 'Bespoke Estate Signage & Roof Art',
        detail:
          'Weather-resistant house numbers, gate plaques, and coastal wind sculptures tailored to your property.',
      },
    ],
    timbersAndMaterials: [
      'Heavy-Gauge Mild Steel',
      'Hand-Hammered Solid Brass',
      'Heat-Resistant Woven Brass Mesh',
      'Coastal Zinc-Rich Undercoats',
    ],
    localServiceNote:
      'Custom plaques and hearth screens can be measured on site in Hermanus and the Overberg or built from emailed opening dimensions nationwide.',
    faqs: [
      {
        question:
          'How do I specify custom numerals or dimensions for forged estate plaques and hearth screens?',
        answer:
          'Include your desired house numbers, mounting type, or fireplace opening width/height in checkout delivery notes or submit via our Consultation form.',
      },
      {
        question:
          'Do you make forged steel table legs or hardware for other projects?',
        answer:
          'Yes, architects, builders, and private clients commission custom trestle bases, brackets, balustrades, and brass pulls through our Sandbaai forge.',
      },
      {
        question: 'How long do forged metalwork commissions take?',
        answer:
          'Small estate plaques ship within 1–2 weeks; custom hearth screens and architectural balustrades require 3–5 weeks.',
      },
    ],
  },
  {
    slug: 'upholstery',
    categoryName: 'Upholstery',
    seoTitle: 'Bespoke Upholstery & Linen Interiors | Eaton’s Hermanus',
    metaDescription:
      'Luxury custom upholstery, wingback armchairs, Belgian linen curtains, and high-density foam seating crafted in Hermanus for Overberg & Cape homes.',
    keywords: [
      'bespoke upholstery Hermanus',
      'velvet wingback armchairs South Africa',
      'Belgian linen curtains Overberg',
      'custom window seat cushions Western Cape',
      'furniture reupholstery Hermanus',
    ],
    heroKicker: 'Soft Studio · Belgian Flax Linen, Velvet & High-Density Foam',
    heroHeadline: 'Bespoke Upholstery, Accent Seating & Soft Furnishings',
    heroSubheading:
      'Deep button-tufted velvet wingbacks, coastal Belgian linen reupholstery, tailored curtaining, and architectural banquette seating.',
    editorialNarrative:
      'Comfort is structural. Our Hermanus soft studio builds and recovers seating over kiln-dried solid timber frames using multi-layer high-density architectural foams, natural flax linens, crushed velvets, and full-grain leathers designed to outlast trends and anchor coastal lounges.',
    craftPillars: [
      {
        title: 'Architectural High-Density Foams',
        detail:
          'Cut-to-size precision cushioning engineered for supportive longevity in residential lounges and boutique lodges.',
      },
      {
        title: 'Curated Textiles & Natural Flax',
        detail:
          'Wide showroom swatch library featuring Belgian linen, textured bouclé, stain-resilient weaves, and velvets.',
      },
      {
        title: 'Curtaining & Window-Seat Banquettes',
        detail:
          'Site-measured drapery and built-in bay window cushions coordinated alongside Brad Greeff’s interior layouts.',
      },
    ],
    timbersAndMaterials: [
      'Belgian Flax Linen',
      'Plush Textured Velvet & Bouclé',
      'Turned Solid Hardwood Legs',
      'Cut-to-Size High-Density Foam',
    ],
    localServiceNote:
      'Touch fabric books in our Victoria Square showroom or request bespoke reupholstery collection across Hermanus and Cape Town.',
    faqs: [
      {
        question:
          'Can I choose custom fabrics for your wingback armchairs or dining chairs?',
        answer:
          'Yes. Made-to-order and restored seating can be upholstered in your selection from our showroom Belgian linen, velvet, bouclé, or leather libraries.',
      },
      {
        question:
          'Do you make custom banquette cushions and linen curtains for Hermanus homes?',
        answer:
          'Yes. Our soft furnishings bay measures, fabricates, and installs custom window seats, scatter cushions, and floor-to-ceiling linen curtaining.',
      },
      {
        question: 'Can you reupholster my existing sofa or antique chairs?',
        answer:
          'Absolutely. Send a photograph via WhatsApp or our Consultation form for an honest frame inspection and fabric meterage estimate.',
      },
    ],
  },
];

export function getCategorySlug(categoryName: string): string {
  const match = CATEGORY_SEO_PROFILES.find(
    (p) => p.categoryName.toLowerCase() === categoryName.toLowerCase()
  );
  if (match) return match.slug;
  return categoryName
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getCategoryProfileBySlugOrName(
  slugOrName: string
): CategorySeoProfile {
  const normalized = slugOrName.trim().toLowerCase();
  const exact = CATEGORY_SEO_PROFILES.find(
    (p) =>
      p.slug.toLowerCase() === normalized ||
      p.categoryName.toLowerCase() === normalized
  );
  if (exact) return exact;

  const fallbackName = slugOrName
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    slug: getCategorySlug(fallbackName),
    categoryName: fallbackName,
    seoTitle: `${fallbackName} Hermanus | Eaton’s Guys of Design`,
    metaDescription: `Explore handcrafted bespoke & rustic ${fallbackName.toLowerCase()} from Eaton's Guys of Design in Hermanus, Western Cape — delivered across South Africa.`,
    keywords: [
      `${fallbackName} Hermanus`,
      `bespoke ${fallbackName} South Africa`,
      `rustic ${fallbackName} Western Cape`,
      "Eaton's Guys of Design",
    ],
    heroKicker: 'Eaton’s Guys of Design · Hermanus, Western Cape',
    heroHeadline: `${fallbackName} — Handcrafted in Hermanus`,
    heroSubheading:
      'Bespoke rustic joinery, singular materials, and zero-compromise craftsmanship delivered across South Africa.',
    editorialNarrative:
      'Every piece in this curated Hermanus collection is shaped from authentic natural materials—pairing time-honoured joinery with tailored proportions and enduring coastal character.',
    craftPillars: [
      {
        title: 'Authentic Materials',
        detail:
          'Seasoned solid hardwoods, reclaimed architectural timbers, and forged metals.',
      },
      {
        title: 'Custom Proportions',
        detail:
          'Available as ready-to-collect showroom editions or tailored to your architectural brief.',
      },
      {
        title: 'South Africa Delivery',
        detail:
          'Complimentary pickup at 22 Long St, Victoria Square, Hermanus, or insured nationwide courier crating.',
      },
    ],
    timbersAndMaterials: [
      'Solid Oak & American Ash',
      'Reclaimed Oregon Pine',
      'Forged Brass & Blackened Steel',
    ],
    localServiceNote:
      'Available for viewing at 22 Long St, Victoria Square, Hermanus, with workshop fabrication in Sandbaai and delivery across South Africa.',
    faqs: [
      {
        question: `Can pieces in ${fallbackName} be customized?`,
        answer:
          'Yes. Contact Chris Eaton & Brad Greeff to discuss custom dimensions, finishes, or bespoke studio commissions.',
      },
    ],
  };
}
