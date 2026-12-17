// ─────────────────────────────────────────────────────────────
//  Brand configuration — edit this file to rebrand the whole site.
// ─────────────────────────────────────────────────────────────
window.BRAND = {
  name: "Entre",                       // used for alt text; the wordmark is assets/brand/entre-logo.png
  fullName: "Entre",
  tagline: "An artful approach to lighting",
  intro:
    "— made by hand in a small countryside studio, our collections draw on garden paths, weathered architecture and treasured heirlooms. Each piece is crafted slowly and meant to become part of the stories that unfold around it.",
  location: "Your Town, Your Country",
  email: "hello@example.com",
  instagram: "#",
  currency: "USD",
  newsletterOffer: "Enjoy 10% off your first order.",
};

// Collections shown in "The Index" and the shop filters.
window.COLLECTIONS = [
  { slug: "sconces", name: "Sconces" },
  { slug: "pendants", name: "Pendants" },
  { slug: "flush-mounts", name: "Flush Mounts" },
  { slug: "table-lamps", name: "Table Lamps" },
  { slug: "floor-lamps", name: "Floor Lamps" },
  { slug: "candlelight", name: "Candlelight" },
];

// Placeholder products. `art` picks one of the line drawings in site.js;
// replace with `image: "/images/xyz.jpg"` once real photography exists.
window.PRODUCTS = [
  { slug: "aurelia-sconce", name: "Aurelia Sconce", collection: "sconces", price: 640, finishes: ["Brass", "Plaster", "Oxblood"], art: "sconce", bestseller: true,
    description: "A softly scalloped plaster shade on a hand-turned brass arm. Casts a low, warm wash across the wall." },
  { slug: "bramble-chandelier", name: "Bramble Chandelier", collection: "pendants", price: 1590, from: true, finishes: ["Brass", "Bronze"], art: "chandelier", bestseller: true,
    description: "Five curving arms, each finished with a fluted cup. Made to order in our studio." },
  { slug: "clementine-flush", name: "Clementine Flush Mount", collection: "flush-mounts", price: 820, finishes: ["Milk Glass", "Ribbed Glass"], art: "flush", bestseller: true,
    description: "A low-profile dome with a hand-crimped edge, for hallways and bedrooms." },
  { slug: "verity-table-lamp", name: "Verity Table Lamp", collection: "table-lamps", price: 590, finishes: ["Ochre", "Celadon", "Ink", "Chalk"], art: "table", bestseller: true,
    description: "A glazed urn base on a forged iron stand, topped with a pleated linen shade." },
  { slug: "eloise-pendant", name: "Eloise Pendant", collection: "pendants", price: 980, from: true, finishes: ["Painted Porcelain", "Plain Porcelain"], art: "pendant", bestseller: true,
    description: "A hand-painted porcelain bell hung from a brass chain." },
  { slug: "meadow-sconce", name: "Meadow Sconce", collection: "sconces", price: 560, from: true, finishes: ["Brass", "Nickel", "Bronze", "Sage", "Chalk", "Ink"], art: "sconce2",
    description: "A pleated fabric shade on a slender arm — a quiet companion for reading corners." },
  { slug: "hollis-floor-lamp", name: "Hollis Floor Lamp", collection: "floor-lamps", price: 1240, finishes: ["Brass", "Bronze"], art: "floor",
    description: "A tall, triple-arm floor lamp with tulip shades." },
  { slug: "ember-candle-holder", name: "Ember Candle Holder", collection: "candlelight", price: 160, finishes: ["Brass"], art: "candle",
    description: "A cast-brass taper holder with a drip tray, shaped like a folded leaf." },
  { slug: "wren-sconce", name: "Wren Sconce", collection: "sconces", price: 480, finishes: ["Plaster"], art: "sconce",
    description: "A compact plaster shell sconce, paintable to match any wall." },
  { slug: "juniper-pendant", name: "Juniper Pendant", collection: "pendants", price: 760, finishes: ["Linen", "Silk"], art: "pendant",
    description: "A gathered fabric pendant that diffuses light like a lantern." },
  { slug: "odette-table-lamp", name: "Odette Table Lamp", collection: "table-lamps", price: 520, finishes: ["Celadon", "Chalk"], art: "table",
    description: "A smaller urn lamp, perfect for bedside tables." },
  { slug: "sable-flush", name: "Sable Flush Mount", collection: "flush-mounts", price: 690, finishes: ["Bronze"], art: "flush",
    description: "A shallow bronze dish with a frosted diffuser." },
];

window.JOURNAL = [
  { slug: "a-new-chapter", category: "The Light Edit", title: "A New Chapter",
    excerpt: "The new year is a time for fresh beginnings. In our first journal entry we pair each season with a light from the studio, and talk about how light shapes the rooms we gather in.",
    date: "January 2027" },
  { slug: "in-the-workshop", category: "Studio Notes", title: "In the Workshop",
    excerpt: "From plaster moulds to hand-crimped glass: a morning in the studio, following one sconce from sketch to finished piece.",
    date: "February 2027" },
];
