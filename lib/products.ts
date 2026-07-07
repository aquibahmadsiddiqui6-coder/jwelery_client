import type { Category, Product } from "@/lib/types";

export const categories: Category[] = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets"
];

export const products: Product[] = [
  {
    id: "ring-01",
    slug: "celeste-solitaire-ring",
    name: "Celeste Solitaire Ring",
    category: "Rings",
    price: 1280,
    compareAtPrice: 1480,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Bestseller",
    description:
      "A refined solitaire ring with a luminous center stone and a low-profile setting made for daily elegance.",
    details: ["Hand-set stone", "Low dome profile", "Made in small batches"],
    materials: "18k recycled yellow gold",
    stone: "Lab-grown white sapphire",
    dimensions: "2 mm band, 7 mm center setting",
    care: "Clean with mild soap and a soft brush.",
    accent: "gold",
    rating: 4.9
  },
  {
    id: "ring-02",
    slug: "aurora-halo-ring",
    name: "Aurora Halo Ring",
    category: "Rings",
    price: 1640,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "New",
    description:
      "A halo ring with bright pavé detailing that catches light from every angle.",
    details: ["Micro pavé halo", "Tapered shank", "Polished interior fit"],
    materials: "14k white gold",
    stone: "Moissanite and white topaz",
    dimensions: "8 mm face, 2.2 mm band",
    care: "Store separately to protect pavé settings.",
    accent: "sapphire",
    rating: 4.8
  },
  {
    id: "ring-03",
    slug: "signet-moonstone-ring",
    name: "Signet Moonstone Ring",
    category: "Rings",
    price: 720,
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A sculptural signet profile softened by the shifting glow of moonstone.",
    details: ["Cushion signet face", "Comfort-fit band", "Natural color play"],
    materials: "Sterling silver with vermeil",
    stone: "Rainbow moonstone",
    dimensions: "11 mm face, 3 mm band",
    care: "Avoid ultrasonic cleaners and harsh chemicals.",
    accent: "rose",
    rating: 4.7
  },
  {
    id: "ring-04",
    slug: "valencia-stack-band",
    name: "Valencia Stack Band",
    category: "Rings",
    price: 460,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A slim stacking band with fine milgrain edges and a softly hammered finish.",
    details: ["Milgrain edge", "Hammered texture", "Stacks cleanly"],
    materials: "14k rose gold",
    stone: "No stone",
    dimensions: "1.8 mm band",
    care: "Polish with a clean microfiber cloth.",
    accent: "ruby",
    rating: 4.8
  },
  {
    id: "ring-05",
    slug: "serene-emerald-ring",
    name: "Serene Emerald Ring",
    category: "Rings",
    price: 2150,
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Limited",
    description:
      "A vivid emerald-cut centerpiece framed by clean shoulders and a mirror-polished band.",
    details: ["Emerald-cut profile", "Raised basket", "Individually inspected"],
    materials: "18k yellow gold",
    stone: "Lab-created emerald",
    dimensions: "9 x 7 mm center, 2.4 mm band",
    care: "Remove before swimming or strenuous activity.",
    accent: "emerald",
    rating: 4.9
  },
  {
    id: "necklace-01",
    slug: "nova-diamond-pendant",
    name: "Nova Diamond Pendant",
    category: "Necklaces",
    price: 980,
    compareAtPrice: 1120,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df3?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Gift Pick",
    description:
      "A bright pendant with a bezel-set stone suspended from a fine adjustable chain.",
    details: ["Adjustable chain", "Bezel setting", "Secure lobster clasp"],
    materials: "14k recycled yellow gold",
    stone: "Lab-grown diamond",
    dimensions: "16 to 18 inch chain, 5 mm pendant",
    care: "Fasten clasp before storing to prevent knots.",
    accent: "gold",
    rating: 4.9
  },
  {
    id: "necklace-02",
    slug: "riviera-pearl-strand",
    name: "Riviera Pearl Strand",
    category: "Necklaces",
    price: 1320,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A modern pearl strand with subtle variation, hand-knotted for a fluid drape.",
    details: ["Hand-knotted silk", "Hidden safety clasp", "Natural luster"],
    materials: "14k yellow gold clasp",
    stone: "Freshwater pearls",
    dimensions: "18 inch strand, 6.5 to 7 mm pearls",
    care: "Wipe after wear and avoid perfume contact.",
    accent: "rose",
    rating: 4.7
  },
  {
    id: "necklace-03",
    slug: "isla-lariat-necklace",
    name: "Isla Lariat Necklace",
    category: "Necklaces",
    price: 690,
    image:
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df3?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Layering",
    description:
      "A fluid lariat chain with a polished drop, designed to layer or stand alone.",
    details: ["Sliding lariat closure", "High-polish drop", "Lightweight chain"],
    materials: "18k gold vermeil",
    stone: "No stone",
    dimensions: "20 inch chain, 2 inch drop",
    care: "Store flat in the included pouch.",
    accent: "gold",
    rating: 4.8
  },
  {
    id: "necklace-04",
    slug: "solstice-coin-necklace",
    name: "Solstice Coin Necklace",
    category: "Necklaces",
    price: 540,
    image:
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df3?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A textured coin pendant inspired by antique medallions and warm sunset light.",
    details: ["Double-sided pendant", "Adjustable length", "Engraved texture"],
    materials: "Sterling silver with 18k gold vermeil",
    stone: "No stone",
    dimensions: "17 to 19 inch chain, 18 mm pendant",
    care: "Keep dry and store away from direct sunlight.",
    accent: "ruby",
    rating: 4.6
  },
  {
    id: "necklace-05",
    slug: "sable-sapphire-collar",
    name: "Sable Sapphire Collar",
    category: "Necklaces",
    price: 2440,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Evening",
    description:
      "A sleek collar necklace finished with a line of midnight-blue sapphire accents.",
    details: ["Collar silhouette", "Invisible hinge", "Graduated stone line"],
    materials: "14k white gold",
    stone: "Blue sapphire",
    dimensions: "15 inch collar, 4 mm width",
    care: "Place in a rigid box between wears.",
    accent: "sapphire",
    rating: 4.9
  },
  {
    id: "earring-01",
    slug: "lyra-huggie-hoops",
    name: "Lyra Huggie Hoops",
    category: "Earrings",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Everyday",
    description:
      "Compact huggie hoops with a rounded silhouette and an easy click closure.",
    details: ["Click-top closure", "Polished finish", "Sold as a pair"],
    materials: "14k yellow gold",
    stone: "No stone",
    dimensions: "12 mm outer diameter",
    care: "Close clasps before placing in a jewelry case.",
    accent: "gold",
    rating: 4.8
  },
  {
    id: "earring-02",
    slug: "marquise-drop-earrings",
    name: "Marquise Drop Earrings",
    category: "Earrings",
    price: 1180,
    image:
      "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "Elongated drops with marquise stones that frame the face with quiet brilliance.",
    details: ["Articulated drop", "Secure post back", "Hand-matched stones"],
    materials: "14k white gold",
    stone: "White topaz",
    dimensions: "28 mm drop length",
    care: "Avoid pulling on articulated joins.",
    accent: "sapphire",
    rating: 4.7
  },
  {
    id: "earring-03",
    slug: "opal-dew-studs",
    name: "Opal Dew Studs",
    category: "Earrings",
    price: 390,
    image:
      "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Under $500",
    description:
      "Soft opal studs with a delicate cabochon glow and a refined bezel edge.",
    details: ["Cabochon cut", "Low-profile bezel", "Comfort post"],
    materials: "Sterling silver",
    stone: "Ethiopian opal",
    dimensions: "6 mm diameter",
    care: "Keep away from water and extreme temperature changes.",
    accent: "rose",
    rating: 4.6
  },
  {
    id: "earring-04",
    slug: "siena-pearl-climbers",
    name: "Siena Pearl Climbers",
    category: "Earrings",
    price: 760,
    image:
      "https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "Graduated pearl climbers that sweep upward with a clean, sculptural line.",
    details: ["Left and right pair", "Curved ear wire", "Graduated pearls"],
    materials: "14k yellow gold",
    stone: "Freshwater pearls",
    dimensions: "24 mm length",
    care: "Put pearls on after cosmetics and fragrance.",
    accent: "emerald",
    rating: 4.8
  },
  {
    id: "earring-05",
    slug: "cascade-diamond-earrings",
    name: "Cascade Diamond Earrings",
    category: "Earrings",
    price: 1890,
    image:
      "https://images.unsplash.com/photo-1600721391689-2564bb8055de?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600721391689-2564bb8055de?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Occasion",
    description:
      "A sparkling cascade of stones set along airy links for movement and light.",
    details: ["Graduated links", "Push back closure", "Articulated shimmer"],
    materials: "18k white gold",
    stone: "Lab-grown diamonds",
    dimensions: "36 mm drop length",
    care: "Store hanging or flat to protect the links.",
    accent: "sapphire",
    rating: 4.9
  },
  {
    id: "bracelet-01",
    slug: "atlas-tennis-bracelet",
    name: "Atlas Tennis Bracelet",
    category: "Bracelets",
    price: 2680,
    compareAtPrice: 2980,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Signature",
    description:
      "A classic tennis bracelet with continuous brilliance and a secure safety clasp.",
    details: ["Individual prong settings", "Double safety clasp", "Flexible drape"],
    materials: "14k white gold",
    stone: "Lab-grown diamonds",
    dimensions: "7 inch length, 3 mm stones",
    care: "Check clasp tension periodically.",
    accent: "sapphire",
    rating: 5
  },
  {
    id: "bracelet-02",
    slug: "muse-cuff-bracelet",
    name: "Muse Cuff Bracelet",
    category: "Bracelets",
    price: 840,
    image:
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A clean open cuff with softened edges and a satin interior finish.",
    details: ["Open cuff shape", "Satin interior", "Polished outer curve"],
    materials: "Sterling silver with gold vermeil",
    stone: "No stone",
    dimensions: "6.25 inch inner curve, 8 mm width",
    care: "Adjust gently and avoid repeated bending.",
    accent: "gold",
    rating: 4.7
  },
  {
    id: "bracelet-03",
    slug: "woven-gold-bracelet",
    name: "Woven Gold Bracelet",
    category: "Bracelets",
    price: 1190,
    image:
      "https://images.unsplash.com/photo-1615655114865-4cc3ed7e3c88?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1615655114865-4cc3ed7e3c88?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Texture",
    description:
      "A woven chain bracelet with a supple hand-feel and distinctive light play.",
    details: ["Basket weave chain", "Box clasp", "Hand-finished edges"],
    materials: "14k yellow gold",
    stone: "No stone",
    dimensions: "7.25 inch length, 5 mm width",
    care: "Lay flat to avoid chain twisting.",
    accent: "rose",
    rating: 4.8
  },
  {
    id: "bracelet-04",
    slug: "luna-charm-bracelet",
    name: "Luna Charm Bracelet",
    category: "Bracelets",
    price: 680,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1615655114865-4cc3ed7e3c88?auto=format&fit=crop&w=1200&q=85"
    ],
    description:
      "A delicate charm bracelet with tiny moon, star, and bezel-set accent details.",
    details: ["Three removable charms", "Adjustable extender", "Bezel accent"],
    materials: "18k gold vermeil",
    stone: "White topaz",
    dimensions: "6.5 to 7.5 inch adjustable length",
    care: "Fasten before storage to prevent tangles.",
    accent: "ruby",
    rating: 4.6
  },
  {
    id: "bracelet-05",
    slug: "terra-gem-bangle",
    name: "Terra Gem Bangle",
    category: "Bracelets",
    price: 1540,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=85"
    ],
    badge: "Collector",
    description:
      "A hinged bangle set with earthy green stones for a quietly striking wrist stack.",
    details: ["Hinged silhouette", "Hidden clasp", "Oval stone stations"],
    materials: "14k yellow gold",
    stone: "Green tourmaline",
    dimensions: "58 mm inner diameter, 4 mm width",
    care: "Store closed inside a lined case.",
    accent: "emerald",
    rating: 4.8
  }
];

export const featuredProducts = products.filter((product) =>
  ["ring-01", "necklace-01", "earring-01", "bracelet-01", "ring-05", "necklace-05", "earring-05", "bracelet-03"].includes(
    product.id
  )
);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product) {
  return products
    .filter(
      (candidate) =>
        candidate.category === product.category && candidate.id !== product.id
    )
    .slice(0, 4);
}

export function getProductsByCategory(category: Category) {
  return products.filter((product) => product.category === category);
}
