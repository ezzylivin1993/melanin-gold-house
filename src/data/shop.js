export const METALS = [
  { id: "yellow", label: "Yellow Gold", short: "Yellow", color: "#D9B35F" },
  { id: "white", label: "White Gold", short: "White", color: "#E4E4E0" },
  { id: "rose", label: "Rose Gold", short: "Rose", color: "#D9A18C" },
];

export const LEAD_TIME = "3–4 weeks";

export const PRODUCTS = [];

export const FTC_NOTE =
  "All stones set in this piece are laboratory-grown diamonds, created in a controlled environment with the same chemical, physical, and optical properties as mined diamonds.";

export const MTO_LINE =
  "Made to order in solid gold. Please allow 3–4 weeks for custom stone setting, quality inspection, and insured US delivery.";

const BRACELET_LENGTHS = ['6.5" + 1" Extender (Standard)', '7.0" + 1" Extender'];
const METAL_OPTIONS = METALS.map((m) => m.label);

PRODUCTS.push(
  {
    slug: "constellation-station-bracelet",
    name: "The Constellation Custom Center Laboratory-Grown Diamond Station Bracelet",
    shortName: "The Constellation Station Bracelet",
    category: "Bracelets",
    tier: "Hero Statement",
    price: 795,
    image: "/static/gen_product-constellation-bracelet-996c2b.jpg",
    tagline: "Solid gold. Four colorless laboratory-grown diamonds framing your signature color.",
    description:
      "Minimalist everyday luxury, made personal. The Constellation Station Bracelet features five low-profile, bezel-set laboratory-grown diamonds spaced delicately along a solid gold cable chain. Four crisp, colorless (E–F) outer diamonds frame a single center laboratory-grown diamond in the color of your choice—creating a subtle, balanced focal point that sits flat against the wrist without flipping or snagging.",
    options: { metal: false, stone: false, length: false },
    selects: [
      { id: "metal", label: "Metal", options: METAL_OPTIONS },
      { id: "stone", label: "Center Diamond Color", prefix: "Center diamond: ", options: ["Emerald Green", "Pastel Pink", "Canary Yellow", "Sky Blue", "Champagne", "Colorless White"] },
      { id: "length", label: "Length", options: BRACELET_LENGTHS },
    ],
    facts: [["Gold", "Solid, 14k–24k"], ["Stones", "5 lab-grown diamonds"], ["Setting height", "Max 2.0 mm"]],
    specs: [
      "Metal: Solid gold (approx. 1.6g–1.8g total weight in 14k) with lobster clasp",
      "Stones: 5 round laboratory-grown diamonds (~0.30 ctw total) — 4 colorless outer stones (2.5mm) + 1 fancy-colored center stone (2.5mm–3.0mm)",
      "Setting: Low-profile full bezel cups (max 2.0mm height) with open backs for light return",
      "FTC Disclosure: " + FTC_NOTE,
    ],
    lead: LEAD_TIME,
  },
  {
    slug: "gradient-bar-bracelet",
    name: "The Gradient Fancy-Color Laboratory-Grown Diamond Bar Bracelet",
    shortName: "The Gradient Flush-Set Bar Bracelet",
    category: "Bracelets",
    tier: "Hero Statement",
    price: 695,
    image: "/static/gen_product-gradient-bar-bracelet-109114.jpg",
    tagline: "Sleek, snag-free gold bar flush-set with five gradient laboratory-grown diamonds.",
    description:
      "Designed to move effortlessly with you every day. The Gradient Bar Bracelet features a gently curved solid gold bar engineered to hug the natural contour of your wrist. Flush-set directly into the metal are five fancy-colored laboratory-grown diamonds arranged in a seamless sunset-to-botanical gradient—fading from blush pink to champagne, canary yellow, and mint green. Zero prongs, zero snags, pure understated sparkle.",
    options: { metal: false, stone: false, length: false },
    selects: [
      { id: "metal", label: "Metal", options: METAL_OPTIONS },
      {
        id: "stone", label: "Color Palette", prefix: "Palette: ",
        options: ["Signature Gradient (Pink → Champagne → Yellow → Mint Green)", "All Colorless White", "Custom 5-Stone Sequence (Add Note at Checkout)"],
        hints: { 2: "Please list your five stones in order in the note at checkout." },
      },
      { id: "length", label: "Length", options: BRACELET_LENGTHS },
    ],
    facts: [["Gold", "Solid, 14k–24k"], ["Stones", "5 fancy-color, 2.0 mm"], ["Setting", "Flush-set, snag-free"]],
    specs: [
      "Metal: Solid gold (approx. 1.8g–2.1g total weight in 14k), fine 1.2mm cable chain with lobster clasp",
      "Bar Dimensions: 28mm–30mm long × 3.5mm–4mm wide × 1.8mm–2.0mm thick (curved low-profile fit)",
      "Stones: 5 round fancy-colored laboratory-grown diamonds (2.0mm each, ~0.15 ctw total)",
      "Setting: Completely flush-set (gypsy set) with smooth, snag-free edges",
      "FTC Disclosure: " + FTC_NOTE,
    ],
    lead: LEAD_TIME,
  },
);

export const TIERS = ["Hero Statement", "Core Signature", "Entry Tier"];

const DIAMOND_COLORS = ["Emerald Green", "Pastel Pink", "Canary Yellow", "Sky Blue", "Champagne", "Colorless White"];

const bracelet = ({ slug, name, tier, price, image, tagline, description, facts, specs, metalLabel = "Metal", extra = [] }) => ({
  slug, name, tier, price, image, tagline, description,
  category: "Bracelets",
  options: { metal: false, stone: false, length: false },
  selects: [
    { id: "metal", label: metalLabel, options: METAL_OPTIONS },
    { id: "stone", label: "Diamond Color", prefix: "Diamond: ", options: DIAMOND_COLORS },
    ...extra,
    { id: "length", label: "Length", options: BRACELET_LENGTHS },
  ],
  facts,
  specs: [...specs, "Made to order in solid gold, with a lead time of 3–4 weeks", "FTC Disclosure: " + FTC_NOTE],
  lead: LEAD_TIME,
});

PRODUCTS.push(
  bracelet({
    slug: "micro-tennis-half-bar-bracelet",
    name: "Ultra-Thin Micro-Tennis Half-Bar Bracelet",
    tier: "Hero Statement", price: 725,
    image: "/static/gen_bracelet-tennis-half-bar-f02557.jpg",
    tagline: "A 20mm bar of seven micro-pavé laboratory-grown diamonds.",
    description: "Sleek 20mm straight gold bar set with seven micro-pavé laboratory-grown diamonds for snag-free everyday stacking.",
    facts: [["Gold", "Solid, 14k–24k"], ["Bar", "20 mm straight"], ["Stones", "7 micro-pavé"]],
    specs: ["Metal: Solid gold", "Bar: 20mm straight, ultra-thin profile", "Stones: 7 micro-pavé laboratory-grown diamonds", "Setting: Micro-pavé, smooth and snag-free for everyday stacking"],
  }),
  bracelet({
    slug: "asymmetrical-3-stone-cluster-bracelet",
    name: "Asymmetrical 3-Stone Cluster Bracelet",
    tier: "Core Signature", price: 545,
    image: "/static/gen_bracelet-asymmetric-trio-4a2848.jpg",
    tagline: "Three mixed-cut diamonds, placed just off-center.",
    description: "Mixed-cut trio of bezel-set laboratory-grown diamonds placed slightly off-center on a fine gold chain.",
    facts: [["Gold", "Solid, 14k–24k"], ["Stones", "3 mixed-cut"], ["Setting", "Bezel-set"]],
    specs: ["Metal: Solid gold fine chain", "Stones: 3 mixed-cut laboratory-grown diamonds", "Setting: Bezel-set, placed slightly off-center"],
  }),
  bracelet({
    slug: "paperclip-link-diamond-charm-bracelet",
    name: "Paperclip Link + Single Diamond Charm Bracelet",
    tier: "Core Signature", price: 495,
    image: "/static/gen_bracelet-paperclip-charm-bf0d12.jpg",
    tagline: "Open paperclip links, one bezel-set diamond drop.",
    description: "Modern open-link gold paperclip chain finished with one bezel-set laboratory-grown diamond drop charm.",
    facts: [["Gold", "Solid, 14k–24k"], ["Chain", "Paperclip link"], ["Stone", "1 drop charm"]],
    specs: ["Metal: Solid gold open-link paperclip chain", "Stone: 1 laboratory-grown diamond drop charm", "Setting: Bezel-set"],
  }),
  bracelet({
    slug: "slim-gold-cuff-tip-diamonds",
    name: "Slim Gold Cuff w/ 2 Tip Diamonds",
    tier: "Core Signature", price: 625,
    image: "/static/gen_bracelet-slim-cuff-1c6788.jpg",
    tagline: "A flexible open wire cuff tipped with two colored diamonds.",
    description: "Flexible low-profile open gold wire cuff tipped with two fancy-colored laboratory-grown diamonds.",
    facts: [["Gold", "Solid, 14k–24k"], ["Style", "Open wire cuff"], ["Stones", "2 tip diamonds"]],
    specs: ["Metal: Solid gold flexible open wire cuff", "Stones: 2 fancy-colored laboratory-grown diamonds, one at each tip", "Profile: Low-profile, flexible fit"],
  }),
  bracelet({
    slug: "mini-dual-tone-bezel-station-bracelet",
    name: "Mini Dual-Tone Bezel Station Bracelet",
    tier: "Core Signature", price: 545,
    image: "/static/gen_bracelet-dual-tone-f49614.jpg",
    tagline: "Yellow gold chain, two crisp white-gold bezels.",
    description: "yellow gold fine chain contrasted with two crisp white-gold bezel-set laboratory-grown diamonds.",
    metalLabel: "Chain Metal",
    facts: [["Chain", "Gold, 14k–24k"], ["Bezels", "White gold"], ["Stones", "2 bezel-set"]],
    specs: ["Metal: Solid gold fine chain (shown in yellow gold)", "Bezels: Two crisp white-gold bezel settings", "Stones: 2 bezel-set laboratory-grown diamonds"],
  }),
  bracelet({
    slug: "v-chevron-curved-flush-bracelet",
    name: "V-Chevron Curved Flush Bracelet",
    tier: "Core Signature", price: 485,
    image: "/static/gen_bracelet-v-chevron-4c1e6b.jpg",
    tagline: "A minimalist center V, three tiny flush-set diamonds.",
    description: "Minimalist center V-chevron crafted in solid gold with three tiny flush-set laboratory-grown diamonds.",
    facts: [["Gold", "Solid, 14k–24k"], ["Shape", "Center V-chevron"], ["Stones", "3 flush-set"]],
    specs: ["Metal: Solid gold curved V-chevron", "Stones: 3 tiny laboratory-grown diamonds", "Setting: Flush-set, smooth and snag-free"],
  }),
  bracelet({
    slug: "bezel-diamond-toggle-clasp-bracelet",
    name: "Bezel Diamond Toggle-Clasp Link Bracelet",
    tier: "Core Signature", price: 645,
    image: "/static/gen_bracelet-toggle-clasp-8bed5a.jpg",
    tagline: "Lightweight links, one diamond at the toggle.",
    description: "Lightweight rectangular gold links featuring one bezel-set laboratory-grown diamond integrated at the toggle clasp.",
    facts: [["Gold", "Solid, 14k–24k"], ["Links", "Rectangular"], ["Clasp", "Toggle + diamond"]],
    specs: ["Metal: Solid gold lightweight rectangular links", "Clasp: Toggle clasp", "Stone: 1 bezel-set laboratory-grown diamond integrated at the toggle"],
  }),
  bracelet({
    slug: "single-floating-bezel-solitaire-bracelet",
    name: "Single Floating Bezel Solitaire Bracelet",
    tier: "Entry Tier", price: 395,
    image: "/static/gen_bracelet-floating-solitaire-5f5a86.jpg",
    tagline: "One colored diamond, floating at the center.",
    description: "One low-profile bezel-set colored laboratory-grown diamond floating at the center of a fine gold cable chain.",
    facts: [["Gold", "Solid, 14k–24k"], ["Chain", "Fine cable"], ["Stone", "1 bezel-set"]],
    specs: ["Metal: Solid gold fine cable chain", "Stone: 1 colored laboratory-grown diamond", "Setting: Low-profile bezel"],
  }),
  bracelet({
    slug: "east-west-marquise-station-bracelet",
    name: "East-West Marquise Station Bracelet",
    tier: "Entry Tier", price: 445,
    image: "/static/gen_bracelet-marquise-99be58.jpg",
    tagline: "A horizontal marquise in a sleek full bezel.",
    description: "One horizontal marquise-cut colored laboratory-grown diamond in a sleek full bezel on a delicate gold chain.",
    facts: [["Gold", "Solid, 14k–24k"], ["Cut", "Marquise"], ["Stone", "1 east-west"]],
    specs: ["Metal: Solid gold delicate chain", "Stone: 1 horizontal marquise-cut colored laboratory-grown diamond", "Setting: Sleek full bezel"],
  }),
  bracelet({
    slug: "tiny-diamond-initial-bracelet",
    name: "Tiny Diamond Initial Bracelet",
    tier: "Entry Tier", price: 465,
    image: "/static/gen_bracelet-initial-15c1bb.jpg",
    tagline: "Your letter in micro-pavé, on a fine gold chain.",
    description: "Dainty micro-pavé laboratory-grown diamond letter suspended on a fine gold chain.",
    facts: [["Gold", "Solid, 14k–24k"], ["Letter", "Your initial"], ["Setting", "Micro-pavé"]],
    specs: ["Metal: Solid gold fine chain", "Charm: Dainty initial letter set with micro-pavé laboratory-grown diamonds", "Choose any letter A–Z"],
    extra: [{ id: "initial", label: "Initial", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") }],
  }),
  bracelet({
    slug: "waterproof-silk-cord-gold-bar-bracelet",
    name: "Waterproof Silk Cord + Gold 3-Stone Bar Bracelet",
    tier: "Entry Tier", price: 345,
    image: "/static/gen_bracelet-silk-cord-96b834.jpg",
    tagline: "Adjustable waterproof silk cord, a gold bar of three diamonds.",
    description: "Everyday adjustable waterproof silk cord anchored by a solid gold bar with three flush-set laboratory-grown diamonds.",
    facts: [["Bar", "Solid, 14k–24k"], ["Cord", "Waterproof silk"], ["Stones", "3 flush-set"]],
    specs: ["Metal: Solid gold bar", "Cord: Adjustable waterproof silk", "Stones: 3 flush-set laboratory-grown diamonds"],
  }),
  bracelet({
    slug: "pear-cut-color-drop-station-bracelet",
    name: "Pear-Cut Color Drop Station Bracelet",
    tier: "Entry Tier", price: 455,
    image: "/static/gen_bracelet-pear-drop-76f729.jpg",
    tagline: "One inverted pear of color on a fine gold chain.",
    description: "One inverted pear-cut fancy-colored laboratory-grown diamond bezel-set on a fine gold chain.",
    facts: [["Gold", "Solid, 14k–24k"], ["Cut", "Inverted pear"], ["Setting", "Bezel-set"]],
    specs: ["Metal: Solid gold fine chain", "Stone: 1 inverted pear-cut fancy-colored laboratory-grown diamond", "Setting: Bezel-set"],
  }),
  bracelet({
    slug: "flush-set-disc-medallion-bracelet",
    name: "Flush-Set Disc Medallion Bracelet",
    tier: "Entry Tier", price: 445,
    image: "/static/gen_bracelet-disc-medallion-b1a98d.jpg",
    tagline: "A flat gold disc with one star-set diamond.",
    description: "Minimalist flat gold disc featuring a single star-set laboratory-grown diamond in the center.",
    facts: [["Gold", "Solid, 14k–24k"], ["Disc", "Flat, minimal"], ["Stone", "1 star-set"]],
    specs: ["Metal: Solid gold flat disc", "Stone: 1 star-set laboratory-grown diamond at the center"],
  }),
);

export const PRICE_BANDS = [
  { id: "under-500", label: "Under $500", test: (p) => p < 500 },
  { id: "500-650", label: "$500 – $650", test: (p) => p >= 500 && p <= 650 },
  { id: "over-650", label: "Over $650", test: (p) => p > 650 },
];

export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

export const money = (n) =>
  "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });

export const STATUS_STEPS = [
  { id: "received", label: "Order received", text: "We have your order and are preparing your payment link." },
  { id: "payment_confirmed", label: "Payment confirmed", text: "Payment is confirmed and your piece joins the workshop queue." },
  { id: "in_workshop", label: "In the workshop", text: "Your piece is being cast, set and finished by hand." },
  { id: "quality_check", label: "Final inspection", text: "Every stone and surface is checked under magnification." },
  { id: "shipped", label: "Shipped & insured", text: "On its way to you, fully insured with signature on delivery." },
  { id: "delivered", label: "Delivered", text: "Delivered. Wear it in good health." },
];

export const DIAMOND_SWATCHES = {
  "Emerald Green": "#1F8A5B", "Pastel Pink": "#F2B8CB", "Canary Yellow": "#F3D44A",
  "Sky Blue": "#8CC8EE", "Champagne": "#E3C9A0", "Colorless White": "#F4F6F8",
};

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A–Z" },
];

export const sortProducts = (list, id) => {
  const a = [...list];
  if (id === "price-asc") a.sort((x, y) => x.price - y.price);
  else if (id === "price-desc") a.sort((x, y) => y.price - x.price);
  else if (id === "name") a.sort((x, y) => (x.shortName || x.name).localeCompare(y.shortName || y.name));
  return a;
};

export const searchProducts = (list, q) => {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list.filter((p) => {
    const hay = [p.name, p.shortName, p.tier, p.tagline, p.description, ...p.specs].join(" ").toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
};

// Estimated ship window: today + 3 to 4 weeks, skipping nothing fancy.
export const shipWindow = (from = new Date()) => {
  const f = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const a = new Date(from); a.setDate(a.getDate() + 21);
  const b = new Date(from); b.setDate(b.getDate() + 28);
  return `${f(a)} – ${f(b)}`;
};

// Promo discount in whole dollars. Shared by the storefront preview and the server, which is the authority.
export const promoDiscount = (subtotal, promo) => {
  if (!promo) return 0;
  const d = promo.kind === "percent" ? Math.round((subtotal * promo.value) / 100) : promo.value;
  return Math.max(0, Math.min(subtotal, d));
};
export const promoLabel = (p) => (p.kind === "percent" ? `${p.value}% off` : `$${p.value} off`);

// Shown under "Add to Bag". The first item is the lead-time promise: keep it in step with LEAD_TIME and shipWindow().
export const PROMISE = ["Made to Order (14–21 Days)", "Free Insured Shipping", "Solid Karat Gold & Lab-Grown Diamonds"];

// Craft note. Only states what the catalog specs say: solid gold, low-profile settings, disclosed lab-grown stones.
export const CRAFT_NOTE = [
  "We build every piece to be worn daily, not kept in a box. That is why we use solid gold, in your choice of 14k, 18k, 22k or 24k, never plated or filled, and why stones sit low: in bezels no taller than 2.0 mm on our station bracelets, or set flush into the metal, so nothing snags on sleeves, hair or knitwear.",
  "Bezels are open at the back so light reaches the diamond and keeps it bright. Each bracelet has a 1-inch extender so one piece can fit the way you wear it, tighter for stacking or looser for a single statement.",
  "Every diamond is laboratory-grown and we say so on every page, because you should know exactly what you are wearing.",
];

// Karat options. Every listed price is the 14k price; other karats multiply it.
// PLACEHOLDER MULTIPLIERS: replace with your real pricing. This is the only place prices per karat are set;
// the storefront, bag, checkout and server all read it, so one edit updates everything.
export const KARATS = [
  { id: "14k", label: "14k", multiplier: 1, note: "58.3% pure gold. The everyday standard: hard-wearing and our base price." },
  { id: "18k", label: "18k", multiplier: 1.25, note: "75% pure gold. Richer color, still durable for daily wear." },
  { id: "22k", label: "22k", multiplier: 1.5, note: "91.7% pure gold. Deep, warm color. Softer, so best with careful wear." },
  { id: "24k", label: "24k", multiplier: 1.7, note: "99.9% pure gold, yellow only. The softest karat: best for lighter, occasional wear." },
];
export const DEFAULT_KARAT = "14k";
export const karatById = (id) => KARATS.find((k) => k.id === id) || KARATS[0];
// Whole dollars, rounded to the nearest $5.
export const karatPrice = (base, id) => Math.round((base * karatById(id).multiplier) / 5) * 5;
