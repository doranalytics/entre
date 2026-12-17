// ─────────────────────────────────────────────────────────────
//  Brand configuration — edit this file to change site content.
// ─────────────────────────────────────────────────────────────
window.BRAND = {
  name: "Entre",                       // used for alt text; the wordmark is assets/brand/entre-logo.png
  fullName: "Entre",
  tagline: "Sleepwear for slow mornings",
  introLead: "A <em>softer</em> way to <em>rest</em>",
  intro:
    "— cut from breathable cottons, washed silks and airy linens, our pieces are made for the hours between: late nights, lazy Sundays and the quiet before the day begins. Each one is sewn in small batches and meant to be worn, washed and loved for years.",
  location: "Your Town, Your Country",
  email: "hello@example.com",
  instagram: "#",
  currency: "USD",
  newsletterOffer: "Enjoy 10% off your first order.",
};

// Collections shown in "The Index" and the shop filters.
window.COLLECTIONS = [
  { slug: "pajama-sets", name: "Pajama Sets" },
  { slug: "nightgowns", name: "Nightgowns" },
  { slug: "robes", name: "Robes" },
  { slug: "shorts-sets", name: "Shorts Sets" },
  { slug: "loungewear", name: "Loungewear" },
  { slug: "accessories", name: "Sleep Accessories" },
];

// Placeholder products. `art` picks one of the line drawings in site.js;
// replace with `image: "/images/xyz.jpg"` once real photography exists.
// Colours use the names in swatchColors (site.js), taken from the Entre palette.
window.PRODUCTS = [
  { slug: "poplin-pajama-set", name: "Poplin Pajama Set", collection: "pajama-sets", price: 148, colours: ["Butter", "Fog", "Slate", "Mauve"], fabric: "Cotton poplin", art: "pajamas", bestseller: true,
    description: "Our classic long set in crisp, pre-washed cotton poplin, with piped edges, mother-of-pearl buttons and a relaxed drawstring trouser." },
  { slug: "washed-silk-set", name: "Washed Silk Set", collection: "pajama-sets", price: 268, colours: ["Maroon", "Butter", "Ink"], fabric: "Washed mulberry silk", art: "pajamas", bestseller: true,
    description: "Sand-washed silk with a soft, matte hand. Notched collar, patch pocket and a wide-leg trouser." },
  { slug: "camille-nightgown", name: "Camille Nightgown", collection: "nightgowns", price: 128, colours: ["Butter", "Fog"], fabric: "Cotton voile", art: "nightgown", bestseller: true,
    description: "A long, airy nightgown in cotton voile with a smocked yoke and a scalloped hem." },
  { slug: "linen-robe", name: "Linen Robe", collection: "robes", price: 178, colours: ["Clay", "Fog", "Slate"], fabric: "Stonewashed linen", art: "robe", bestseller: true,
    description: "A mid-length wrap robe in stonewashed linen that gets softer with every wash." },
  { slug: "poplin-shorts-set", name: "Poplin Shorts Set", collection: "shorts-sets", price: 118, colours: ["Butter", "Mauve", "Slate"], fabric: "Cotton poplin", art: "shorts", bestseller: true,
    description: "The short-sleeve, short-leg version of our classic set, made for warm nights." },
  { slug: "flannel-pajama-set", name: "Flannel Pajama Set", collection: "pajama-sets", price: 158, colours: ["Maroon", "Slate", "Clay"], fabric: "Brushed cotton flannel", art: "pajamas",
    description: "Brushed cotton flannel for cold mornings, with a contrast piping and a roomy fit." },
  { slug: "eloise-slip", name: "Eloise Slip", collection: "nightgowns", price: 138, colours: ["Maroon", "Butter", "Ink"], fabric: "Washed silk", art: "slip",
    description: "A bias-cut slip in washed silk with adjustable straps." },
  { slug: "waffle-robe", name: "Waffle Robe", collection: "robes", price: 148, colours: ["Fog", "Butter"], fabric: "Cotton waffle", art: "robe",
    description: "A light cotton waffle robe for after the bath." },
  { slug: "rib-lounge-set", name: "Rib Lounge Set", collection: "loungewear", price: 138, colours: ["Slate", "Mauve", "Ink", "Butter"], fabric: "Organic cotton rib", art: "lounge",
    description: "A fitted long-sleeve top and a straight-leg trouser in stretchy organic rib." },
  { slug: "silk-eye-mask", name: "Silk Eye Mask", collection: "accessories", price: 48, colours: ["Maroon", "Butter", "Slate", "Mauve", "Clay"], fabric: "Mulberry silk", art: "mask",
    description: "A padded silk eye mask with a soft elastic band." },
  { slug: "silk-scrunchie-trio", name: "Silk Scrunchie Trio", collection: "accessories", price: 36, colours: ["Butter", "Mauve", "Maroon"], fabric: "Mulberry silk", art: "scrunchie",
    description: "Three silk scrunchies that are gentle on hair overnight." },
  { slug: "terry-slippers", name: "Terry Slippers", collection: "accessories", price: 58, colours: ["Fog", "Butter"], fabric: "Cotton terry", art: "slippers",
    description: "Open-toe cotton terry slippers with a cushioned sole." },
];

window.JOURNAL = [
  { slug: "the-evening-ritual", category: "Rest Notes", title: "The Evening Ritual",
    excerpt: "A warm bath, a good book and a fresh set of pajamas. In our first journal entry we share the small rituals that help us slow down at the end of the day.",
    date: "January 2027" },
  { slug: "how-we-choose-our-fabrics", category: "Studio Notes", title: "How We Choose Our Fabrics",
    excerpt: "From cotton poplin to washed silk: why we choose natural, breathable fabrics, and how to care for them so they last.",
    date: "February 2027" },
];
