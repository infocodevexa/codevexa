/* ==========================================================================
   SHOPORA — main.ts
   Storefront logic: product catalogue, cart, wishlist, search, filters,
   sorting, product modals, checkout demo, countdown, animations.
   Compile with:  npx tsc   (see README.md)
   ========================================================================== */

/* --------------------------------------------------------------------------
   Types
   -------------------------------------------------------------------------- */
type Category = "fashion" | "electronics" | "accessories" | "home" | "beauty" | "footwear";

interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  badge?: "sale" | "new" | "best";
  desc: string;
  colors: string[];
  sizes?: string[];
  featured?: boolean;
  isNew?: boolean;
  sold: number;
}

interface CartLine {
  id: string;
  qty: number;
  size?: string;
  color?: string;
}

/* --------------------------------------------------------------------------
   Config
   -------------------------------------------------------------------------- */
const CART_KEY = "shopora_cart_v1";
const WISH_KEY = "shopora_wish_v1";
const DEADLINE_KEY = "shopora_offer_deadline_v1";

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

const CATEGORY_LABELS: Record<Category, string> = {
  fashion: "Fashion",
  electronics: "Electronics",
  accessories: "Accessories",
  home: "Home & Living",
  beauty: "Beauty",
  footwear: "Footwear",
};

/* --------------------------------------------------------------------------
   Product catalogue (demo data — replace with your own inventory)
   -------------------------------------------------------------------------- */
const PRODUCTS: Product[] = [
  {
    id: "p01",
    name: "Oversized Cotton Crew Tee",
    category: "fashion",
    price: 1299,
    oldPrice: 2199,
    rating: 4.6,
    reviews: 214,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "sale",
    desc: "Heavyweight 240 GSM combed cotton with a relaxed drop-shoulder cut. Pre-shrunk, garment-dyed and built to hold its shape wash after wash.",
    colors: ["#12100e", "#e8e2d8", "#8a9a7b"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true,
    sold: 1240,
  },
  {
    id: "p02",
    name: "Structured Linen Blazer",
    category: "fashion",
    price: 3499,
    oldPrice: 5999,
    rating: 4.8,
    reviews: 96,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "A breathable linen-blend blazer with a soft shoulder and half-canvas front. Tailored enough for the office, relaxed enough for the weekend.",
    colors: ["#c8b89a", "#12100e", "#4a5a6a"],
    sizes: ["S", "M", "L", "XL"],
    featured: true,
    sold: 430,
  },
  {
    id: "p03",
    name: "Classic Straight Denim",
    category: "fashion",
    price: 2199,
    oldPrice: 3299,
    rating: 4.5,
    reviews: 318,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Mid-rise, straight leg, rigid 12 oz denim with a subtle rinse. A wardrobe staple that only gets better with wear.",
    colors: ["#3b4a63", "#12100e"],
    sizes: ["28", "30", "32", "34", "36"],
    featured: true,
    sold: 890,
  },
  {
    id: "p04",
    name: "Merino Knit Sweater",
    category: "fashion",
    price: 2799,
    oldPrice: 3999,
    rating: 4.7,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Fine-gauge extra-fine merino with a clean crew neck. Temperature-regulating, itch-free and light enough to layer.",
    colors: ["#8a7f70", "#12100e", "#6b7f8a"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    sold: 260,
  },
  {
    id: "p05",
    name: "Leather Biker Jacket",
    category: "fashion",
    price: 6499,
    oldPrice: 9999,
    rating: 4.9,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "Full-grain lambskin with asymmetric zip and quilted lining. Breaks in beautifully and lasts decades.",
    colors: ["#12100e", "#5a3a2a"],
    sizes: ["S", "M", "L", "XL"],
    featured: true,
    sold: 190,
  },
  {
    id: "p06",
    name: "Silk Slip Midi Dress",
    category: "fashion",
    price: 3199,
    oldPrice: 4799,
    rating: 4.6,
    reviews: 121,
    image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Bias-cut sandwashed silk with adjustable straps. Falls cleanly, moves beautifully, packs small.",
    colors: ["#c9a9a6", "#12100e", "#7d8a6a"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    sold: 340,
  },

  {
    id: "p07",
    name: "Studio Wireless Headphones",
    category: "electronics",
    price: 4999,
    oldPrice: 7999,
    rating: 4.7,
    reviews: 512,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "sale",
    desc: "40 mm drivers, active noise cancellation and 38-hour battery life. Memory-foam earcups keep long sessions comfortable.",
    colors: ["#12100e", "#e8e2d8"],
    featured: true,
    sold: 2100,
  },
  {
    id: "p08",
    name: "Minimalist Smart Watch",
    category: "electronics",
    price: 8999,
    oldPrice: 12999,
    rating: 4.5,
    reviews: 287,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "AMOLED display, 14-day battery and 100+ workout modes. Tracks heart rate, SpO2 and sleep without the noise.",
    colors: ["#12100e", "#c8b89a"],
    featured: true,
    sold: 1560,
  },
  {
    id: "p09",
    name: "True Wireless Earbuds",
    category: "electronics",
    price: 2499,
    oldPrice: 4499,
    rating: 4.4,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Compact charging case, IPX5 water resistance and touch controls. Tuned for a warm, full low end.",
    colors: ["#e8e2d8", "#12100e"],
    isNew: true,
    sold: 3400,
  },
  {
    id: "p10",
    name: "Portable Bluetooth Speaker",
    category: "electronics",
    price: 3299,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 198,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "360° sound with a passive bass radiator. IPX7 rated, 20-hour battery, and a strap that clips to anything.",
    colors: ["#12100e", "#5a6b7a"],
    sold: 720,
  },
  {
    id: "p11",
    name: "Mirrorless Camera Kit",
    category: "electronics",
    price: 54999,
    oldPrice: 64999,
    rating: 4.8,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "24 MP APS-C sensor with a 15-45 mm kit lens. Fast hybrid autofocus and 4K video in a body that fits a jacket pocket.",
    colors: ["#12100e"],
    sold: 120,
  },
  {
    id: "p12",
    name: "Ultrabook 14\" Laptop",
    category: "electronics",
    price: 62999,
    oldPrice: 74999,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "14-inch 2.8K display, 16 GB RAM and all-day battery in a 1.2 kg chassis. Built for work that moves.",
    colors: ["#c8c8c8", "#12100e"],
    isNew: true,
    sold: 340,
  },

  {
    id: "p13",
    name: "Acetate Sunglasses",
    category: "accessories",
    price: 1899,
    oldPrice: 2999,
    rating: 4.5,
    reviews: 176,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1509941943102-10c232535736?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Hand-polished acetate frames with polarised CR-39 lenses. UV400 rated with a comfortable keyhole bridge.",
    colors: ["#12100e", "#7a5c3e"],
    featured: true,
    sold: 640,
  },
  {
    id: "p14",
    name: "Full-Grain Leather Tote",
    category: "accessories",
    price: 4299,
    oldPrice: 6499,
    rating: 4.8,
    reviews: 132,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "Vegetable-tanned full-grain leather with a cotton-canvas lining. Fits a 14-inch laptop, a water bottle and the rest of your day.",
    colors: ["#7a5c3e", "#12100e"],
    featured: true,
    sold: 410,
  },
  {
    id: "p15",
    name: "Minimal Steel Watch",
    category: "accessories",
    price: 5499,
    oldPrice: 7999,
    rating: 4.6,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Sapphire crystal, 38 mm brushed steel case and a Japanese quartz movement. Water resistant to 50 m.",
    colors: ["#c8c8c8", "#12100e", "#b08d57"],
    isNew: true,
    sold: 220,
  },
  {
    id: "p16",
    name: "Woven Leather Belt",
    category: "accessories",
    price: 1299,
    oldPrice: 1999,
    rating: 4.3,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Hand-woven leather with a brushed nickel buckle. Infinitely adjustable, so it always sits right.",
    colors: ["#7a5c3e", "#12100e"],
    sizes: ["S", "M", "L"],
    sold: 380,
  },

  {
    id: "p17",
    name: "Ceramic Table Lamp",
    category: "home",
    price: 2499,
    oldPrice: 3799,
    rating: 4.7,
    reviews: 108,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Hand-thrown stoneware base with a linen drum shade. Warm, diffused light that flatters a room.",
    colors: ["#e8e2d8", "#8a7f70"],
    featured: true,
    sold: 290,
  },
  {
    id: "p18",
    name: "Bouclé Accent Chair",
    category: "home",
    price: 12999,
    oldPrice: 18999,
    rating: 4.6,
    reviews: 54,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Solid-wood frame with a deep bouclé seat. Compact enough for a reading corner, comfortable enough to stay in.",
    colors: ["#e8e2d8", "#8a9a7b"],
    isNew: true,
    sold: 130,
  },
  {
    id: "p19",
    name: "Stoneware Dinner Set",
    category: "home",
    price: 3499,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "16-piece reactive-glaze stoneware set. Dishwasher and microwave safe, with a glaze that varies piece to piece.",
    colors: ["#e8e2d8", "#6b7f8a"],
    sold: 460,
  },
  {
    id: "p20",
    name: "Linen Cushion Cover",
    category: "home",
    price: 899,
    oldPrice: 1399,
    rating: 4.4,
    reviews: 212,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Stonewashed 100% linen with a hidden zip. Softens with every wash and never pills.",
    colors: ["#e8e2d8", "#8a9a7b", "#c9a9a6"],
    sold: 880,
  },

  {
    id: "p21",
    name: "Vitamin C Glow Serum",
    category: "beauty",
    price: 1299,
    oldPrice: 1899,
    rating: 4.7,
    reviews: 486,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "10% stabilised vitamin C with hyaluronic acid and ferulic acid. Brightens uneven tone without the sting.",
    colors: ["#f0e6d2"],
    featured: true,
    sold: 2600,
  },
  {
    id: "p22",
    name: "Hydrating Night Cream",
    category: "beauty",
    price: 1699,
    oldPrice: 2499,
    rating: 4.6,
    reviews: 302,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Ceramide-rich overnight cream with squalane and niacinamide. Restores the barrier while you sleep.",
    colors: ["#f0e6d2"],
    isNew: true,
    sold: 1180,
  },
  {
    id: "p23",
    name: "Amber & Cedar Eau de Parfum",
    category: "beauty",
    price: 3499,
    oldPrice: 4999,
    rating: 4.8,
    reviews: 154,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Warm amber and cedar over a bergamot opening. 50 ml, 8-hour wear, and a bottle worth leaving out.",
    colors: ["#b08d57"],
    featured: true,
    sold: 520,
  },
  {
    id: "p24",
    name: "Everyday Makeup Kit",
    category: "beauty",
    price: 2299,
    oldPrice: 3499,
    rating: 4.4,
    reviews: 268,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "A six-piece kit built around neutral tones — tinted moisturiser, blush, two shadows, mascara and a lip tint.",
    colors: ["#c9a9a6", "#8a7f70"],
    sold: 740,
  },

  {
    id: "p25",
    name: "Retro Court Sneakers",
    category: "footwear",
    price: 3999,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 392,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "sale",
    desc: "Leather upper on a cupsole with a cushioned insole. A clean court silhouette that works with almost anything.",
    colors: ["#e8e2d8", "#12100e", "#c0392b"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    featured: true,
    sold: 1780,
  },
  {
    id: "p26",
    name: "Minimal Runner",
    category: "footwear",
    price: 3299,
    oldPrice: 4799,
    rating: 4.5,
    reviews: 214,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Engineered knit upper with a responsive foam midsole. Light enough for daily miles, clean enough for the street.",
    colors: ["#12100e", "#e8e2d8"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    isNew: true,
    sold: 960,
  },
  {
    id: "p27",
    name: "Chelsea Leather Boot",
    category: "footwear",
    price: 5499,
    oldPrice: 7999,
    rating: 4.8,
    reviews: 118,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=85",
    ],
    badge: "best",
    desc: "Full-grain leather with elastic gussets and a stacked leather heel. Goodyear-welted, so it can be resoled.",
    colors: ["#7a5c3e", "#12100e"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    featured: true,
    sold: 340,
  },
  {
    id: "p28",
    name: "Canvas Slip-On",
    category: "footwear",
    price: 1799,
    oldPrice: 2699,
    rating: 4.3,
    reviews: 288,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85",
    ],
    desc: "Heavy cotton canvas with a vulcanised rubber sole. Machine washable and endlessly re-wearable.",
    colors: ["#e8e2d8", "#121614"],
    sizes: ["6", "7", "8", "9", "10"],
    sold: 1120,
  },
];

/* --------------------------------------------------------------------------
   Small helpers
   -------------------------------------------------------------------------- */
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));

const reducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const money = (n: number): string => "₹" + n.toLocaleString("en-IN");

const discountPct = (p: Product): number =>
  Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);

const byId = (id: string): Product | undefined => PRODUCTS.find((p) => p.id === id);

const starsHtml = (rating: number): string => {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="bi bi-star-fill"></i>';
    else if (rating >= i - 0.5) html += '<i class="bi bi-star-half"></i>';
    else html += '<i class="bi bi-star"></i>';
  }
  return html;
};

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* --------------------------------------------------------------------------
   Persistence
   -------------------------------------------------------------------------- */
function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — cart simply won't persist */
  }
}

let cart: CartLine[] = readJson<CartLine[]>(CART_KEY, []);
let wishlist: string[] = readJson<string[]>(WISH_KEY, []);

/* --------------------------------------------------------------------------
   Toasts
   -------------------------------------------------------------------------- */
function toast(message: string, icon = "bi-check-circle-fill", variant = "success"): void {
  const stack = $("#toastStack");
  if (!stack) return;

  const el = document.createElement("div");
  el.className = `shop-toast shop-toast--${variant}`;
  el.innerHTML = `<i class="bi ${icon}"></i><span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);

  requestAnimationFrame(() => el.classList.add("is-visible"));

  window.setTimeout(() => {
    el.classList.remove("is-visible");
    window.setTimeout(() => el.remove(), 400);
  }, 2600);
}

/* --------------------------------------------------------------------------
   Product card component
   -------------------------------------------------------------------------- */
function productCardHtml(p: Product): string {
  const inWish = wishlist.indexOf(p.id) !== -1;
  const off = discountPct(p);

  const badge =
    p.badge === "sale"
      ? '<span class="badge-tag badge-tag--sale">Sale</span>'
      : p.badge === "new"
      ? '<span class="badge-tag badge-tag--new">New</span>'
      : p.badge === "best"
      ? '<span class="badge-tag badge-tag--best">Bestseller</span>'
      : "";

  return `
  <article class="product-card" data-product-card="${p.id}">
    <div class="product-media">
      <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" width="600" height="690" />
      <div class="product-badges">
        ${badge}
        ${off >= 30 ? `<span class="badge-tag badge-tag--sale">-${off}%</span>` : ""}
      </div>
      <button class="wish-btn ${inWish ? "is-active" : ""}" type="button"
              data-wish="${p.id}" aria-label="Save ${escapeHtml(p.name)} to wishlist"
              aria-pressed="${inWish}">
        <i class="bi ${inWish ? "bi-heart-fill" : "bi-heart"}"></i>
      </button>
      <div class="product-quick">
        <button class="quick-btn" type="button" data-add="${p.id}">
          <i class="bi bi-bag-plus"></i> Add to Cart
        </button>
        <button class="quick-btn quick-btn--icon" type="button" data-open-product="${p.id}"
                aria-label="Quick view ${escapeHtml(p.name)}">
          <i class="bi bi-eye"></i>
        </button>
      </div>
    </div>
    <div class="product-body">
      <div class="product-cat">${CATEGORY_LABELS[p.category]}</div>
      <h3 class="product-name">
        <a href="#" data-open-product="${p.id}">${escapeHtml(p.name)}</a>
      </h3>
      <div class="product-rating">
        <span class="stars" aria-label="${p.rating} out of 5">${starsHtml(p.rating)}</span>
        <span>${p.rating.toFixed(1)} (${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="price-now">${money(p.price)}</span>
        <span class="price-old">${money(p.oldPrice)}</span>
        <span class="price-off">-${off}%</span>
      </div>
    </div>
  </article>`;
}

function renderGrid(target: string | HTMLElement, list: Product[]): void {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;

  if (!list.length) {
    el.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <i class="bi bi-search"></i>
      <p>No products match your filters. Try a different category or search term.</p>
    </div>`;
    return;
  }
  el.innerHTML = list.map(productCardHtml).join("");
}

/* --------------------------------------------------------------------------
   Cart
   -------------------------------------------------------------------------- */
function cartCount(): number {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

function cartSubtotal(): number {
  return cart.reduce((sum, l) => {
    const p = byId(l.id);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

function addToCart(id: string, qty = 1, size?: string, color?: string): void {
  const product = byId(id);
  if (!product) return;

  const existing = cart.find((l) => l.id === id && l.size === size && l.color === color);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 20);
  } else {
    cart.push({ id, qty, size, color });
  }

  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges(true);
  toast(`${product.name} added to cart`, "bi-bag-check-fill");
}

function removeFromCart(index: number): void {
  cart.splice(index, 1);
  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges();
}

function setQty(index: number, qty: number): void {
  if (qty < 1) {
    removeFromCart(index);
    return;
  }
  cart[index].qty = Math.min(qty, 20);
  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges();
}

function renderCart(): void {
  const listEl = $("#cartItems");
  const emptyEl = $("#cartEmpty");
  const footEl = $("#cartFooter");
  const countEl = $("#cartDrawerCount");
  if (!listEl) return;

  if (countEl) countEl.textContent = String(cartCount());

  if (!cart.length) {
    listEl.innerHTML = "";
    emptyEl?.classList.remove("d-none");
    footEl?.classList.add("d-none");
    return;
  }

  emptyEl?.classList.add("d-none");
  footEl?.classList.remove("d-none");

  listEl.innerHTML = cart
    .map((line, i) => {
      const p = byId(line.id);
      if (!p) return "";
      const meta = [line.size ? `Size ${line.size}` : "", line.color ? "Selected colour" : ""]
        .filter(Boolean)
        .join(" · ");
      return `
      <div class="cart-item" data-cart-index="${i}">
        <div class="cart-thumb">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" width="76" height="92" />
        </div>
        <div class="cart-info">
          <h5>${escapeHtml(p.name)}</h5>
          <div class="ci-meta">${meta || CATEGORY_LABELS[p.category]}</div>
          <div class="cart-price">${money(p.price)}</div>
          <div class="qty-stepper">
            <button type="button" data-qty-dec="${i}" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>
            <span>${line.qty}</span>
            <button type="button" data-qty-inc="${i}" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>
          </div>
        </div>
        <button class="cart-remove" type="button" data-cart-remove="${i}" aria-label="Remove ${escapeHtml(p.name)}">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>`;
    })
    .join("");

  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const setText = (sel: string, value: string): void => {
    const el = $(sel);
    if (el) el.textContent = value;
  };

  setText("#cartSubtotal", money(subtotal));
  setText("#cartShipping", shipping === 0 ? "Free" : money(shipping));
  setText("#cartTotal", money(total));

  const fill = $("#freeShipFill");
  const note = $("#freeShipText");
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (fill) fill.style.width = pct + "%";
  if (note) {
    note.innerHTML =
      remaining > 0
        ? `Add <strong>${money(remaining)}</strong> more for free delivery`
        : `<strong>Free delivery unlocked</strong> — nice one.`;
  }
}

/* --------------------------------------------------------------------------
   Wishlist
   -------------------------------------------------------------------------- */
function toggleWish(id: string): void {
  const idx = wishlist.indexOf(id);
  const product = byId(id);
  if (idx === -1) {
    wishlist.push(id);
    toast(`${product ? product.name : "Item"} saved to wishlist`, "bi-heart-fill");
  } else {
    wishlist.splice(idx, 1);
    toast("Removed from wishlist", "bi-heart");
  }

  writeJson(WISH_KEY, wishlist);
  updateBadges(true);
  renderWishlist();
  syncWishButtons();
}

function syncWishButtons(): void {
  $$("[data-wish]").forEach((btn) => {
    const id = btn.getAttribute("data-wish") || "";
    const active = wishlist.indexOf(id) !== -1;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    const icon = btn.querySelector("i");
    if (icon) icon.className = `bi ${active ? "bi-heart-fill" : "bi-heart"}`;
  });
}

function renderWishlist(): void {
  const listEl = $("#wishItems");
  const emptyEl = $("#wishEmpty");
  const countEl = $("#wishDrawerCount");
  if (!listEl) return;

  if (countEl) countEl.textContent = String(wishlist.length);

  if (!wishlist.length) {
    listEl.innerHTML = "";
    emptyEl?.classList.remove("d-none");
    return;
  }

  emptyEl?.classList.add("d-none");

  listEl.innerHTML = wishlist
    .map((id) => {
      const p = byId(id);
      if (!p) return "";
      return `
      <div class="cart-item">
        <div class="cart-thumb">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" width="76" height="92" />
        </div>
        <div class="cart-info">
          <h5>${escapeHtml(p.name)}</h5>
          <div class="ci-meta">${CATEGORY_LABELS[p.category]}</div>
          <div class="cart-price">${money(p.price)}</div>
          <button class="btn btn-ink btn-sm-pill mt-2" type="button" data-wish-add="${p.id}">
            <i class="bi bi-bag-plus"></i> Move to Cart
          </button>
        </div>
        <button class="cart-remove" type="button" data-wish-remove="${p.id}" aria-label="Remove ${escapeHtml(p.name)}">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>`;
    })
    .join("");
}

/* --------------------------------------------------------------------------
   Badges
   -------------------------------------------------------------------------- */
function updateBadges(pop = false): void {
  const cartBadge = $("#cartCount");
  const wishBadge = $("#wishCount");
  const c = cartCount();
  const w = wishlist.length;

  if (cartBadge) {
    cartBadge.textContent = String(c);
    cartBadge.classList.toggle("is-visible", c > 0);
    if (pop && c > 0) {
      cartBadge.classList.remove("pop");
      void cartBadge.offsetWidth;
      cartBadge.classList.add("pop");
    }
  }

  if (wishBadge) {
    wishBadge.textContent = String(w);
    wishBadge.classList.toggle("is-visible", w > 0);
    if (pop && w > 0) {
      wishBadge.classList.remove("pop");
      void wishBadge.offsetWidth;
      wishBadge.classList.add("pop");
    }
  }
}

/* --------------------------------------------------------------------------
   Fly-to-cart animation
   -------------------------------------------------------------------------- */
function flyToCart(source: HTMLElement): void {
  if (reducedMotion()) return;
  const target = $("#cartBtn");
  if (!target) return;

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();

  const dot = document.createElement("div");
  dot.className = "fly-dot";
  dot.style.left = from.left + from.width / 2 - 9 + "px";
  dot.style.top = from.top + from.height / 2 - 9 + "px";
  document.body.appendChild(dot);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  dot.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) scale(1.3)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.3)`, opacity: 0 },
    ],
    { duration: 750, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
  ).onfinish = () => dot.remove();
}

/* --------------------------------------------------------------------------
   Product detail modal
   -------------------------------------------------------------------------- */
let modalState = { id: "", size: "", color: "" };

function openProduct(id: string): void {
  const p = byId(id);
  const modalEl = document.getElementById("productModal");
  if (!p || !modalEl) return;

  modalState = { id, size: p.sizes ? p.sizes[0] : "", color: p.colors[0] || "" };

  const setText = (sel: string, value: string): void => {
    const el = $(sel, modalEl);
    if (el) el.textContent = value;
  };

  const img = $<HTMLImageElement>("#pdImage", modalEl);
  if (img) {
    img.src = p.gallery[0] || p.image;
    img.alt = p.name;
  }

  setText("#pdCategory", CATEGORY_LABELS[p.category]);
  setText("#pdTitle", p.name);
  setText("#pdTitleText", p.name);
  setText("#pdDesc", p.desc);
  setText("#pdReviews", `(${p.reviews} reviews)`);
  setText("#pdRatingValue", p.rating.toFixed(1));

  const starsEl = $("#pdStars", modalEl);
  if (starsEl) starsEl.innerHTML = starsHtml(p.rating);

  const priceEl = $("#pdPrice", modalEl);
  if (priceEl) {
    priceEl.innerHTML = `
      <span class="price-now">${money(p.price)}</span>
      <span class="price-old">${money(p.oldPrice)}</span>
      <span class="price-off">-${discountPct(p)}% off</span>`;
  }

  const thumbs = $("#pdThumbs", modalEl);
  if (thumbs) {
    thumbs.innerHTML = p.gallery
      .map(
        (src, i) =>
          `<button class="pd-thumb ${i === 0 ? "is-active" : ""}" type="button" data-pd-thumb="${src}">
             <img src="${src}" alt="${escapeHtml(p.name)} view ${i + 1}" loading="lazy" width="64" height="76" />
           </button>`
      )
      .join("");
  }

  const swatches = $("#pdSwatches", modalEl);
  if (swatches) {
    swatches.innerHTML = p.colors
      .map(
        (c, i) =>
          `<button class="swatch ${i === 0 ? "is-active" : ""}" type="button"
                   style="background:${c}" data-pd-color="${c}" aria-label="Colour ${i + 1}"></button>`
      )
      .join("");
  }

  const sizes = $("#pdSizes", modalEl);
  if (sizes) {
    sizes.innerHTML = p.sizes
      ? p.sizes
          .map(
            (s, i) =>
              `<button class="size-opt ${i === 0 ? "is-active" : ""}" type="button" data-pd-size="${s}">${s}</button>`
          )
          .join("")
      : '<span style="font-size:.82rem;color:var(--muted)">One size</span>';
  }

  const wishBtn = $("#pdWish", modalEl);
  if (wishBtn) {
    const active = wishlist.indexOf(id) !== -1;
    wishBtn.classList.toggle("is-active", active);
    wishBtn.innerHTML = `<i class="bi ${active ? "bi-heart-fill" : "bi-heart"}"></i> ${active ? "Saved" : "Wishlist"}`;
  }

  const bs = (window as unknown as { bootstrap?: any }).bootstrap;
  bs?.Modal?.getOrCreateInstance(modalEl).show();
}

function initProductModal(): void {
  const modalEl = document.getElementById("productModal");
  if (!modalEl) return;

  modalEl.addEventListener("click", (e: Event) => {
    const target = e.target as HTMLElement;

    const thumb = target.closest<HTMLElement>("[data-pd-thumb]");
    if (thumb) {
      const src = thumb.getAttribute("data-pd-thumb") || "";
      const img = $<HTMLImageElement>("#pdImage", modalEl);
      if (img) img.src = src;
      $$(".pd-thumb", modalEl).forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");
      return;
    }

    const swatch = target.closest<HTMLElement>("[data-pd-color]");
    if (swatch) {
      modalState.color = swatch.getAttribute("data-pd-color") || "";
      $$(".swatch", modalEl).forEach((s) => s.classList.remove("is-active"));
      swatch.classList.add("is-active");
      return;
    }

    const size = target.closest<HTMLElement>("[data-pd-size]");
    if (size) {
      modalState.size = size.getAttribute("data-pd-size") || "";
      $$(".size-opt", modalEl).forEach((s) => s.classList.remove("is-active"));
      size.classList.add("is-active");
      return;
    }

    const addBtn = target.closest<HTMLElement>("[data-pd-add]");
    if (addBtn) {
      addToCart(modalState.id, 1, modalState.size || undefined, modalState.color || undefined);
      flyToCart(addBtn);
      return;
    }

    const wishBtn = target.closest<HTMLElement>("[data-pd-wish]");
    if (wishBtn) {
      toggleWish(modalState.id);
      const active = wishlist.indexOf(modalState.id) !== -1;
      wishBtn.classList.toggle("is-active", active);
      wishBtn.innerHTML = `<i class="bi ${active ? "bi-heart-fill" : "bi-heart"}"></i> ${active ? "Saved" : "Wishlist"}`;
    }
  });
}

/* --------------------------------------------------------------------------
   Global click delegation for product actions
   -------------------------------------------------------------------------- */
function initProductActions(): void {
  document.addEventListener("click", (e: Event) => {
    const target = e.target as HTMLElement;

    const addBtn = target.closest<HTMLElement>("[data-add]");
    if (addBtn) {
      e.preventDefault();
      const id = addBtn.getAttribute("data-add") || "";
      addToCart(id);
      flyToCart(addBtn);
      return;
    }

    const wishBtn = target.closest<HTMLElement>("[data-wish]");
    if (wishBtn) {
      e.preventDefault();
      toggleWish(wishBtn.getAttribute("data-wish") || "");
      return;
    }

    const openBtn = target.closest<HTMLElement>("[data-open-product]");
    if (openBtn) {
      e.preventDefault();
      openProduct(openBtn.getAttribute("data-open-product") || "");
      return;
    }

    const qtyInc = target.closest<HTMLElement>("[data-qty-inc]");
    if (qtyInc) {
      const i = Number(qtyInc.getAttribute("data-qty-inc"));
      if (cart[i]) setQty(i, cart[i].qty + 1);
      return;
    }

    const qtyDec = target.closest<HTMLElement>("[data-qty-dec]");
    if (qtyDec) {
      const i = Number(qtyDec.getAttribute("data-qty-dec"));
      if (cart[i]) setQty(i, cart[i].qty - 1);
      return;
    }

    const removeBtn = target.closest<HTMLElement>("[data-cart-remove]");
    if (removeBtn) {
      const i = Number(removeBtn.getAttribute("data-cart-remove"));
      const row = removeBtn.closest<HTMLElement>(".cart-item");
      row?.classList.add("is-removing");
      window.setTimeout(() => removeFromCart(i), 200);
      return;
    }

    const wishRemove = target.closest<HTMLElement>("[data-wish-remove]");
    if (wishRemove) {
      toggleWish(wishRemove.getAttribute("data-wish-remove") || "");
      return;
    }

    const wishAdd = target.closest<HTMLElement>("[data-wish-add]");
    if (wishAdd) {
      const id = wishAdd.getAttribute("data-wish-add") || "";
      addToCart(id);
      toggleWish(id);
      return;
    }
  });
}

/* --------------------------------------------------------------------------
   Drawers
   -------------------------------------------------------------------------- */
function initDrawers(): void {
  const bs = (window as unknown as { bootstrap?: any }).bootstrap;

  const open = (id: string): void => {
    const el = document.getElementById(id);
    if (el && bs?.Offcanvas) bs.Offcanvas.getOrCreateInstance(el).show();
  };

  $("#cartBtn")?.addEventListener("click", () => open("cartDrawer"));
  $("#wishBtn")?.addEventListener("click", () => open("wishDrawer"));

  $$("[data-open-cart]").forEach((b) =>
    b.addEventListener("click", () => open("cartDrawer"))
  );
  $$("[data-open-wish]").forEach((b) =>
    b.addEventListener("click", () => open("wishDrawer"))
  );

  // Checkout button inside the cart drawer
  $("#checkoutBtn")?.addEventListener("click", () => {
    const cartEl = document.getElementById("cartDrawer");
    if (cartEl && bs?.Offcanvas) bs.Offcanvas.getOrCreateInstance(cartEl).hide();
    window.setTimeout(() => {
      const modalEl = document.getElementById("checkoutModal");
      if (modalEl && bs?.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    }, 320);
  });
}

/* --------------------------------------------------------------------------
   Search overlay
   -------------------------------------------------------------------------- */
function initSearch(): void {
  const overlay = $("#searchOverlay");
  const input = $<HTMLInputElement>("#searchInput");
  const results = $("#searchResults");
  if (!overlay || !input || !results) return;

  const openSearch = (): void => {
    overlay.classList.add("is-open");
    document.body.classList.add("no-scroll");
    window.setTimeout(() => input.focus(), 260);
  };

  const closeSearch = (): void => {
    overlay.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  };

  $$("[data-open-search]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.preventDefault();
      openSearch();
    })
  );

  $("#searchClose")?.addEventListener("click", closeSearch);

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  const run = (): void => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.innerHTML = "";
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        CATEGORY_LABELS[p.category].toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    ).slice(0, 8);

    if (!matches.length) {
      results.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:2rem 1rem">
        <i class="bi bi-search"></i><p>No products found for “${escapeHtml(input.value)}”.</p></div>`;
      return;
    }

    results.innerHTML = matches
      .map(
        (p) => `
      <button class="search-result" type="button" data-search-open="${p.id}">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" width="48" height="58" />
        <div>
          <h6>${escapeHtml(p.name)}</h6>
          <span>${money(p.price)}</span>
        </div>
      </button>`
      )
      .join("");
  };

  input.addEventListener("input", run);

  results.addEventListener("click", (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-search-open]");
    if (!btn) return;
    closeSearch();
    window.setTimeout(() => openProduct(btn.getAttribute("data-search-open") || ""), 200);
  });

  $$("[data-search-term]").forEach((b) =>
    b.addEventListener("click", () => {
      input.value = b.getAttribute("data-search-term") || "";
      run();
      input.focus();
    })
  );
}

/* --------------------------------------------------------------------------
   Featured / trending / new arrivals rendering
   -------------------------------------------------------------------------- */
let trendingCategory = "all";
let trendingSort = "popular";

function renderTrending(): void {
  const grid = $("#trendingGrid");
  if (!grid) return;

  let list = PRODUCTS.slice();

  if (trendingCategory !== "all") {
    list = list.filter((p) => p.category === trendingCategory);
  }

  switch (trendingSort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      list.sort((a, b) => discountPct(b) - discountPct(a));
      break;
    default:
      list.sort((a, b) => b.sold - a.sold);
  }

  renderGrid(grid, list);

  const countEl = $("#trendingCount");
  if (countEl) countEl.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
}

function initTrendingControls(): void {
  const chips = $$<HTMLButtonElement>("[data-category-filter]");
  const sort = $<HTMLSelectElement>("#sortSelect");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      trendingCategory = chip.getAttribute("data-category-filter") || "all";
      renderTrending();
    });
  });

  sort?.addEventListener("change", () => {
    trendingSort = sort.value;
    renderTrending();
  });
}

function renderNewArrivals(): void {
  const track = $("#newArrivalsInner");
  if (!track) return;

  const list = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const chunkSize = 4;
  const slides: Product[][] = [];
  for (let i = 0; i < list.length; i += chunkSize) slides.push(list.slice(i, i + chunkSize));

  track.innerHTML = slides
    .map(
      (group, i) => `
    <div class="carousel-item ${i === 0 ? "active" : ""}">
      <div class="row g-3">
        ${group
          .map(
            (p) => `<div class="col-6 col-lg-3">${productCardHtml(p)}</div>`
          )
          .join("")}
      </div>
    </div>`
    )
    .join("");

  const indicators = $("#newArrivalsIndicators");
  if (indicators) {
    indicators.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" data-bs-target="#newArrivalsCarousel" data-bs-slide-to="${i}"
             ${i === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Slide ${i + 1}"></button>`
      )
      .join("");
  }
}

/* --------------------------------------------------------------------------
   Countdown timer
   -------------------------------------------------------------------------- */
function initCountdown(): void {
  const nodes = $$<HTMLElement>("[data-countdown]");
  if (!nodes.length) return;

  let deadline = Number(localStorage.getItem(DEADLINE_KEY) || 0);
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + 2 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000;
    try {
      localStorage.setItem(DEADLINE_KEY, String(deadline));
    } catch {
      /* ignore */
    }
  }

  const pad = (n: number): string => String(n).padStart(2, "0");

  const tick = (): void => {
    const diff = Math.max(0, deadline - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    nodes.forEach((node) => {
      const d = $("[data-cd-days]", node);
      const h = $("[data-cd-hours]", node);
      const m = $("[data-cd-mins]", node);
      const s = $("[data-cd-secs]", node);
      if (d) d.textContent = pad(days);
      if (h) h.textContent = pad(hours);
      if (m) m.textContent = pad(mins);
      if (s) s.textContent = pad(secs);
    });
  };

  tick();
  window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   Checkout demo
   -------------------------------------------------------------------------- */
function initCheckout(): void {
  const modalEl = document.getElementById("checkoutModal");
  if (!modalEl) return;

  const panels = $$<HTMLElement>("[data-checkout-panel]", modalEl);
  const dots = $$<HTMLElement>("[data-step-dot]", modalEl);

  const goTo = (step: number): void => {
    panels.forEach((p) => {
      p.classList.toggle("is-active", Number(p.getAttribute("data-checkout-panel")) === step);
    });
    dots.forEach((d) => {
      const n = Number(d.getAttribute("data-step-dot"));
      d.classList.toggle("is-active", n === step);
      d.classList.toggle("is-done", n < step);
    });
    modalEl.scrollTop = 0;
  };

  const validateShipping = (): boolean => {
    const fields = $$<HTMLInputElement>("[data-ship-required]", modalEl);
    let ok = true;

    fields.forEach((f) => {
      const value = f.value.trim();
      let valid = value.length > 0;

      if (valid && f.type === "email") valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
      if (valid && f.name === "phone") valid = /^[+]?[\d\s\-()]{10,16}$/.test(value);
      if (valid && f.name === "pincode") valid = /^\d{5,6}$/.test(value);

      f.classList.toggle("is-invalid", !valid);
      f.classList.toggle("is-valid", valid);
      if (!valid) ok = false;
    });

    return ok;
  };

  const renderSummary = (): void => {
    const box = $("#checkoutSummary", modalEl);
    if (!box) return;

    const subtotal = cartSubtotal();
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;

    box.innerHTML = `
      <div class="order-line"><span>Items (${cartCount()})</span><span>${money(subtotal)}</span></div>
      <div class="order-line"><span>Delivery</span><span>${shipping === 0 ? "Free" : money(shipping)}</span></div>
      <div class="order-line" style="border-top:1px solid var(--line);margin-top:.4rem;padding-top:.6rem">
        <span style="color:var(--ink);font-weight:700">Total</span>
        <span style="font-size:1.05rem">${money(total)}</span>
      </div>`;
  };

  $("#toPayment")?.addEventListener("click", () => {
    if (!cart.length) {
      toast("Your cart is empty", "bi-exclamation-circle-fill", "error");
      return;
    }
    if (!validateShipping()) {
      toast("Please complete the delivery details", "bi-exclamation-circle-fill", "error");
      return;
    }
    renderSummary();
    goTo(2);
  });

  $("#backToShipping")?.addEventListener("click", () => goTo(1));

  $$("[data-pay-option]", modalEl).forEach((opt) => {
    opt.addEventListener("click", () => {
      $$("[data-pay-option]", modalEl).forEach((o) => o.classList.remove("is-selected"));
      opt.classList.add("is-selected");
    });
  });

  $("#placeOrder")?.addEventListener("click", () => {
    if (!cart.length) {
      toast("Your cart is empty", "bi-exclamation-circle-fill", "error");
      return;
    }

    const btn = $("#placeOrder") as HTMLButtonElement | null;
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-arrow-repeat spin"></i> Processing…';
    }

    window.setTimeout(() => {
      const orderNo =
        "SHP-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(100000 + Math.random() * 900000);

      const orderEl = $("#orderNumber");
      if (orderEl) orderEl.textContent = orderNo;

      const totalEl = $("#orderTotal");
      const subtotal = cartSubtotal();
      const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
      if (totalEl) totalEl.textContent = money(subtotal + shipping);

      cart = [];
      writeJson(CART_KEY, cart);
      renderCart();
      updateBadges();

      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="bi bi-lock-fill"></i> Place Order';
      }

      goTo(3);
      toast("Order placed — demo only", "bi-bag-check-fill");
    }, 1200);
  });

  $("#continueShopping")?.addEventListener("click", () => {
    const bs = (window as unknown as { bootstrap?: any }).bootstrap;
    bs?.Modal?.getOrCreateInstance(modalEl).hide();
    window.setTimeout(() => goTo(1), 400);
  });
}

/* --------------------------------------------------------------------------
   Newsletter
   -------------------------------------------------------------------------- */
function initNewsletter(): void {
  const form = $<HTMLFormElement>("#newsletterForm");
  if (!form) return;

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();
    const input = $<HTMLInputElement>("#newsletterEmail", form);
    if (!input) return;

    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);

    if (!valid) {
      input.classList.add("is-invalid");
      toast("Enter a valid email address", "bi-exclamation-circle-fill", "error");
      return;
    }

    input.classList.remove("is-invalid");
    input.value = "";
    toast("You're subscribed — demo only, no emails are sent", "bi-envelope-check-fill");
  });
}

/* --------------------------------------------------------------------------
   Header / nav / announcement
   -------------------------------------------------------------------------- */
function initHeader(): void {
  const header = $(".site-header");
  if (!header) return;

  const onScroll = (): void => {
    header.classList.toggle("is-stuck", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileNav(): void {
  const toggle = $(".nav-toggle");
  const drawer = $(".mobile-nav");
  const backdrop = $(".nav-backdrop");
  const closeBtn = $(".mobile-nav-close");
  if (!toggle || !drawer) return;

  const open = (): void => {
    drawer.classList.add("is-open");
    backdrop?.classList.add("is-open");
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };

  const close = (): void => {
    drawer.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    drawer.classList.contains("is-open") ? close() : open();
  });

  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  $$(".mobile-nav a").forEach((a) => a.addEventListener("click", close));

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) close();
  });
}

function initAnnouncement(): void {
  const bar = $("#announcementBar");
  const close = $("#announcementClose");
  if (!bar || !close) return;

  close.addEventListener("click", () => {
    bar.style.display = "none";
  });
}

function initCategoryJump(): void {
  $$("[data-cat-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-cat-jump") || "all";
      const chips = $$("[data-category-filter]");
      chips.forEach((c) => {
        const isMatch = c.getAttribute("data-category-filter") === cat;
        c.classList.toggle("is-active", isMatch);
        c.setAttribute("aria-pressed", String(isMatch));
      });
      trendingCategory = cat;
      renderTrending();
    });
  });
}

function initYear(): void {
  const el = $("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initActiveNav(): void {
  const path = window.location.pathname.split("/").pop() || "index.html";
  $$(".nav-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0];
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */
function initReveal(): void {
  const items = $$("[data-reveal], [data-stagger]");
  if (!items.length) return;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Image fallback
   -------------------------------------------------------------------------- */
function initImageFallback(): void {
  const FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="690" viewBox="0 0 600 690">
        <rect width="600" height="690" fill="#f3efe9"/>
        <text x="300" y="340" fill="#b8afa2" font-family="Arial,Helvetica,sans-serif"
              font-size="18" letter-spacing="4" text-anchor="middle">SHOPORA</text>
        <text x="300" y="370" fill="#cfc7bb" font-family="Arial,Helvetica,sans-serif"
              font-size="12" letter-spacing="2" text-anchor="middle">IMAGE UNAVAILABLE</text>
      </svg>`
    );

  document.addEventListener(
    "error",
    (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK;
    },
    true
  );
}

/* --------------------------------------------------------------------------
   Carousels
   -------------------------------------------------------------------------- */
function initCarousels(): void {
  const bs = (window as unknown as { bootstrap?: any }).bootstrap;
  if (!bs?.Carousel) return;

  $$<HTMLElement>(".carousel").forEach((el) => {
    const instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 5000),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (reducedMotion()) instance.pause();
  });
}

/* --------------------------------------------------------------------------
   Projects page: filters + modal
   -------------------------------------------------------------------------- */
function initProjectFilters(): void {
  const buttons = $$<HTMLButtonElement>("[data-project-filter]");
  const cards = $$<HTMLElement>("[data-project-col]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      const filter = btn.getAttribute("data-project-filter") || "all";
      cards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || cats.indexOf(filter) !== -1;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

function initProjectModal(): void {
  const triggers = $$<HTMLElement>("[data-project-open]");
  const modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      let data: Record<string, unknown> | null = null;
      try {
        data = JSON.parse(trigger.getAttribute("data-project") || "null");
      } catch {
        data = null;
      }
      if (!data) return;

      const setText = (sel: string, value: string): void => {
        const el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      const img = $<HTMLImageElement>("#projectModalImage", modalEl);
      if (img) {
        img.src = String(data.image || "");
        img.alt = String(data.title || "");
      }

      setText("#projectModalTitle", String(data.title || ""));
      setText("#projectModalCategory", String(data.category || ""));
      setText("#projectModalOverview", String(data.overview || ""));

      const features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = ((data.features as string[]) || [])
          .map((f) => `<li><i class="bi bi-check2-circle"></i><span>${f}</span></li>`)
          .join("");
      }

      const tech = $("#projectModalTech", modalEl);
      if (tech) {
        tech.innerHTML = ((data.tech as string[]) || [])
          .map((t) => `<span>${t}</span>`)
          .join("");
      }

      const demoWrap = $("#projectModalDemoWrap", modalEl);
      const demoLink = $<HTMLAnchorElement>("#projectModalDemo", modalEl);
      if (demoWrap && demoLink) {
        if (data.demo) {
          demoWrap.classList.remove("d-none");
          demoLink.href = String(data.demo);
        } else {
          demoWrap.classList.add("d-none");
          demoLink.href = "#";
        }
      }

      const bs = (window as unknown as { bootstrap?: any }).bootstrap;
      bs?.Modal?.getOrCreateInstance(modalEl).show();
    });
  });
}

/* --------------------------------------------------------------------------
   Enquiry form (business / bulk orders)
   -------------------------------------------------------------------------- */
function initEnquiryForm(): void {
  const form = $<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = $("#formSuccess");
  const errorBox = $("#formError");
  const submitBtn = $<HTMLButtonElement>("#submitBtn", form);

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  const fields = $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    "input[name], select[name], textarea[name]",
    form
  ).filter((f) => f.type !== "checkbox" && f.type !== "submit");

  const mark = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, valid: boolean, message: string): boolean => {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    const feedback = field.parentElement?.querySelector<HTMLElement>(".invalid-feedback");
    if (feedback && message) feedback.textContent = message;
    return valid;
  };

  const validate = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    const value = field.value.trim();
    const name = field.name;

    if (field.hasAttribute("required") && !value) {
      return mark(field, false, "This field is required.");
    }
    if (name === "email" && value && !emailRe.test(value)) {
      return mark(field, false, "Enter a valid email address.");
    }
    if (name === "mobile" && value && !phoneRe.test(value)) {
      return mark(field, false, "Enter a valid mobile number (10–15 digits).");
    }
    if (name === "quantity" && value) {
      const n = Number(value);
      if (Number.isNaN(n) || n < 1) return mark(field, false, "Enter a quantity of 1 or more.");
    }
    if (value) return mark(field, true, "");
    field.classList.remove("is-invalid", "is-valid");
    return true;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validate(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();
    successBox?.classList.remove("show");
    errorBox?.classList.remove("show");

    let valid = true;
    fields.forEach((f) => {
      if (!validate(f)) valid = false;
    });

    const consent = $<HTMLInputElement>("#consent");
    if (consent && !consent.checked) {
      consent.classList.add("is-invalid");
      valid = false;
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      const first = $<HTMLElement>(".is-invalid", form);
      first?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      errorBox?.classList.add("show");
      if (errorBox) {
        errorBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill"></i><span>Please fix the highlighted fields and try again.</span>';
      }
      return;
    }

    const payload = {
      name: ($<HTMLInputElement>("#fullName")?.value || "").trim(),
      email: ($<HTMLInputElement>("#email")?.value || "").trim(),
      mobile: ($<HTMLInputElement>("#mobile")?.value || "").trim(),
      company: ($<HTMLInputElement>("#company")?.value || "").trim(),
      category: ($<HTMLSelectElement>("#productCategory")?.value || "").trim(),
      quantity: ($<HTMLInputElement>("#quantity")?.value || "").trim(),
      budget: ($<HTMLSelectElement>("#budget")?.value || "").trim(),
      message: ($<HTMLTextAreaElement>("#message")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="bi bi-arrow-repeat spin"></i> Sending…';
    }

    // DEMO MODE — no backend is connected. Nothing is transmitted or stored.
    // eslint-disable-next-line no-console
    console.info("[Shopora] Enquiry captured locally (demo mode):", payload);

    window.setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-send-fill"></i> Submit Enquiry';
      }

      if (successBox) {
        successBox.classList.add("show");
        successBox.innerHTML = `<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ${
          payload.name.split(" ")[0] || "there"
        }!</strong> Your enquiry has been validated. <em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint.</span>`;
        successBox.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      }

      form.reset();
      fields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
      consent?.classList.remove("is-invalid");
    }, 900);
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot(): void {
  initHeader();
  initMobileNav();
  initAnnouncement();
  initActiveNav();
  initImageFallback();
  initReveal();
  initCountdown();
  initProductActions();
  initProductModal();
  initDrawers();
  initSearch();
  initTrendingControls();
  initCategoryJump();
  initYear();
  initCheckout();
  initNewsletter();
  initCarousels();
  initProjectFilters();
  initProjectModal();
  initEnquiryForm();

  // Catalogue rendering
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  renderGrid("#featuredGrid", featured);
  renderTrending();
  renderNewArrivals();

  // Restore persisted state
  renderCart();
  renderWishlist();
  updateBadges();
  syncWishButtons();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
