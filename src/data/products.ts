import { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  // ISLAMIC CAPS
  {
    id: "cap-01",
    name: "Royal Ottoman Turkish Velvet Kufi",
    slug: "royal-ottoman-turkish-velvet-kufi",
    category: "caps",
    price: 1850,
    originalPrice: 2400,
    rating: 4.9,
    reviewCount: 38,
    images: ["/images/products/cap-1.jpg", "/images/products/cap-3.jpg"],
    description: "Crafted in Istanbul using premium plush velvet, this Ottoman Turkish Kufi features soft inner lining, precise crown stitching, and a comfortable ergonomic fit suitable for long prayers.",
    features: [
      "Premium plush Turkish velvet fabric",
      "Breathable sweat-wicking inner cotton lining",
      "Reinforced crown dome shape that holds structure",
      "Ideal for Jumu'ah, Ramadan, and festive celebrations"
    ],
    specifications: {
      Material: "Plush Ottoman Velvet & Cotton Lining",
      Origin: "Imported (Turkey)",
      Care: "Dry Clean / Soft Hand Wash",
      Weight: "85 grams",
      Fit: "Rigid Dome Comfort Fit"
    },
    inStock: true,
    stockCount: 15,
    isFeatured: true,
    isBestSeller: true,
    variants: [
      { name: "Size", options: ["Small (54cm)", "Medium (56cm)", "Large (58cm)", "XL (60cm)"] },
      { name: "Color", options: ["Emerald Green", "Royal Navy", "Deep Maroon", "Jet Black"] }
    ],
    tags: ["Best Seller", "Turkish Velvet", "Premium Cap"],
    material: "Plush Ottoman Velvet",
    origin: "Turkey"
  },
  {
    id: "cap-02",
    name: "Hand-Embroidered Omani Royal Topi",
    slug: "hand-embroidered-omani-royal-topi",
    category: "caps",
    price: 2200,
    originalPrice: 2800,
    rating: 4.8,
    reviewCount: 29,
    images: ["/images/products/cap-2.jpg", "/images/products/cap-1.jpg"],
    description: "Intricately hand-embroidered with classic Arabic geometric motifs. Lightweight, highly breathable, and tailored with double-stitched cotton thread for daily wear.",
    features: [
      "Traditional Omani hand embroidery",
      "100% natural breathable stiffened cotton",
      "Vibrant geometric motif detailing",
      "Resistant to fading and shape loss"
    ],
    specifications: {
      Material: "100% Starched Cotton",
      Origin: "Oman Craftsmen Collection",
      Height: "7.5 cm",
      Care: "Spot Clean only"
    },
    inStock: true,
    stockCount: 12,
    isFeatured: true,
    variants: [
      { name: "Size", options: ["55cm", "57cm", "59cm", "61cm"] },
      { name: "Base Color", options: ["Ivory White", "Beige Gold", "Pure White"] }
    ],
    tags: ["Omani Topi", "Hand Embroidered"]
  },
  {
    id: "cap-03",
    name: "Classic Handmade Genuine Leather Kufi",
    slug: "classic-handmade-genuine-leather-kufi",
    category: "caps",
    price: 3450,
    originalPrice: 4200,
    rating: 4.9,
    reviewCount: 44,
    images: ["/images/products/cap-3.jpg"],
    description: "For the lover of refined leather craft. Made from supple sheepskin leather with soft interior lining. Provides supreme durability and elegant cold-weather comfort.",
    features: [
      "100% Genuine soft sheepskin leather",
      "Hand-sewn lockstitching",
      "Satin inner moisture lining",
      "Folds neatly without creasing"
    ],
    specifications: {
      Material: "Genuine Sheepskin Leather",
      Lining: "Soft Satin",
      Origin: "Lahore Leather Guild",
      Warranty: "Lifetime Leather Authenticity"
    },
    inStock: true,
    stockCount: 8,
    isFeatured: false,
    isBestSeller: true,
    variants: [
      { name: "Size", options: ["Medium (56cm)", "Large (58cm)", "XL (60cm)"] },
      { name: "Shade", options: ["Deep Dark Brown", "Midnight Black"] }
    ],
    tags: ["Genuine Leather", "Winter Cap"]
  },
  {
    id: "cap-04",
    name: "Soft Stretch Knit Mesh Cotton Cap",
    slug: "soft-stretch-knit-mesh-cotton-cap",
    category: "caps",
    price: 650,
    originalPrice: 850,
    rating: 4.7,
    reviewCount: 62,
    images: ["/images/products/cap-4.jpg"],
    description: "An essential daily prayer cap featuring elastic stretch knit cotton. Ultra-breathable mesh weave keeps the head cool during summer prayers.",
    features: [
      "Elastic stretch fit suitable for all head sizes",
      "Super-soft combed cotton yarn",
      "Micro-ventilated cooling structure",
      "Machine washable"
    ],
    specifications: {
      Material: "95% Combed Cotton, 5% Lycra",
      Fit: "Flexible Stretch (One Size Fits Most)",
      Care: "Machine Wash Cold"
    },
    inStock: true,
    stockCount: 45,
    variants: [
      { name: "Pack Color", options: ["Snow White", "Slate Grey", "Olive Green", "Charcoal Black"] }
    ],
    tags: ["Daily Wear", "Summer Cap", "Pocket Friendly"]
  },

  // ATTAR & PERFUMES
  {
    id: "attar-01",
    name: "Royal White Musk Pure Concentrated Attar",
    slug: "royal-white-musk-pure-concentrated-attar",
    category: "attar",
    price: 2950,
    originalPrice: 3800,
    rating: 5.0,
    reviewCount: 89,
    images: ["/images/products/attar-1.jpg", "/images/products/attar-2.jpg"],
    description: "Our signature fragrance. Royal White Musk is a silky, soothing, non-alcoholic perfume oil. It emits clean powdery notes of white amber, lily of the valley, and crystalline velvety musk.",
    features: [
      "100% Pure Concentrated Perfume Oil (Alcohol-Free)",
      "Zero synthetic solvents or water dilution",
      "Stays vibrant on skin and clothing for 24+ hours",
      "Housed in a luxury hand-cut crystal glass bottle with dipstick"
    ],
    specifications: {
      "Concentration": "Pure Concentrated Oil (CPO)",
      "Alcohol Content": "0% (100% Halal Alcohol-Free)",
      "Top Notes": "Soft Lily, White Amber",
      "Heart Notes": "Powdery Velvet Musk",
      "Base Notes": "Sandalwood, Sweet Vanilla",
      "Longevity": "24+ Hours Projection",
      "Bottle": "Hand-Cut Octagonal Crystal Tola Bottle"
    },
    inStock: true,
    stockCount: 20,
    isFeatured: true,
    isBestSeller: true,
    volume: "12ml (1 Tola)",
    variants: [
      { name: "Bottle Size", options: ["6ml (Half Tola)", "12ml (1 Tola)"] }
    ],
    tags: ["Signature Fragrance", "Alcohol Free", "Pure White Musk"],
    origin: "Saudi Arabia / Dubai Distillation"
  },
  {
    id: "attar-02",
    name: "Dehn Al Oud Hindi Royal Aged Oud Attar",
    slug: "dehn-al-oud-hindi-royal-aged-oud-attar",
    category: "attar",
    price: 6800,
    originalPrice: 8500,
    rating: 4.9,
    reviewCount: 51,
    images: ["/images/products/attar-2.jpg"],
    description: "Distilled from 25-year aged Assam agarwood trees. Deep, smoky, balsamic, and aristocratic. Dehn Al Oud Hindi is reserved for connoisseurs seeking raw authentic Oriental agarwood majesty.",
    features: [
      "Wild Assam Indian Agarwood extract",
      "Naturally aged in oak vats for 5 years",
      "Deep woody, honeyed leather accords",
      "Highly prized collectors edition"
    ],
    specifications: {
      "Concentration": "Pure Uncut Oud Extract",
      "Alcohol": "0% Free",
      "Longevity": "48+ Hours on Garments",
      "Packaging": "Luxury Wooden Gift Box with Velvet Lining"
    },
    inStock: true,
    stockCount: 6,
    isFeatured: true,
    volume: "6ml (Half Tola)",
    variants: [
      { name: "Volume", options: ["3ml (Quarter Tola)", "6ml (Half Tola)", "12ml (1 Tola)"] }
    ],
    tags: ["Rare Indian Oud", "Aged Agarwood"]
  },
  {
    id: "attar-03",
    name: "Taifi Rose & Sandalwood Pure Attar",
    slug: "taifi-rose-sandalwood-pure-attar",
    category: "attar",
    price: 3200,
    originalPrice: 4000,
    rating: 4.9,
    reviewCount: 31,
    images: ["/images/products/attar-3.jpg"],
    description: "Steam distilled from fresh morning blooms of Taif mountain roses blended over creamy Mysore sandalwood oil. Fresh, uplifting, citrusy-floral, and deeply romantic.",
    features: [
      "Hydro-distilled Saudi Taif Rose petals",
      "Natural creamy Sandalwood base",
      "Alcohol free Sunnah attar",
      "Smooth roll-on applicator"
    ],
    specifications: {
      Category: "Floral Oriental",
      Alcohol: "0%",
      Volume: "12ml",
      Gender: "Unisex"
    },
    inStock: true,
    stockCount: 14,
    volume: "12ml",
    tags: ["Taif Rose", "Floral Attar"]
  },
  {
    id: "attar-04",
    name: "Golden Amber Ambergris Concentrated Oil",
    slug: "golden-amber-ambergris-concentrated-oil",
    category: "attar",
    price: 2450,
    originalPrice: 3100,
    rating: 4.8,
    reviewCount: 22,
    images: ["/images/products/attar-4.jpg"],
    description: "Warm, resinous golden amber fused with soft spicy cardamom and vanilla notes. A comforting winter fragrance that envelops the wearer in rich radiant heat.",
    features: [
      "Warm golden resin scent profile",
      "100% Non-alcoholic oil",
      "Rich winter projector"
    ],
    specifications: {
      Notes: "Amber, Vanilla, Sweet Spices",
      Volume: "12ml",
      Alcohol: "0%"
    },
    inStock: true,
    stockCount: 18,
    volume: "12ml",
    tags: ["Golden Amber", "Warm Scent"]
  },
  {
    id: "perfume-01",
    name: "Sultan Oud Intense Eau De Parfum Spray",
    slug: "sultan-oud-intense-eau-de-parfum-spray",
    category: "perfumes",
    price: 4950,
    originalPrice: 6500,
    rating: 4.9,
    reviewCount: 47,
    images: ["/images/products/perfume-1.jpg", "/images/products/perfume-2.jpg"],
    description: "An opulent spray perfume combining Cambodian oud, dark saffron, Italian bergamot, and rich amberwood. Designed for grand evening occasions, weddings, and formal events.",
    features: [
      "High oil concentration (25% Extrait De Parfum level)",
      "Italian fine mist atomizer",
      "Intense sillage and 14+ hour radiance",
      "Luxury matte black bottle with gold metallic cap"
    ],
    specifications: {
      Volume: "100ml Spray",
      Type: "Eau De Parfum Intense",
      Sillage: "Enormous",
      MadeFor: "Men & Women"
    },
    inStock: true,
    stockCount: 10,
    isFeatured: true,
    isBestSeller: true,
    volume: "100ml",
    tags: ["Luxury Spray", "Sultan Oud", "Formal Fragrance"]
  },
  {
    id: "perfume-02",
    name: "Midnight Amber Spray Perfume",
    slug: "midnight-amber-spray-perfume",
    category: "perfumes",
    price: 3950,
    originalPrice: 5000,
    rating: 4.7,
    reviewCount: 19,
    images: ["/images/products/perfume-2.jpg"],
    description: "Fresh French lavender upfront transitioning into warm smoky incense, amber resin, and tonka bean. Clean, magnetic, and effortlessly seductive.",
    features: [
      "Magnetic top notes of Lavender and Bergamot",
      "Long lasting base of Amberwood",
      "100ml spray bottle"
    ],
    specifications: {
      Volume: "100ml",
      Concentration: "Eau De Parfum"
    },
    inStock: true,
    stockCount: 11,
    volume: "100ml",
    tags: ["Amber Perfume", "Spray Fragrance"]
  },

  // RUMAL
  {
    id: "rumal-01",
    name: "Pure Egyptian Giza Cotton Rumal (Set of 3)",
    slug: "pure-egyptian-giza-cotton-rumal-set-of-3",
    category: "rumal",
    price: 1450,
    originalPrice: 1900,
    rating: 4.9,
    reviewCount: 33,
    images: ["/images/products/rumal-1.jpg", "/images/products/rumal-2.jpg"],
    description: "Woven from long-staple 100% Egyptian Giza cotton. Ultra-absorbent, hypoallergenic, and hemmed with clean fine satin stitching. Comes as a gift box of 3 pristine handkerchiefs.",
    features: [
      "100% Long-Staple Giza Cotton",
      "High absorbency & instant drying",
      "Generous 45x45 cm dimensions",
      "Resistant to lint and pilling"
    ],
    specifications: {
      Quantity: "3 Pieces per Box",
      Size: "45 cm x 45 cm",
      Material: "100% Combed Egyptian Cotton",
      Color: "Pure Snow White with Subtle Satin Stripe Border"
    },
    inStock: true,
    stockCount: 25,
    isFeatured: false,
    isBestSeller: true,
    material: "100% Egyptian Cotton",
    tags: ["Set of 3", "Pure Cotton", "Absorbent"]
  },
  {
    id: "rumal-02",
    name: "Embroidered Silk-Bordered Prayer Rumal",
    slug: "embroidered-silk-bordered-prayer-rumal",
    category: "rumal",
    price: 1200,
    originalPrice: 1500,
    rating: 4.8,
    reviewCount: 21,
    images: ["/images/products/rumal-2.jpg"],
    description: "Designed specifically for carrying to the Masjid. Soft cotton body adorned with delicate gold silk calligraphic lace work along all four edges.",
    features: [
      "Delicate gold embroidery border",
      "Soft breathable cotton",
      "Easy folding size"
    ],
    specifications: {
      Size: "50 cm x 50 cm",
      Material: "Fine Cotton & Silk Thread"
    },
    inStock: true,
    stockCount: 16,
    material: "Fine Cotton",
    tags: ["Prayer Rumal", "Silk Border"]
  },

  // SHAWLS
  {
    id: "shawl-01",
    name: "Authentic Handwoven Kashmiri Pashmina Shawl",
    slug: "authentic-handwoven-kashmiri-pashmina-shawl",
    category: "shawls",
    price: 14500,
    originalPrice: 18500,
    rating: 5.0,
    reviewCount: 41,
    images: ["/images/products/shawl-1.jpg", "/images/products/shawl-2.jpg"],
    description: "Spun from 100% pure Changthangi cashmere goat wool in the valleys of Kashmir. Featherlight yet extraordinarily warm. Adorned with delicate hand Sozni needlework by master artisans.",
    features: [
      "100% Certified Grade-A Kashmiri Pashmina Wool",
      "Hand-spun and woven on traditional wooden handlooms",
      "Intricate hand Sozni needle embroidery along borders",
      "Includes Certificate of Cashmere Authenticity & Keepsake Storage Box"
    ],
    specifications: {
      Material: "100% Pure Pashmina Cashmere",
      Dimensions: "100 cm x 200 cm (Men's Full Size)",
      Weight: "220 grams (Featherlight Warmth)",
      Origin: "Kashmir Valley",
      Care: "Dry Clean Only"
    },
    inStock: true,
    stockCount: 5,
    isFeatured: true,
    isBestSeller: true,
    variants: [
      { name: "Shade", options: ["Natural Camel Beige", "Royal Emerald Green", "Classic Black", "Walnut Brown"] }
    ],
    material: "100% Pure Pashmina Cashmere",
    tags: ["Pashmina Shawl", "Kashmiri", "Luxury Winter"],
    origin: "Kashmir"
  },
  {
    id: "shawl-02",
    name: "Premium Pure Lambswool Winter Shawl",
    slug: "premium-pure-lambswool-winter-shawl",
    category: "shawls",
    price: 5800,
    originalPrice: 7500,
    rating: 4.9,
    reviewCount: 37,
    images: ["/images/products/shawl-2.jpg"],
    description: "Thick, ultra-warm virgin lambswool shawl designed to tackle harsh Pakistani winters. Soft brushed texture feels gentle against skin with clean solid shades.",
    features: [
      "100% Virgin Australian Lambswool",
      "Thermal insulation for cold nights",
      "Fringed tassel edges"
    ],
    specifications: {
      Material: "100% Lambswool",
      Dimensions: "115 cm x 225 cm",
      Care: "Handwash in cold water with wool detergent"
    },
    inStock: true,
    stockCount: 14,
    isFeatured: true,
    material: "100% Virgin Lambswool",
    tags: ["Lambswool", "Warm Winter"]
  },
  {
    id: "shawl-03",
    name: "Embroidered Royal Velvet Wedding Shawl",
    slug: "embroidered-royal-velvet-wedding-shawl",
    category: "shawls",
    price: 8900,
    originalPrice: 11500,
    rating: 4.8,
    reviewCount: 26,
    images: ["/images/products/shawl-3.jpg"],
    description: "Heavy micro-velvet shawl embellished with gold tilla and thread embroidery. Designed for grooms, weddings, and formal winter functions.",
    features: [
      "Micro-velvet body with satin backing",
      "Heavy gold tilla embroidered border",
      "Aristocratic weight and drape"
    ],
    specifications: {
      Material: "Micro-Velvet & Satin",
      Embroidery: "Hand Tilla Work",
      Dimensions: "105 cm x 210 cm"
    },
    inStock: true,
    stockCount: 7,
    material: "Micro-Velvet",
    tags: ["Wedding Shawl", "Groom Wear", "Tilla Embroidery"]
  }
];
