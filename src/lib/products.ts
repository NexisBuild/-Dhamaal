export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  compareAtPrice: number | null;
  description: string;
  tagline: string;
  colors: string[];
  sizes: string[];
  imageUrl: string;
  bgFrom: string;
  bgTo: string;
  badge: string;
  featured: boolean;
  stock: number;
};

export const PRODUCTS: Product[] = [
  // ───── TEES (15) ─────
  {
    id: 1, slug: "dhamaal-urdu-tee", name: "DHAMAAL Urdu Statement Tee", category: "tees", subcategory: "Oversized",
    price: 2499, compareAtPrice: 3299, tagline: "Loud typography, louder attitude.",
    description: "Our signature oversized tee dripped in bold Urdu calligraphy. Cut in a boxy Karachi-street silhouette, printed on heavyweight 240 GSM cotton that only gets softer with every wash. Built for chai sessions, cypher nights and everything in between.",
    colors: ["#ff2e93", "#0a0a0a", "#fff8ec"], sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "/images/product-tee-1.webp", bgFrom: "#ffd23f", bgTo: "#ff2e93",
    badge: "BESTSELLER", featured: true, stock: 60,
  },
  {
    id: 2, slug: "neon-rickshaw-tee", name: "Neon Rickshaw Graphic Tee", category: "tees", subcategory: "Graphic",
    price: 2299, compareAtPrice: null, tagline: "Karachi nights on your chest.",
    description: "A love letter to yellow rickshaws and 3AM biryani runs. Puff-printed, glow-under-blacklight graphic on a heavy black boxy fit. If you know, you know.",
    colors: ["#0a0a0a", "#7b2cff", "#00e0ff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-2.webp", bgFrom: "#7b2cff", bgTo: "#00e0ff",
    badge: "NEW DROP", featured: true, stock: 42,
  },
  {
    id: 3, slug: "truck-art-tee", name: "Truck Art Remix Tee", category: "tees", subcategory: "Graphic",
    price: 2199, compareAtPrice: null, tagline: "Phool patti, but make it fashion.",
    description: "Traditional Pakistani truck art reimagined with a Gen Z remix. Screen-printed by hand in Lahore on a soft-touch cream cotton tee. Every piece is slightly different — that's the point.",
    colors: ["#fff8ec", "#ff2e93", "#00e0ff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-3.webp", bgFrom: "#00e0ff", bgTo: "#c6ff3d",
    badge: "HAND-PRINTED", featured: true, stock: 30,
  },
  {
    id: 4, slug: "chai-club-tee", name: "Chai Club Members Only Tee", category: "tees", subcategory: "Graphic",
    price: 1999, compareAtPrice: null, tagline: "Two sugars, no compromise.",
    description: "The unofficial uniform of doodh patti diehards. Cream cotton tee with cheeky brown chest print. Regular fit, pre-shrunk.",
    colors: ["#fff8ec", "#7b2cff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-3.webp", bgFrom: "#c6ff3d", bgTo: "#ffd23f",
    badge: "", featured: false, stock: 55,
  },
  {
    id: 5, slug: "sindhi-ajrak-tee", name: "Sindhi Ajrak Fusion Tee", category: "tees", subcategory: "Oversized",
    price: 2699, compareAtPrice: 3499, tagline: "Heritage meets the mosh pit.",
    description: "Ajamk print patterns remixed in neon on a heavyweight black oversized tee. It's culture, but make it chaotic. Screen-printed in Hala, cut in Karachi.",
    colors: ["#0a0a0a", "#ff2e93", "#00e0ff"], sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "/images/product-tee-1.webp", bgFrom: "#ff2e93", bgTo: "#7b2cff",
    badge: "CULTURE DROP", featured: true, stock: 28,
  },
  {
    id: 6, slug: "drop-shoulder-riot-tee", name: "Drop Shoulder Riot Tee", category: "tees", subcategory: "Drop-Shoulder",
    price: 2799, compareAtPrice: null, tagline: "Shoulders out, volume up.",
    description: "Extended drop-shoulder construction for that slouchy, I-just-woke-up-but-look-fire silhouette. Extra-long body, thick cotton jersey, ribbed neck.",
    colors: ["#0a0a0a", "#c6ff3d", "#ff2e93"], sizes: ["M", "L", "XL", "XXL"],
    imageUrl: "/images/product-tee-2.webp", bgFrom: "#c6ff3d", bgTo: "#0a0a0a",
    badge: "NEW FIT", featured: true, stock: 35,
  },
  {
    id: 7, slug: "crop-top-chaos", name: "Crop Top Chaos", category: "tees", subcategory: "Crop",
    price: 1899, compareAtPrice: null, tagline: "Midriff out, opinions out.",
    description: "Boxy crop cut with raw hem. The print? A hand-drawn Karachi skyline going absolutely feral. Pairs with our baggy jeans for the ultimate fit.",
    colors: ["#fff8ec", "#ff2e93", "#ffd23f"], sizes: ["XS", "S", "M", "L"],
    imageUrl: "/images/product-tee-1.webp", bgFrom: "#ffd23f", bgTo: "#ff2e93",
    badge: "GIRL POWER", featured: false, stock: 40,
  },
  {
    id: 8, slug: "longline-late-night-tee", name: "Longline Late Night Tee", category: "tees", subcategory: "Longline",
    price: 2399, compareAtPrice: null, tagline: "For the 3AM creative sessions.",
    description: "Extra-long silhouette that covers what it needs to and shows off what it shouldn't. Minimalist moon print on deep indigo. Church of the late night.",
    colors: ["#1a1a4e", "#c6ff3d", "#fff8ec"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-2.webp", bgFrom: "#1a1a4e", bgTo: "#c6ff3d",
    badge: "", featured: false, stock: 25,
  },
  {
    id: 9, slug: "muscle-tee-multan", name: "Muscle Tee Multan", category: "tees", subcategory: "Muscle",
    price: 1799, compareAtPrice: null, tagline: "Arms out, attitude out.",
    description: "Cut-off sleeveless muscle tee with Multan blue tile print on the chest. Breathe easy, flex harder. Perfect for 45°C summers.",
    colors: ["#fff8ec", "#00e0ff", "#0a0a0a"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-3.webp", bgFrom: "#00e0ff", bgTo: "#fff8ec",
    badge: "SUMMER", featured: false, stock: 45,
  },
  {
    id: 10, slug: "polo-pindi-club", name: "Polo Pindi Club", category: "tees", subcategory: "Polo",
    price: 2999, compareAtPrice: null, tagline: "Country club energy, street price.",
    description: "Classic polo silhouette with a twist — the crocodile is replaced by a mischievous desi crow. Premium piqué cotton, embroidered logo, side vents.",
    colors: ["#0a0a0a", "#fff8ec", "#7b2cff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-1.webp", bgFrom: "#7b2cff", bgTo: "#ffd23f",
    badge: "PREMIUM", featured: false, stock: 20,
  },
  {
    id: 11, slug: "pocket-peeche-tee", name: "Pocket Peeche Tee", category: "tees", subcategory: "Pocket",
    price: 2099, compareAtPrice: null, tagline: "The surprise is in the back.",
    description: "Clean minimal front with a tiny chest logo. Flip it around and there's a massive back print of a Lahore traffic jam. Inside joke, outside art.",
    colors: ["#fff8ec", "#0a0a0a"], sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "/images/product-tee-3.webp", bgFrom: "#ffd23f", bgTo: "#00e0ff",
    badge: "", featured: false, stock: 38,
  },
  {
    id: 12, slug: "raglan-rave-tee", name: "Raglan Rave Tee", category: "tees", subcategory: "Raglan",
    price: 2299, compareAtPrice: null, tagline: "Sporty but make it unhinged.",
    description: "Color-block raglan sleeves, oversized body, and a glow-in-the-dark Dhaka rickshaw on the back. Baseball tee energy meets basement rave.",
    colors: ["#0a0a0a", "#ff2e93", "#c6ff3d"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-2.webp", bgFrom: "#ff2e93", bgTo: "#c6ff3d",
    badge: "", featured: false, stock: 32,
  },
  {
    id: 13, slug: "colorblock-karachi-tee", name: "Colorblock Karachi Tee", category: "tees", subcategory: "Colorblock",
    price: 2599, compareAtPrice: null, tagline: "Two halves, one whole vibe.",
    description: "Split-color construction — half hot pink, half electric lime. Oversized boxy cut with the Karachi coordinates embroidered on the hem.",
    colors: ["#ff2e93", "#c6ff3d", "#0a0a0a"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-1.webp", bgFrom: "#c6ff3d", bgTo: "#ff2e93",
    badge: "STATEMENT", featured: true, stock: 22,
  },
  {
    id: 14, slug: "gothic-urdu-tee", name: "Gothic Urdu Oversized Tee", category: "tees", subcategory: "Oversized",
    price: 2499, compareAtPrice: null, tagline: "Dark poetry on dark cotton.",
    description: "Gothic-style Urdu typography on a washed-black oversized tee. For the poets who write at 2AM and the dreamers who never sleep. 240GSM, pre-shrunk.",
    colors: ["#2a2a2a", "#7b2cff", "#fff8ec"], sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "/images/product-tee-2.webp", bgFrom: "#7b2cff", bgTo: "#2a2a2a",
    badge: "DARK DROP", featured: false, stock: 26,
  },
  {
    id: 15, slug: "mesh-panel-tee", name: "Mesh Panel Tech Tee", category: "tees", subcategory: "Graphic",
    price: 2899, compareAtPrice: null, tagline: "Breathable rebellion.",
    description: "Cotton body with mesh side panels for that futuristic streetwear flex. Reflective logo on the chest that pops under street lights. Tech meets street.",
    colors: ["#0a0a0a", "#c6ff3d", "#00e0ff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-tee-3.webp", bgFrom: "#00e0ff", bgTo: "#0a0a0a",
    badge: "TECH", featured: false, stock: 18,
  },

  // ───── JEANS (15) ─────
  {
    id: 16, slug: "bagpay-baggy-denim", name: "Bagpay Baggy Wide-Leg Jeans", category: "jeans", subcategory: "Baggy",
    price: 4899, compareAtPrice: 5999, tagline: "As baggy as your group chat.",
    description: "Extra-wide leg, low rise, sits on your hips like it owns the place. Light wash denim with hand-applied paint splatters and patchwork. 100% cotton, made in Faisalabad.",
    colors: ["#a7c7e7", "#ffd23f", "#ff2e93"], sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "/images/product-jeans-1.webp", bgFrom: "#ff2e93", bgTo: "#ffd23f",
    badge: "TOP RATED", featured: true, stock: 25,
  },
  {
    id: 17, slug: "midnight-shred-jeans", name: "Midnight Shred Skinny Jeans", category: "jeans", subcategory: "Skinny",
    price: 4599, compareAtPrice: null, tagline: "For the after-hours crowd.",
    description: "Deep black stretch denim with neon pink contrast stitching and destroyed knees. Slim through the leg, tapered at the ankle. Pairs well with your worst decisions.",
    colors: ["#0a0a0a", "#ff2e93"], sizes: ["28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-2.webp", bgFrom: "#ffd23f", bgTo: "#0a0a0a",
    badge: "LIMITED", featured: true, stock: 18,
  },
  {
    id: 18, slug: "cargo-chaos-jeans", name: "Cargo Chaos 90s Fit", category: "jeans", subcategory: "Cargo",
    price: 5299, compareAtPrice: null, tagline: "Six pockets. Zero rules.",
    description: "Loose vintage cargo silhouette with utility pockets, patch details and embroidered brand mark. Medium wash, midweight cotton twill. Cuff 'em or drag 'em.",
    colors: ["#a7a68a", "#c6ff3d"], sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "/images/product-jeans-3.webp", bgFrom: "#c6ff3d", bgTo: "#7b2cff",
    badge: "RESTOCK", featured: false, stock: 22,
  },
  {
    id: 19, slug: "gully-mom-jeans", name: "Gully Mom High-Rise Jeans", category: "jeans", subcategory: "Mom",
    price: 4299, compareAtPrice: null, tagline: "Mom said it's her turn on the throne.",
    description: "High-rise, straight-leg mom fit with a nostalgic mid-blue wash. Non-stretch rigid denim that breaks in perfectly. Wear it with the tee that started fights at family dinner.",
    colors: ["#7b9dc7", "#ff2e93"], sizes: ["26", "28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-1.webp", bgFrom: "#00e0ff", bgTo: "#ff2e93",
    badge: "", featured: false, stock: 30,
  },
  {
    id: 20, slug: "straight-shooter-jeans", name: "Straight Shooter Classic Jeans", category: "jeans", subcategory: "Straight",
    price: 3999, compareAtPrice: null, tagline: "No frills. Just drill.",
    description: "Classic straight-leg cut in a dark indigo wash. Clean, simple, goes with literally everything. The kind of jeans your dad wishes he had.",
    colors: ["#2a3a6a", "#0a0a0a", "#fff8ec"], sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "/images/product-jeans-2.webp", bgFrom: "#2a3a6a", bgTo: "#ffd23f",
    badge: "ESSENTIAL", featured: false, stock: 50,
  },
  {
    id: 21, slug: "flare-festival-jeans", name: "Flare Festival Denim", category: "jeans", subcategory: "Flared",
    price: 4999, compareAtPrice: null, tagline: "Bell-bottoms are back, baby.",
    description: "Retro flared leg from the knee down. High waist, tight through the thigh, dramatic flare at the ankle. Festival energy, desi swagger. 70s called, they're jealous.",
    colors: ["#7b9dc7", "#ffd23f", "#ff2e93"], sizes: ["26", "28", "30", "32"],
    imageUrl: "/images/product-jeans-1.webp", bgFrom: "#ffd23f", bgTo: "#7b9dc7",
    badge: "RETRO", featured: true, stock: 15,
  },
  {
    id: 22, slug: "distressed-drama-jeans", name: "Distressed Drama Ripped Jeans", category: "jeans", subcategory: "Distressed",
    price: 4699, compareAtPrice: null, tagline: "Intentionally destroyed. Accidentally iconic.",
    description: "Heavy distressing, massive rips, raw hems. Light blue wash that looks like you've lived in them for years — because you will. Rigid denim, no stretch.",
    colors: ["#a7c7e7", "#0a0a0a"], sizes: ["28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-2.webp", bgFrom: "#a7c7e7", bgTo: "#ff2e93",
    badge: "HOT", featured: false, stock: 20,
  },
  {
    id: 23, slug: "wide-boy-wide-leg-jeans", name: "Wide Boy Palazzo Jeans", category: "jeans", subcategory: "Wide-Leg",
    price: 5099, compareAtPrice: null, tagline: "So wide they need their own zip code.",
    description: "Maximum width, maximum drama. Full-length wide-leg denim that flows like a curtain. High waist, side pockets, absolutely zero subtlety.",
    colors: ["#2a3a6a", "#ff2e93", "#c6ff3d"], sizes: ["26", "28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-3.webp", bgFrom: "#ff2e93", bgTo: "#2a3a6a",
    badge: "DRAMA", featured: false, stock: 17,
  },
  {
    id: 24, slug: "jogger-josh-jeans", name: "Jogger Josh Denim Joggers", category: "jeans", subcategory: "Jogger",
    price: 4499, compareAtPrice: null, tagline: "Denim that stretches like your excuses.",
    description: "Denim joggers with elastic ankle cuffs and a drawstring waist. Stretch denim that moves with you from the gym to the dhaba and back. Zip pockets.",
    colors: ["#0a0a0a", "#00e0ff", "#7b2cff"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-jeans-2.webp", bgFrom: "#00e0ff", bgTo: "#7b2cff",
    badge: "COMFORT", featured: false, stock: 33,
  },
  {
    id: 25, slug: "parachute-punk-jeans", name: "Parachute Punk Pants", category: "jeans", subcategory: "Parachute",
    price: 5499, compareAtPrice: 6499, tagline: "Fall from the sky, land on your feet.",
    description: "Oversized parachute-style pants with adjustable toggles, massive pockets, and a lightweight cotton-denim blend. The silhouette of the season.",
    colors: ["#a7a68a", "#0a0a0a", "#ff2e93"], sizes: ["S", "M", "L", "XL"],
    imageUrl: "/images/product-jeans-3.webp", bgFrom: "#c6ff3d", bgTo: "#ff2e93",
    badge: "TRENDING", featured: true, stock: 14,
  },
  {
    id: 26, slug: "patchwork-panorama-jeans", name: "Patchwork Panorama Jeans", category: "jeans", subcategory: "Baggy",
    price: 5799, compareAtPrice: null, tagline: "Frankenstein's favorite pair.",
    description: "Different denim washes stitched together into one chaotic masterpiece. Baggy fit, every pair is unique. Waste-reducing, style-maximizing.",
    colors: ["#a7c7e7", "#2a3a6a", "#ffd23f"], sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "/images/product-jeans-1.webp", bgFrom: "#ffd23f", bgTo: "#c6ff3d",
    badge: "UNIQUE", featured: false, stock: 12,
  },
  {
    id: 27, slug: "acid-wash-anarchy-jeans", name: "Acid Wash Anarchy Jeans", category: "jeans", subcategory: "Distressed",
    price: 4899, compareAtPrice: null, tagline: "The 80s called. We didn't pick up.",
    description: "Aggressive acid wash on a relaxed straight fit. Bleach splatters, stone wash, raw energy. Looks like it survived a chemical spill. That's the vibe.",
    colors: ["#c0c0c0", "#7b2cff", "#0a0a0a"], sizes: ["28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-2.webp", bgFrom: "#7b2cff", bgTo: "#c0c0c0",
    badge: "", featured: false, stock: 19,
  },
  {
    id: 28, slug: "pleated-punk-jeans", name: "Pleated Punk Wide Jeans", category: "jeans", subcategory: "Wide-Leg",
    price: 5199, compareAtPrice: null, tagline: "Pleats aren't just for aunties anymore.",
    description: "Forward pleats on a high-rise wide-leg silhouette. Tailored but not tame. White contrast stitching, hidden zip at the ankle for adjustable flare.",
    colors: ["#0a0a0a", "#ffd23f"], sizes: ["26", "28", "30", "32", "34"],
    imageUrl: "/images/product-jeans-3.webp", bgFrom: "#ffd23f", bgTo: "#0a0a0a",
    badge: "TAILORED", featured: false, stock: 16,
  },
  {
    id: 29, slug: "painted-power-jeans", name: "Painted Power Skinny Jeans", category: "jeans", subcategory: "Skinny",
    price: 4799, compareAtPrice: null, tagline: "Wearable art, walkable gallery.",
    description: "Hand-painted graffiti-style artwork on black stretch skinny jeans. Each pair is painted by local Karachi artists. Slim fit, high stretch, bold soul.",
    colors: ["#0a0a0a", "#ff2e93", "#ffd23f"], sizes: ["26", "28", "30", "32"],
    imageUrl: "/images/product-jeans-1.webp", bgFrom: "#ff2e93", bgTo: "#ffd23f",
    badge: "ARTIST EDITION", featured: true, stock: 8,
  },
  {
    id: 30, slug: "raw-hem-rebel-jeans", name: "Raw Hem Rebel Straight Jeans", category: "jeans", subcategory: "Straight",
    price: 4199, compareAtPrice: null, tagline: "Unfinished business, intentionally.",
    description: "Medium wash straight-leg jeans with a raw, frayed hem that looks like you cut them yourself. Because you're a rebel who doesn't wait for the tailor.",
    colors: ["#7b9dc7", "#0a0a0a"], sizes: ["28", "30", "32", "34", "36"],
    imageUrl: "/images/product-jeans-3.webp", bgFrom: "#7b9dc7", bgTo: "#c6ff3d",
    badge: "", featured: false, stock: 27,
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductsByCategory(category?: string): Product[] {
  if (!category || category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return PRODUCTS.filter((p) => slugs.includes(p.slug));
}
