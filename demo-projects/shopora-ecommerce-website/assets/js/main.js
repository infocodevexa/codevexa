/* ==========================================================================
   SHOPORA — main.js
   Compiled output of assets/ts/main.ts  (target: ES2019)
   Do not edit by hand — edit main.ts and re-run `npx tsc`.
   ========================================================================== */
"use strict";

var CART_KEY = "shopora_cart_v1";
var WISH_KEY = "shopora_wish_v1";
var DEADLINE_KEY = "shopora_offer_deadline_v1";

var FREE_SHIPPING_THRESHOLD = 999;
var SHIPPING_FEE = 79;

var CATEGORY_LABELS = {
  fashion: "Fashion",
  electronics: "Electronics",
  accessories: "Accessories",
  home: "Home & Living",
  beauty: "Beauty",
  footwear: "Footwear",
};

/* --------------------------------------------------------------------------
   Product catalogue (demo data)
   -------------------------------------------------------------------------- */
var PRODUCTS = [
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
    name: 'Ultrabook 14" Laptop',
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
   Helpers
   -------------------------------------------------------------------------- */
function $(sel, root) {
  return (root || document).querySelector(sel);
}

function $$(sel, root) {
  return Array.prototype.slice.call((root || document).querySelectorAll(sel));
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function money(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function discountPct(p) {
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

function byId(id) {
  return PRODUCTS.find(function (p) {
    return p.id === id;
  });
}

function starsHtml(rating) {
  var html = "";
  for (var i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="bi bi-star-fill"></i>';
    else if (rating >= i - 0.5) html += '<i class="bi bi-star-half"></i>';
    else html += '<i class="bi bi-star"></i>';
  }
  return html;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* --------------------------------------------------------------------------
   Persistence
   -------------------------------------------------------------------------- */
function readJson(key, fallback) {
  try {
    var raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* storage unavailable */
  }
}

var cart = readJson(CART_KEY, []);
var wishlist = readJson(WISH_KEY, []);

/* --------------------------------------------------------------------------
   Toasts
   -------------------------------------------------------------------------- */
function toast(message, icon, variant) {
  var stack = $("#toastStack");
  if (!stack) return;

  var el = document.createElement("div");
  el.className = "shop-toast shop-toast--" + (variant || "success");
  el.innerHTML = '<i class="bi ' + (icon || "bi-check-circle-fill") + '"></i><span>' + escapeHtml(message) + "</span>";
  stack.appendChild(el);

  requestAnimationFrame(function () {
    el.classList.add("is-visible");
  });

  window.setTimeout(function () {
    el.classList.remove("is-visible");
    window.setTimeout(function () {
      el.remove();
    }, 400);
  }, 2600);
}

/* --------------------------------------------------------------------------
   Product card component
   -------------------------------------------------------------------------- */
function productCardHtml(p) {
  var inWish = wishlist.indexOf(p.id) !== -1;
  var off = discountPct(p);

  var badge = "";
  if (p.badge === "sale") badge = '<span class="badge-tag badge-tag--sale">Sale</span>';
  else if (p.badge === "new") badge = '<span class="badge-tag badge-tag--new">New</span>';
  else if (p.badge === "best") badge = '<span class="badge-tag badge-tag--best">Bestseller</span>';

  return (
    '<article class="product-card" data-product-card="' + p.id + '">' +
      '<div class="product-media">' +
        '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="600" height="690" />' +
        '<div class="product-badges">' +
          badge +
          (off >= 30 ? '<span class="badge-tag badge-tag--sale">-' + off + "%</span>" : "") +
        "</div>" +
        '<button class="wish-btn ' + (inWish ? "is-active" : "") + '" type="button" ' +
          'data-wish="' + p.id + '" aria-label="Save ' + escapeHtml(p.name) + ' to wishlist" ' +
          'aria-pressed="' + inWish + '"><i class="bi ' + (inWish ? "bi-heart-fill" : "bi-heart") + '"></i></button>' +
        '<div class="product-quick">' +
          '<button class="quick-btn" type="button" data-add="' + p.id + '">' +
            '<i class="bi bi-bag-plus"></i> Add to Cart</button>' +
          '<button class="quick-btn quick-btn--icon" type="button" data-open-product="' + p.id + '" ' +
            'aria-label="Quick view ' + escapeHtml(p.name) + '"><i class="bi bi-eye"></i></button>' +
        "</div>" +
      "</div>" +
      '<div class="product-body">' +
        '<div class="product-cat">' + CATEGORY_LABELS[p.category] + "</div>" +
        '<h3 class="product-name"><a href="#" data-open-product="' + p.id + '">' + escapeHtml(p.name) + "</a></h3>" +
        '<div class="product-rating">' +
          '<span class="stars" aria-label="' + p.rating + ' out of 5">' + starsHtml(p.rating) + "</span>" +
          "<span>" + p.rating.toFixed(1) + " (" + p.reviews + ")</span>" +
        "</div>" +
        '<div class="product-price">' +
          '<span class="price-now">' + money(p.price) + "</span>" +
          '<span class="price-old">' + money(p.oldPrice) + "</span>" +
          '<span class="price-off">-' + off + "%</span>" +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function renderGrid(target, list) {
  var el = typeof target === "string" ? $(target) : target;
  if (!el) return;

  if (!list.length) {
    el.innerHTML =
      '<div class="empty-state" style="grid-column:1/-1">' +
      '<i class="bi bi-search"></i>' +
      "<p>No products match your filters. Try a different category or search term.</p></div>";
    return;
  }
  el.innerHTML = list.map(productCardHtml).join("");
}

/* --------------------------------------------------------------------------
   Cart
   -------------------------------------------------------------------------- */
function cartCount() {
  return cart.reduce(function (sum, l) {
    return sum + l.qty;
  }, 0);
}

function cartSubtotal() {
  return cart.reduce(function (sum, l) {
    var p = byId(l.id);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

function addToCart(id, qty, size, color) {
  var product = byId(id);
  if (!product) return;
  qty = qty || 1;

  var existing = cart.find(function (l) {
    return l.id === id && l.size === size && l.color === color;
  });

  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 20);
  } else {
    cart.push({ id: id, qty: qty, size: size, color: color });
  }

  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges(true);
  toast(product.name + " added to cart", "bi-bag-check-fill");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges();
}

function setQty(index, qty) {
  if (qty < 1) {
    removeFromCart(index);
    return;
  }
  cart[index].qty = Math.min(qty, 20);
  writeJson(CART_KEY, cart);
  renderCart();
  updateBadges();
}

function renderCart() {
  var listEl = $("#cartItems");
  var emptyEl = $("#cartEmpty");
  var footEl = $("#cartFooter");
  var countEl = $("#cartDrawerCount");
  if (!listEl) return;

  if (countEl) countEl.textContent = String(cartCount());

  if (!cart.length) {
    listEl.innerHTML = "";
    if (emptyEl) emptyEl.classList.remove("d-none");
    if (footEl) footEl.classList.add("d-none");
    return;
  }

  if (emptyEl) emptyEl.classList.add("d-none");
  if (footEl) footEl.classList.remove("d-none");

  listEl.innerHTML = cart
    .map(function (line, i) {
      var p = byId(line.id);
      if (!p) return "";
      var meta = [line.size ? "Size " + line.size : "", line.color ? "Selected colour" : ""]
        .filter(Boolean)
        .join(" · ");
      return (
        '<div class="cart-item" data-cart-index="' + i + '">' +
          '<div class="cart-thumb"><img src="' + p.image + '" alt="' + escapeHtml(p.name) +
            '" loading="lazy" width="76" height="92" /></div>' +
          '<div class="cart-info">' +
            "<h5>" + escapeHtml(p.name) + "</h5>" +
            '<div class="ci-meta">' + (meta || CATEGORY_LABELS[p.category]) + "</div>" +
            '<div class="cart-price">' + money(p.price) + "</div>" +
            '<div class="qty-stepper">' +
              '<button type="button" data-qty-dec="' + i + '" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>' +
              "<span>" + line.qty + "</span>" +
              '<button type="button" data-qty-inc="' + i + '" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>' +
            "</div>" +
          "</div>" +
          '<button class="cart-remove" type="button" data-cart-remove="' + i + '" aria-label="Remove ' +
            escapeHtml(p.name) + '"><i class="bi bi-x-lg"></i></button>' +
        "</div>"
      );
    })
    .join("");

  var subtotal = cartSubtotal();
  var shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  var total = subtotal + shipping;

  var setText = function (sel, value) {
    var el = $(sel);
    if (el) el.textContent = value;
  };

  setText("#cartSubtotal", money(subtotal));
  setText("#cartShipping", shipping === 0 ? "Free" : money(shipping));
  setText("#cartTotal", money(total));

  var fill = $("#freeShipFill");
  var note = $("#freeShipText");
  var remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  var pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (fill) fill.style.width = pct + "%";
  if (note) {
    note.innerHTML =
      remaining > 0
        ? "Add <strong>" + money(remaining) + "</strong> more for free delivery"
        : "<strong>Free delivery unlocked</strong> — nice one.";
  }
}

/* --------------------------------------------------------------------------
   Wishlist
   -------------------------------------------------------------------------- */
function toggleWish(id) {
  var idx = wishlist.indexOf(id);
  var product = byId(id);

  if (idx === -1) {
    wishlist.push(id);
    toast((product ? product.name : "Item") + " saved to wishlist", "bi-heart-fill");
  } else {
    wishlist.splice(idx, 1);
    toast("Removed from wishlist", "bi-heart");
  }

  writeJson(WISH_KEY, wishlist);
  updateBadges(true);
  renderWishlist();
  syncWishButtons();
}

function syncWishButtons() {
  $$("[data-wish]").forEach(function (btn) {
    var id = btn.getAttribute("data-wish") || "";
    var active = wishlist.indexOf(id) !== -1;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    var icon = btn.querySelector("i");
    if (icon) icon.className = "bi " + (active ? "bi-heart-fill" : "bi-heart");
  });
}

function renderWishlist() {
  var listEl = $("#wishItems");
  var emptyEl = $("#wishEmpty");
  var countEl = $("#wishDrawerCount");
  if (!listEl) return;

  if (countEl) countEl.textContent = String(wishlist.length);

  if (!wishlist.length) {
    listEl.innerHTML = "";
    if (emptyEl) emptyEl.classList.remove("d-none");
    return;
  }

  if (emptyEl) emptyEl.classList.add("d-none");

  listEl.innerHTML = wishlist
    .map(function (id) {
      var p = byId(id);
      if (!p) return "";
      return (
        '<div class="cart-item">' +
          '<div class="cart-thumb"><img src="' + p.image + '" alt="' + escapeHtml(p.name) +
            '" loading="lazy" width="76" height="92" /></div>' +
          '<div class="cart-info">' +
            "<h5>" + escapeHtml(p.name) + "</h5>" +
            '<div class="ci-meta">' + CATEGORY_LABELS[p.category] + "</div>" +
            '<div class="cart-price">' + money(p.price) + "</div>" +
            '<button class="btn btn-ink btn-sm-pill mt-2" type="button" data-wish-add="' + p.id + '">' +
              '<i class="bi bi-bag-plus"></i> Move to Cart</button>' +
          "</div>" +
          '<button class="cart-remove" type="button" data-wish-remove="' + p.id + '" aria-label="Remove ' +
            escapeHtml(p.name) + '"><i class="bi bi-x-lg"></i></button>' +
        "</div>"
      );
    })
    .join("");
}

/* --------------------------------------------------------------------------
   Badges
   -------------------------------------------------------------------------- */
function updateBadges(pop) {
  var cartBadge = $("#cartCount");
  var wishBadge = $("#wishCount");
  var c = cartCount();
  var w = wishlist.length;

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
function flyToCart(source) {
  if (reducedMotion()) return;
  var target = $("#cartBtn");
  if (!target) return;

  var from = source.getBoundingClientRect();
  var to = target.getBoundingClientRect();

  var dot = document.createElement("div");
  dot.className = "fly-dot";
  dot.style.left = from.left + from.width / 2 - 9 + "px";
  dot.style.top = from.top + from.height / 2 - 9 + "px";
  document.body.appendChild(dot);

  var dx = to.left + to.width / 2 - (from.left + from.width / 2);
  var dy = to.top + to.height / 2 - (from.top + from.height / 2);

  var anim = dot.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: "translate(" + dx * 0.5 + "px, " + (dy * 0.5 - 90) + "px) scale(1.3)", opacity: 1, offset: 0.55 },
      { transform: "translate(" + dx + "px, " + dy + "px) scale(0.3)", opacity: 0 },
    ],
    { duration: 750, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
  );

  anim.onfinish = function () {
    dot.remove();
  };
}

/* --------------------------------------------------------------------------
   Product detail modal
   -------------------------------------------------------------------------- */
var modalState = { id: "", size: "", color: "" };

function openProduct(id) {
  var p = byId(id);
  var modalEl = document.getElementById("productModal");
  if (!p || !modalEl) return;

  modalState = { id: id, size: p.sizes ? p.sizes[0] : "", color: p.colors[0] || "" };

  var setText = function (sel, value) {
    var el = $(sel, modalEl);
    if (el) el.textContent = value;
  };

  var img = $("#pdImage", modalEl);
  if (img) {
    img.src = p.gallery[0] || p.image;
    img.alt = p.name;
  }

  setText("#pdCategory", CATEGORY_LABELS[p.category]);
  setText("#pdTitle", p.name);
  setText("#pdTitleText", p.name);
  setText("#pdDesc", p.desc);
  setText("#pdReviews", "(" + p.reviews + " reviews)");
  setText("#pdRatingValue", p.rating.toFixed(1));

  var starsEl = $("#pdStars", modalEl);
  if (starsEl) starsEl.innerHTML = starsHtml(p.rating);

  var priceEl = $("#pdPrice", modalEl);
  if (priceEl) {
    priceEl.innerHTML =
      '<span class="price-now">' + money(p.price) + "</span>" +
      '<span class="price-old">' + money(p.oldPrice) + "</span>" +
      '<span class="price-off">-' + discountPct(p) + "% off</span>";
  }

  var thumbs = $("#pdThumbs", modalEl);
  if (thumbs) {
    thumbs.innerHTML = p.gallery
      .map(function (src, i) {
        return (
          '<button class="pd-thumb ' + (i === 0 ? "is-active" : "") + '" type="button" data-pd-thumb="' + src + '">' +
          '<img src="' + src + '" alt="' + escapeHtml(p.name) + " view " + (i + 1) +
          '" loading="lazy" width="64" height="76" /></button>'
        );
      })
      .join("");
  }

  var swatches = $("#pdSwatches", modalEl);
  if (swatches) {
    swatches.innerHTML = p.colors
      .map(function (c, i) {
        return (
          '<button class="swatch ' + (i === 0 ? "is-active" : "") + '" type="button" ' +
          'style="background:' + c + '" data-pd-color="' + c + '" aria-label="Colour ' + (i + 1) + '"></button>'
        );
      })
      .join("");
  }

  var sizes = $("#pdSizes", modalEl);
  if (sizes) {
    sizes.innerHTML = p.sizes
      ? p.sizes
          .map(function (s, i) {
            return (
              '<button class="size-opt ' + (i === 0 ? "is-active" : "") + '" type="button" data-pd-size="' + s + '">' +
              s + "</button>"
            );
          })
          .join("")
      : '<span style="font-size:.82rem;color:var(--muted)">One size</span>';
  }

  var wishBtn = $("#pdWish", modalEl);
  if (wishBtn) {
    var active = wishlist.indexOf(id) !== -1;
    wishBtn.classList.toggle("is-active", active);
    wishBtn.innerHTML =
      '<i class="bi ' + (active ? "bi-heart-fill" : "bi-heart") + '"></i> ' + (active ? "Saved" : "Wishlist");
  }

  var bs = window.bootstrap;
  if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
}

function initProductModal() {
  var modalEl = document.getElementById("productModal");
  if (!modalEl) return;

  modalEl.addEventListener("click", function (e) {
    var target = e.target;

    var thumb = target.closest("[data-pd-thumb]");
    if (thumb) {
      var src = thumb.getAttribute("data-pd-thumb") || "";
      var img = $("#pdImage", modalEl);
      if (img) img.src = src;
      $$(".pd-thumb", modalEl).forEach(function (t) {
        t.classList.remove("is-active");
      });
      thumb.classList.add("is-active");
      return;
    }

    var swatch = target.closest("[data-pd-color]");
    if (swatch) {
      modalState.color = swatch.getAttribute("data-pd-color") || "";
      $$(".swatch", modalEl).forEach(function (s) {
        s.classList.remove("is-active");
      });
      swatch.classList.add("is-active");
      return;
    }

    var size = target.closest("[data-pd-size]");
    if (size) {
      modalState.size = size.getAttribute("data-pd-size") || "";
      $$(".size-opt", modalEl).forEach(function (s) {
        s.classList.remove("is-active");
      });
      size.classList.add("is-active");
      return;
    }

    var addBtn = target.closest("[data-pd-add]");
    if (addBtn) {
      addToCart(modalState.id, 1, modalState.size || undefined, modalState.color || undefined);
      flyToCart(addBtn);
      return;
    }

    var wishBtn = target.closest("[data-pd-wish]");
    if (wishBtn) {
      toggleWish(modalState.id);
      var active = wishlist.indexOf(modalState.id) !== -1;
      wishBtn.classList.toggle("is-active", active);
      wishBtn.innerHTML =
        '<i class="bi ' + (active ? "bi-heart-fill" : "bi-heart") + '"></i> ' + (active ? "Saved" : "Wishlist");
    }
  });
}

/* --------------------------------------------------------------------------
   Global click delegation
   -------------------------------------------------------------------------- */
function initProductActions() {
  document.addEventListener("click", function (e) {
    var target = e.target;

    var addBtn = target.closest("[data-add]");
    if (addBtn) {
      e.preventDefault();
      addToCart(addBtn.getAttribute("data-add") || "");
      flyToCart(addBtn);
      return;
    }

    var wishBtn = target.closest("[data-wish]");
    if (wishBtn) {
      e.preventDefault();
      toggleWish(wishBtn.getAttribute("data-wish") || "");
      return;
    }

    var openBtn = target.closest("[data-open-product]");
    if (openBtn) {
      e.preventDefault();
      openProduct(openBtn.getAttribute("data-open-product") || "");
      return;
    }

    var qtyInc = target.closest("[data-qty-inc]");
    if (qtyInc) {
      var i = Number(qtyInc.getAttribute("data-qty-inc"));
      if (cart[i]) setQty(i, cart[i].qty + 1);
      return;
    }

    var qtyDec = target.closest("[data-qty-dec]");
    if (qtyDec) {
      var j = Number(qtyDec.getAttribute("data-qty-dec"));
      if (cart[j]) setQty(j, cart[j].qty - 1);
      return;
    }

    var removeBtn = target.closest("[data-cart-remove]");
    if (removeBtn) {
      var k = Number(removeBtn.getAttribute("data-cart-remove"));
      var row = removeBtn.closest(".cart-item");
      if (row) row.classList.add("is-removing");
      window.setTimeout(function () {
        removeFromCart(k);
      }, 200);
      return;
    }

    var wishRemove = target.closest("[data-wish-remove]");
    if (wishRemove) {
      toggleWish(wishRemove.getAttribute("data-wish-remove") || "");
      return;
    }

    var wishAdd = target.closest("[data-wish-add]");
    if (wishAdd) {
      var wid = wishAdd.getAttribute("data-wish-add") || "";
      addToCart(wid);
      toggleWish(wid);
    }
  });
}

/* --------------------------------------------------------------------------
   Drawers
   -------------------------------------------------------------------------- */
function initDrawers() {
  var bs = window.bootstrap;

  var open = function (id) {
    var el = document.getElementById(id);
    if (el && bs && bs.Offcanvas) bs.Offcanvas.getOrCreateInstance(el).show();
  };

  var cartBtn = $("#cartBtn");
  if (cartBtn) cartBtn.addEventListener("click", function () { open("cartDrawer"); });

  var wishBtn = $("#wishBtn");
  if (wishBtn) wishBtn.addEventListener("click", function () { open("wishDrawer"); });

  $$("[data-open-cart]").forEach(function (b) {
    b.addEventListener("click", function () { open("cartDrawer"); });
  });

  $$("[data-open-wish]").forEach(function (b) {
    b.addEventListener("click", function () { open("wishDrawer"); });
  });

  var checkoutBtn = $("#checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      var cartEl = document.getElementById("cartDrawer");
      if (cartEl && bs && bs.Offcanvas) bs.Offcanvas.getOrCreateInstance(cartEl).hide();
      window.setTimeout(function () {
        var modalEl = document.getElementById("checkoutModal");
        if (modalEl && bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
      }, 320);
    });
  }
}

/* --------------------------------------------------------------------------
   Search overlay
   -------------------------------------------------------------------------- */
function initSearch() {
  var overlay = $("#searchOverlay");
  var input = $("#searchInput");
  var results = $("#searchResults");
  if (!overlay || !input || !results) return;

  var openSearch = function () {
    overlay.classList.add("is-open");
    document.body.classList.add("no-scroll");
    window.setTimeout(function () { input.focus(); }, 260);
  };

  var closeSearch = function () {
    overlay.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  };

  $$("[data-open-search]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      openSearch();
    });
  });

  var closeBtn = $("#searchClose");
  if (closeBtn) closeBtn.addEventListener("click", closeSearch);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  var run = function () {
    var q = input.value.trim().toLowerCase();
    if (!q) {
      results.innerHTML = "";
      return;
    }

    var matches = PRODUCTS.filter(function (p) {
      return (
        p.name.toLowerCase().indexOf(q) !== -1 ||
        CATEGORY_LABELS[p.category].toLowerCase().indexOf(q) !== -1 ||
        p.desc.toLowerCase().indexOf(q) !== -1
      );
    }).slice(0, 8);

    if (!matches.length) {
      results.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;padding:2rem 1rem">' +
        '<i class="bi bi-search"></i><p>No products found for “' + escapeHtml(input.value) + '”.</p></div>';
      return;
    }

    results.innerHTML = matches
      .map(function (p) {
        return (
          '<button class="search-result" type="button" data-search-open="' + p.id + '">' +
          '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="48" height="58" />' +
          "<div><h6>" + escapeHtml(p.name) + "</h6><span>" + money(p.price) + "</span></div>" +
          "</button>"
        );
      })
      .join("");
  };

  input.addEventListener("input", run);

  results.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-search-open]");
    if (!btn) return;
    closeSearch();
    window.setTimeout(function () {
      openProduct(btn.getAttribute("data-search-open") || "");
    }, 200);
  });

  $$("[data-search-term]").forEach(function (b) {
    b.addEventListener("click", function () {
      input.value = b.getAttribute("data-search-term") || "";
      run();
      input.focus();
    });
  });
}

/* --------------------------------------------------------------------------
   Trending / featured / new arrivals
   -------------------------------------------------------------------------- */
var trendingCategory = "all";
var trendingSort = "popular";

function renderTrending() {
  var grid = $("#trendingGrid");
  if (!grid) return;

  var list = PRODUCTS.slice();

  if (trendingCategory !== "all") {
    list = list.filter(function (p) {
      return p.category === trendingCategory;
    });
  }

  switch (trendingSort) {
    case "price-asc":
      list.sort(function (a, b) { return a.price - b.price; });
      break;
    case "price-desc":
      list.sort(function (a, b) { return b.price - a.price; });
      break;
    case "rating":
      list.sort(function (a, b) { return b.rating - a.rating; });
      break;
    case "discount":
      list.sort(function (a, b) { return discountPct(b) - discountPct(a); });
      break;
    default:
      list.sort(function (a, b) { return b.sold - a.sold; });
  }

  renderGrid(grid, list);

  var countEl = $("#trendingCount");
  if (countEl) countEl.textContent = list.length + " product" + (list.length === 1 ? "" : "s");
}

function initTrendingControls() {
  var chips = $$("[data-category-filter]");
  var sort = $("#sortSelect");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      trendingCategory = chip.getAttribute("data-category-filter") || "all";
      renderTrending();
    });
  });

  if (sort) {
    sort.addEventListener("change", function () {
      trendingSort = sort.value;
      renderTrending();
    });
  }
}

function renderNewArrivals() {
  var track = $("#newArrivalsInner");
  if (!track) return;

  var list = PRODUCTS.filter(function (p) { return p.isNew; }).slice(0, 8);
  var chunkSize = 4;
  var slides = [];
  for (var i = 0; i < list.length; i += chunkSize) slides.push(list.slice(i, i + chunkSize));

  track.innerHTML = slides
    .map(function (group, i) {
      return (
        '<div class="carousel-item ' + (i === 0 ? "active" : "") + '">' +
        '<div class="row g-3">' +
        group
          .map(function (p) {
            return '<div class="col-6 col-lg-3">' + productCardHtml(p) + "</div>";
          })
          .join("") +
        "</div></div>"
      );
    })
    .join("");

  var indicators = $("#newArrivalsIndicators");
  if (indicators) {
    indicators.innerHTML = slides
      .map(function (_, i) {
        return (
          '<button type="button" data-bs-target="#newArrivalsCarousel" data-bs-slide-to="' + i + '" ' +
          (i === 0 ? 'class="active" aria-current="true" ' : "") +
          'aria-label="Slide ' + (i + 1) + '"></button>'
        );
      })
      .join("");
  }
}

/* --------------------------------------------------------------------------
   Countdown
   -------------------------------------------------------------------------- */
function initCountdown() {
  var nodes = $$("[data-countdown]");
  if (!nodes.length) return;

  var deadline = Number(localStorage.getItem(DEADLINE_KEY) || 0);
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + 2 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000;
    try {
      localStorage.setItem(DEADLINE_KEY, String(deadline));
    } catch (e) {
      /* ignore */
    }
  }

  var pad = function (n) {
    return String(n).padStart(2, "0");
  };

  var tick = function () {
    var diff = Math.max(0, deadline - Date.now());
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);

    nodes.forEach(function (node) {
      var d = $("[data-cd-days]", node);
      var h = $("[data-cd-hours]", node);
      var m = $("[data-cd-mins]", node);
      var s = $("[data-cd-secs]", node);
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
function initCheckout() {
  var modalEl = document.getElementById("checkoutModal");
  if (!modalEl) return;

  var panels = $$("[data-checkout-panel]", modalEl);
  var dots = $$("[data-step-dot]", modalEl);

  var goTo = function (step) {
    panels.forEach(function (p) {
      p.classList.toggle("is-active", Number(p.getAttribute("data-checkout-panel")) === step);
    });
    dots.forEach(function (d) {
      var n = Number(d.getAttribute("data-step-dot"));
      d.classList.toggle("is-active", n === step);
      d.classList.toggle("is-done", n < step);
    });
  };

  var validateShipping = function () {
    var fields = $$("[data-ship-required]", modalEl);
    var ok = true;

    fields.forEach(function (f) {
      var value = f.value.trim();
      var valid = value.length > 0;

      if (valid && f.type === "email") valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
      if (valid && f.name === "phone") valid = /^[+]?[\d\s\-()]{10,16}$/.test(value);
      if (valid && f.name === "pincode") valid = /^\d{5,6}$/.test(value);

      f.classList.toggle("is-invalid", !valid);
      f.classList.toggle("is-valid", valid);
      if (!valid) ok = false;
    });

    return ok;
  };

  var renderSummary = function () {
    var box = $("#checkoutSummary", modalEl);
    if (!box) return;

    var subtotal = cartSubtotal();
    var shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    var total = subtotal + shipping;

    box.innerHTML =
      '<div class="order-line"><span>Items (' + cartCount() + ")</span><span>" + money(subtotal) + "</span></div>" +
      '<div class="order-line"><span>Delivery</span><span>' + (shipping === 0 ? "Free" : money(shipping)) + "</span></div>" +
      '<div class="order-line" style="border-top:1px solid var(--line);margin-top:.4rem;padding-top:.6rem">' +
      '<span style="color:var(--ink);font-weight:700">Total</span>' +
      '<span style="font-size:1.05rem">' + money(total) + "</span></div>";
  };

  var toPayment = $("#toPayment");
  if (toPayment) {
    toPayment.addEventListener("click", function () {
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
  }

  var back = $("#backToShipping");
  if (back) back.addEventListener("click", function () { goTo(1); });

  $$("[data-pay-option]", modalEl).forEach(function (opt) {
    opt.addEventListener("click", function () {
      $$("[data-pay-option]", modalEl).forEach(function (o) {
        o.classList.remove("is-selected");
      });
      opt.classList.add("is-selected");
    });
  });

  var placeOrder = $("#placeOrder");
  if (placeOrder) {
    placeOrder.addEventListener("click", function () {
      if (!cart.length) {
        toast("Your cart is empty", "bi-exclamation-circle-fill", "error");
        return;
      }

      placeOrder.disabled = true;
      placeOrder.innerHTML = '<i class="bi bi-arrow-repeat spin"></i> Processing…';

      window.setTimeout(function () {
        var orderNo =
          "SHP-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);

        var orderEl = $("#orderNumber");
        if (orderEl) orderEl.textContent = orderNo;

        var totalEl = $("#orderTotal");
        var subtotal = cartSubtotal();
        var shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
        if (totalEl) totalEl.textContent = money(subtotal + shipping);

        cart = [];
        writeJson(CART_KEY, cart);
        renderCart();
        updateBadges();

        placeOrder.disabled = false;
        placeOrder.innerHTML = '<i class="bi bi-lock-fill"></i> Place Order';

        goTo(3);
        toast("Order placed — demo only", "bi-bag-check-fill");
      }, 1200);
    });
  }

  var cont = $("#continueShopping");
  if (cont) {
    cont.addEventListener("click", function () {
      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).hide();
      window.setTimeout(function () { goTo(1); }, 400);
    });
  }
}

/* --------------------------------------------------------------------------
   Newsletter
   -------------------------------------------------------------------------- */
function initNewsletter() {
  var form = $("#newsletterForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("#newsletterEmail", form);
    if (!input) return;

    var value = input.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);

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
function initHeader() {
  var header = $(".site-header");
  if (!header) return;

  var onScroll = function () {
    header.classList.toggle("is-stuck", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileNav() {
  var toggle = $(".nav-toggle");
  var drawer = $(".mobile-nav");
  var backdrop = $(".nav-backdrop");
  var closeBtn = $(".mobile-nav-close");
  if (!toggle || !drawer) return;

  var open = function () {
    drawer.classList.add("is-open");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };

  var close = function () {
    drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", function () {
    if (drawer.classList.contains("is-open")) close();
    else open();
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backdrop) backdrop.addEventListener("click", close);
  $$(".mobile-nav a").forEach(function (a) {
    a.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 991) close();
  });
}

function initAnnouncement() {
  var bar = $("#announcementBar");
  var close = $("#announcementClose");
  if (!bar || !close) return;
  close.addEventListener("click", function () {
    bar.style.display = "none";
  });
}

function initCategoryJump() {
  $$("[data-cat-jump]").forEach(function (card) {
    card.addEventListener("click", function () {
      var cat = card.getAttribute("data-cat-jump") || "all";
      var chips = $$("[data-category-filter]");
      chips.forEach(function (c) {
        var isMatch = c.getAttribute("data-category-filter") === cat;
        c.classList.toggle("is-active", isMatch);
        c.setAttribute("aria-pressed", String(isMatch));
      });
      trendingCategory = cat;
      renderTrending();
    });
  });
}

function initYear() {
  var el = $("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initActiveNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  $$(".nav-link").forEach(function (link) {
    var href = (link.getAttribute("href") || "").split("#")[0];
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */
function initReveal() {
  var items = $$("[data-reveal], [data-stagger]");
  if (!items.length) return;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   Image fallback
   -------------------------------------------------------------------------- */
function initImageFallback() {
  var FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="690" viewBox="0 0 600 690">' +
        '<rect width="600" height="690" fill="#f3efe9"/>' +
        '<text x="300" y="340" fill="#b8afa2" font-family="Arial,Helvetica,sans-serif" font-size="18" letter-spacing="4" text-anchor="middle">SHOPORA</text>' +
        '<text x="300" y="370" fill="#cfc7bb" font-family="Arial,Helvetica,sans-serif" font-size="12" letter-spacing="2" text-anchor="middle">IMAGE UNAVAILABLE</text>' +
        "</svg>"
    );

  document.addEventListener(
    "error",
    function (e) {
      var img = e.target;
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
function initCarousels() {
  var bs = window.bootstrap;
  if (!bs || !bs.Carousel) return;

  $$(".carousel").forEach(function (el) {
    var instance = bs.Carousel.getOrCreateInstance(el, {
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
   Projects page
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  var buttons = $$("[data-project-filter]");
  var cards = $$("[data-project-col]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      var filter = btn.getAttribute("data-project-filter") || "all";
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-category") || "").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

function initProjectModal() {
  var triggers = $$("[data-project-open]");
  var modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var data = null;
      try {
        data = JSON.parse(trigger.getAttribute("data-project") || "null");
      } catch (err) {
        data = null;
      }
      if (!data) return;

      var setText = function (sel, value) {
        var el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      var img = $("#projectModalImage", modalEl);
      if (img) {
        img.src = String(data.image || "");
        img.alt = String(data.title || "");
      }

      setText("#projectModalTitle", String(data.title || ""));
      setText("#projectModalCategory", String(data.category || ""));
      setText("#projectModalOverview", String(data.overview || ""));

      var features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = (data.features || [])
          .map(function (f) {
            return '<li><i class="bi bi-check2-circle"></i><span>' + f + "</span></li>";
          })
          .join("");
      }

      var tech = $("#projectModalTech", modalEl);
      if (tech) {
        tech.innerHTML = (data.tech || [])
          .map(function (t) {
            return "<span>" + t + "</span>";
          })
          .join("");
      }

      var demoWrap = $("#projectModalDemoWrap", modalEl);
      var demoLink = $("#projectModalDemo", modalEl);
      if (demoWrap && demoLink) {
        if (data.demo) {
          demoWrap.classList.remove("d-none");
          demoLink.href = String(data.demo);
        } else {
          demoWrap.classList.add("d-none");
          demoLink.href = "#";
        }
      }

      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    });
  });
}

/* --------------------------------------------------------------------------
   Enquiry form
   -------------------------------------------------------------------------- */
function initEnquiryForm() {
  var form = $("#enquiryForm");
  if (!form) return;

  var successBox = $("#formSuccess");
  var errorBox = $("#formError");
  var submitBtn = $("#submitBtn", form);

  var emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  var fields = $$("input[name], select[name], textarea[name]", form).filter(function (f) {
    return f.type !== "checkbox" && f.type !== "submit";
  });

  var mark = function (field, valid, message) {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    var parent = field.parentElement;
    var feedback = parent ? parent.querySelector(".invalid-feedback") : null;
    if (feedback && message) feedback.textContent = message;
    return valid;
  };

  var validate = function (field) {
    var value = field.value.trim();
    var name = field.name;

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
      var n = Number(value);
      if (isNaN(n) || n < 1) return mark(field, false, "Enter a quantity of 1 or more.");
    }
    if (value) return mark(field, true, "");
    field.classList.remove("is-invalid", "is-valid");
    return true;
  };

  fields.forEach(function (field) {
    field.addEventListener("blur", function () {
      validate(field);
    });
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (successBox) successBox.classList.remove("show");
    if (errorBox) errorBox.classList.remove("show");

    var valid = true;
    fields.forEach(function (f) {
      if (!validate(f)) valid = false;
    });

    var consent = $("#consent");
    if (consent && !consent.checked) {
      consent.classList.add("is-invalid");
      valid = false;
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      var first = $(".is-invalid", form);
      if (first) {
        first.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      }
      if (errorBox) {
        errorBox.classList.add("show");
        errorBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill"></i><span>Please fix the highlighted fields and try again.</span>';
      }
      return;
    }

    var payload = {
      name: ($("#fullName") ? $("#fullName").value : "").trim(),
      email: ($("#email") ? $("#email").value : "").trim(),
      mobile: ($("#mobile") ? $("#mobile").value : "").trim(),
      company: ($("#company") ? $("#company").value : "").trim(),
      category: ($("#productCategory") ? $("#productCategory").value : "").trim(),
      quantity: ($("#quantity") ? $("#quantity").value : "").trim(),
      budget: ($("#budget") ? $("#budget").value : "").trim(),
      message: ($("#message") ? $("#message").value : "").trim(),
      submittedAt: new Date().toISOString(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="bi bi-arrow-repeat spin"></i> Sending…';
    }

    console.info("[Shopora] Enquiry captured locally (demo mode):", payload);

    window.setTimeout(function () {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-send-fill"></i> Submit Enquiry';
      }

      if (successBox) {
        successBox.classList.add("show");
        successBox.innerHTML =
          '<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ' +
          (payload.name.split(" ")[0] || "there") +
          "!</strong> Your enquiry has been validated. <em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint.</span>";
        successBox.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      }

      form.reset();
      fields.forEach(function (f) {
        f.classList.remove("is-valid", "is-invalid");
      });
      if (consent) consent.classList.remove("is-invalid");
    }, 900);
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot() {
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

  var featured = PRODUCTS.filter(function (p) {
    return p.featured;
  }).slice(0, 8);
  renderGrid("#featuredGrid", featured);
  renderTrending();
  renderNewArrivals();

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
