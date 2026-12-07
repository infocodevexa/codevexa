/* ============================================================
   FRESHCART — products.ts
   Domain types, the product catalogue, coupon definitions and
   the shared rendering / utility helpers used by every page.
============================================================ */

/* ------------------------------------------------------------
   TYPES
------------------------------------------------------------ */

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  weight: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  description: string;
  inStock: boolean;
  isNew: boolean;
  popularity: number;
  addedAt: number;
  tags: string[];
}

interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

interface CartItem {
  productId: string;
  qty: number;
}

interface WishlistItem {
  productId: string;
  addedAt: number;
}

interface Coupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  minOrder: number;
  maxDiscount: number;
  description: string;
}

interface CustomerAddress {
  id: string;
  name: string;
  phone: string;
  house: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pin: string;
}

type DeliveryStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "out-for-delivery"
  | "delivered";

interface Order {
  id: string;
  createdAt: number;
  items: CartItem[];
  subtotal: number;
  productDiscount: number;
  delivery: number;
  couponCode: string | null;
  couponDiscount: number;
  total: number;
  address: CustomerAddress;
  slot: string;
  slotLabel: string;
  payment: string;
  status: DeliveryStatus;
  eta: string;
}

interface CartTotals {
  itemCount: number;
  mrpTotal: number;
  itemsTotal: number;
  productDiscount: number;
  delivery: number;
  couponDiscount: number;
  total: number;
  freeDeliveryGap: number;
}

/* ------------------------------------------------------------
   CONSTANTS
------------------------------------------------------------ */

const FC_DELIVERY_FEE = 49;
const FC_FREE_DELIVERY_OVER = 499;

const FC_KEYS = {
  cart: "freshcart.cart.v1",
  wishlist: "freshcart.wishlist.v1",
  coupon: "freshcart.coupon.v1",
  addresses: "freshcart.addresses.v1",
  orders: "freshcart.orders.v1",
  location: "freshcart.location.v1",
};

/** Inline SVG placeholder used when a remote photograph fails to load. */
const FC_FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
      '<rect width="600" height="600" fill="#EAF7EE"/>' +
      '<circle cx="300" cy="272" r="66" fill="#159447" opacity="0.18"/>' +
      '<path d="M300 214a58 58 0 0 0-58 58c0 26 12 40 18 58 5 15 7 26 12 26 6 0 7-12 9-25 2-14 4-24 19-24s17 10 19 24c2 13 3 25 9 25 5 0 7-11 12-26 6-18 18-32 18-58a58 58 0 0 0-58-58z" fill="#159447" opacity="0.5"/>' +
      '<text x="300" y="392" font-family="Poppins,Arial,sans-serif" font-size="20" ' +
      'fill="#718078" text-anchor="middle">FreshCart</text>' +
      "</svg>"
  );

/* ------------------------------------------------------------
   CATEGORIES
------------------------------------------------------------ */

const FC_CATEGORIES: Category[] = [
  { id: "fruits", name: "Fresh Fruits", icon: "bi-apple", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=300&q=80" },
  { id: "vegetables", name: "Vegetables", icon: "bi-flower1", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80" },
  { id: "dairy", name: "Dairy & Milk", icon: "bi-cup-straw", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80" },
  { id: "bakery", name: "Bakery", icon: "bi-basket", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80" },
  { id: "rice-grains", name: "Rice & Grains", icon: "bi-bag", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80" },
  { id: "atta-flour", name: "Atta & Flour", icon: "bi-basket2", image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=300&q=80" },
  { id: "snacks", name: "Snacks", icon: "bi-cookie", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=300&q=80" },
  { id: "beverages", name: "Beverages", icon: "bi-cup-hot", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=300&q=80" },
  { id: "oils-spices", name: "Oils & Spices", icon: "bi-droplet", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80" },
  { id: "personal-care", name: "Personal Care", icon: "bi-heart-pulse", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=300&q=80" },
  { id: "household", name: "Household", icon: "bi-house-heart", image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=300&q=80" },
  { id: "frozen", name: "Frozen Foods", icon: "bi-snow", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=300&q=80" },
];

/* ------------------------------------------------------------
   COUPONS (demo codes)
------------------------------------------------------------ */

const FC_COUPONS: Coupon[] = [
  { code: "FRESH10", type: "percent", value: 10, minOrder: 299, maxDiscount: 150, description: "10% off on orders above ₹299" },
  { code: "SAVE50", type: "flat", value: 50, minOrder: 399, maxDiscount: 50, description: "₹50 off on orders above ₹399" },
  { code: "WELCOME15", type: "percent", value: 15, minOrder: 599, maxDiscount: 250, description: "15% off on orders above ₹599" },
];

/* ------------------------------------------------------------
   PRODUCT CATALOGUE
------------------------------------------------------------ */

const IMG = (id: string, w: number): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

interface Seed {
  id: string;
  name: string;
  brand: string;
  category: string;
  weight: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  img: string;
  desc: string;
  stock?: boolean;
  isNew?: boolean;
  pop: number;
  tags?: string[];
}

const FC_SEEDS: Seed[] = [
  { id: "tomatoes", name: "Fresh Tomatoes", brand: "Farm Fresh", category: "vegetables", weight: "1 kg", price: 32, mrp: 45, rating: 4.4, reviews: 1284, img: "photo-1546094096-0df4bcaaa337", desc: "Firm, vine-ripened tomatoes picked at peak freshness. Ideal for curries, salads and sauces.", pop: 98, tags: ["bestseller"] },
  { id: "potatoes", name: "Fresh Potatoes", brand: "Farm Fresh", category: "vegetables", weight: "1 kg", price: 38, mrp: 50, rating: 4.3, reviews: 986, img: "photo-1518977676601-b53f82aba655", desc: "Smooth-skinned potatoes with a creamy texture. A kitchen staple for every household.", pop: 94 },
  { id: "apples", name: "Red Apples", brand: "Orchard Select", category: "fruits", weight: "1 kg", price: 149, mrp: 199, rating: 4.6, reviews: 742, img: "photo-1560806887-1e4cd0b6cbd6", desc: "Crisp, juicy Shimla apples with a naturally sweet finish. Great for snacking and baking.", pop: 92, tags: ["bestseller"] },
  { id: "bananas", name: "Bananas", brand: "Farm Fresh", category: "fruits", weight: "1 dozen", price: 54, mrp: 70, rating: 4.5, reviews: 1530, img: "photo-1571771894821-ce9b6c11b08e", desc: "Naturally ripened bananas, rich in potassium and perfect for breakfast or smoothies.", pop: 96 },
  { id: "milk", name: "Fresh Milk", brand: "DairyBest", category: "dairy", weight: "500 ml", price: 28, mrp: 32, rating: 4.7, reviews: 2210, img: "photo-1550583724-b2692b85b150", desc: "Pasteurised full-cream milk delivered fresh daily. No preservatives, no additives.", pop: 99, tags: ["bestseller"] },
  { id: "eggs", name: "Brown Eggs", brand: "Happy Hen", category: "dairy", weight: "6 pcs", price: 54, mrp: 66, rating: 4.5, reviews: 864, img: "photo-1582722872445-44dc5f7e3c8f", desc: "Free-range brown eggs with deep golden yolks. High in protein and omega-3.", pop: 90 },
  { id: "basmati", name: "Basmati Rice", brand: "GrainHouse", category: "rice-grains", weight: "1 kg", price: 129, mrp: 180, rating: 4.6, reviews: 654, img: "photo-1586201375761-83865001e31c", desc: "Long-grain aged basmati with a delicate aroma. Cooks fluffy and separate every time.", pop: 88 },
  { id: "atta", name: "Whole Wheat Atta", brand: "GrainHouse", category: "atta-flour", weight: "5 kg", price: 249, mrp: 320, rating: 4.5, reviews: 1120, img: "photo-1586444248902-2f64eddc13df", desc: "Stone-ground whole wheat flour that makes soft, pliable rotis. 100% whole grain.", pop: 91 },
  { id: "sunflower-oil", name: "Sunflower Oil", brand: "PureDrop", category: "oils-spices", weight: "1 litre", price: 139, mrp: 175, rating: 4.4, reviews: 588, img: "photo-1474979266404-7eaacbcd87c5", desc: "Light, refined sunflower oil for everyday cooking. Rich in vitamin E.", pop: 84 },
  { id: "bread", name: "Fresh Bread", brand: "Bakehouse", category: "bakery", weight: "400 g", price: 42, mrp: 50, rating: 4.3, reviews: 476, img: "photo-1509440159596-0249088772ff", desc: "Soft milk bread baked fresh each morning. Perfect for sandwiches and toast.", pop: 86 },
  { id: "orange-juice", name: "Orange Juice", brand: "SunSip", category: "beverages", weight: "1 litre", price: 119, mrp: 150, rating: 4.4, reviews: 392, img: "photo-1600271886742-f049cd451bba", desc: "Cold-pressed orange juice with no added sugar. A bright start to any morning.", pop: 80 },
  { id: "almonds", name: "Almonds", brand: "NutCraft", category: "snacks", weight: "250 g", price: 289, mrp: 360, rating: 4.7, reviews: 812, img: "photo-1508061253366-f7da158b6d46", desc: "Premium California almonds, naturally rich in protein and healthy fats.", pop: 89, tags: ["bestseller"] },

  { id: "spinach", name: "Fresh Spinach", brand: "Farm Fresh", category: "vegetables", weight: "250 g", price: 18, mrp: 25, rating: 4.2, reviews: 340, img: "photo-1576045057995-568f588f82fb", desc: "Tender baby spinach leaves, washed and ready to cook. High in iron.", pop: 72 },
  { id: "carrots", name: "Carrots", brand: "Farm Fresh", category: "vegetables", weight: "500 g", price: 26, mrp: 35, rating: 4.3, reviews: 412, img: "photo-1447175008436-054170c2e979", desc: "Sweet, crunchy carrots with a deep orange colour. Great raw or roasted.", pop: 75 },
  { id: "onions", name: "Onions", brand: "Farm Fresh", category: "vegetables", weight: "1 kg", price: 34, mrp: 44, rating: 4.1, reviews: 890, img: "photo-1618512496248-a07fe83aa8cb", desc: "Firm red onions with a sharp, aromatic bite. The base of every good curry.", pop: 87 },
  { id: "broccoli", name: "Broccoli", brand: "Green Valley", category: "vegetables", weight: "1 pc", price: 69, mrp: 89, rating: 4.4, reviews: 218, img: "photo-1459411621453-7b03977f4bfc", desc: "Tight, bright green florets packed with fibre and vitamin C.", pop: 66, stock: false },
  { id: "strawberries", name: "Strawberries", brand: "Orchard Select", category: "fruits", weight: "250 g", price: 99, mrp: 130, rating: 4.5, reviews: 302, img: "photo-1464965911861-746a04b4bca6", desc: "Sweet, fragrant strawberries hand-picked at full ripeness.", pop: 78, isNew: true },
  { id: "oranges", name: "Oranges", brand: "Orchard Select", category: "fruits", weight: "1 kg", price: 89, mrp: 110, rating: 4.3, reviews: 264, img: "photo-1547514701-42782101795e", desc: "Juicy Nagpur oranges, easy to peel and full of vitamin C.", pop: 74 },
  { id: "grapes", name: "Green Grapes", brand: "Orchard Select", category: "fruits", weight: "500 g", price: 72, mrp: 95, rating: 4.2, reviews: 198, img: "photo-1537640538966-79f369143f8f", desc: "Seedless green grapes with a crisp snap and honeyed sweetness.", pop: 70 },
  { id: "mangoes", name: "Alphonso Mangoes", brand: "Orchard Select", category: "fruits", weight: "1 kg", price: 199, mrp: 260, rating: 4.8, reviews: 512, img: "photo-1553279768-865429fa0078", desc: "The king of fruits — intensely sweet, saffron-fleshed Alphonso mangoes.", pop: 85, stock: false },
  { id: "paneer", name: "Fresh Paneer", brand: "DairyBest", category: "dairy", weight: "200 g", price: 89, mrp: 110, rating: 4.6, reviews: 640, img: "photo-1631452180519-c014fe946bc7", desc: "Soft, creamy cottage cheese made from fresh milk. Perfect for curries and grills.", pop: 83 },
  { id: "butter", name: "Salted Butter", brand: "DairyBest", category: "dairy", weight: "100 g", price: 56, mrp: 62, rating: 4.6, reviews: 420, img: "photo-1589985270826-4b7bb135bc9d", desc: "Rich, creamy salted butter churned from fresh cream.", pop: 76 },
  { id: "cheese", name: "Cheese Slices", brand: "DairyBest", category: "dairy", weight: "200 g", price: 135, mrp: 160, rating: 4.4, reviews: 288, img: "photo-1486297678162-eb2a19b0a32d", desc: "Mild cheddar slices that melt beautifully in sandwiches and burgers.", pop: 68 },
  { id: "yogurt", name: "Greek Yogurt", brand: "DairyBest", category: "dairy", weight: "400 g", price: 75, mrp: 95, rating: 4.5, reviews: 356, img: "photo-1488477181946-6428a0291777", desc: "Thick, high-protein Greek yogurt with live cultures. No added sugar.", pop: 73, isNew: true },
  { id: "croissant", name: "Butter Croissant", brand: "Bakehouse", category: "bakery", weight: "2 pcs", price: 89, mrp: 110, rating: 4.5, reviews: 174, img: "photo-1555507036-ab1f4038808a", desc: "Flaky, buttery croissants baked in-house every morning.", pop: 62, stock: false },
  { id: "chips", name: "Potato Chips", brand: "CrunchBox", category: "snacks", weight: "90 g", price: 35, mrp: 45, rating: 4.2, reviews: 720, img: "photo-1566478989037-eec170784d0b", desc: "Thin-cut, lightly salted potato chips with a satisfying crunch.", pop: 79 },
  { id: "biscuits", name: "Digestive Biscuits", brand: "CrunchBox", category: "snacks", weight: "250 g", price: 48, mrp: 60, rating: 4.3, reviews: 512, img: "photo-1558961363-fa8fdf82db35", desc: "Wholewheat digestive biscuits — the perfect partner for your evening chai.", pop: 71 },
  { id: "coffee", name: "Instant Coffee", brand: "BrewLab", category: "beverages", weight: "100 g", price: 285, mrp: 340, rating: 4.6, reviews: 448, img: "photo-1447933601403-0c6688de566e", desc: "Smooth, full-bodied instant coffee made from slow-roasted arabica beans.", pop: 77 },
  { id: "tea", name: "Green Tea Bags", brand: "BrewLab", category: "beverages", weight: "25 pcs", price: 149, mrp: 185, rating: 4.4, reviews: 296, img: "photo-1544787219-7f47ccb76574", desc: "Delicate green tea bags with a light, grassy finish. Rich in antioxidants.", pop: 65 },
  { id: "detergent", name: "Laundry Detergent", brand: "CleanHome", category: "household", weight: "1 kg", price: 199, mrp: 245, rating: 4.3, reviews: 388, img: "photo-1585421514738-01798e348b17", desc: "Concentrated powder detergent that lifts stains in cold water.", pop: 69 },
  { id: "dishwash", name: "Dishwash Gel", brand: "CleanHome", category: "household", weight: "500 ml", price: 99, mrp: 125, rating: 4.2, reviews: 274, img: "photo-1583947215259-38e31be8751f", desc: "Lemon-scented dishwash gel that cuts through grease without drying your hands.", pop: 63 },
  { id: "soap", name: "Bath Soap", brand: "PureSkin", category: "personal-care", weight: "4 pcs", price: 88, mrp: 110, rating: 4.3, reviews: 322, img: "photo-1600857544200-b2f666a9a2ec", desc: "Gentle, moisturising bath soap with natural glycerine and aloe vera.", pop: 60 },
  { id: "shampoo", name: "Herbal Shampoo", brand: "PureSkin", category: "personal-care", weight: "340 ml", price: 215, mrp: 260, rating: 4.4, reviews: 256, img: "photo-1571781926291-c477ebfd024b", desc: "Sulphate-free herbal shampoo that strengthens hair and soothes the scalp.", pop: 64 },
  { id: "frozen-peas", name: "Frozen Green Peas", brand: "FreezeFresh", category: "frozen", weight: "500 g", price: 79, mrp: 95, rating: 4.3, reviews: 208, img: "photo-1615485290382-441e4d049cb5", desc: "Sweet green peas frozen within hours of harvest to lock in freshness.", pop: 58 },
  { id: "frozen-fries", name: "Frozen French Fries", brand: "FreezeFresh", category: "frozen", weight: "420 g", price: 115, mrp: 140, rating: 4.4, reviews: 342, img: "photo-1573080496219-bb080dd4f877", desc: "Crispy-on-the-outside, fluffy-on-the-inside fries. Ready in 12 minutes.", pop: 67, isNew: true },
  { id: "honey", name: "Pure Honey", brand: "GoldenHive", category: "oils-spices", weight: "500 g", price: 249, mrp: 299, rating: 4.6, reviews: 386, img: "photo-1587049352846-4a222e784d38", desc: "Raw, unfiltered honey with a rich floral aroma. No added sugar.", pop: 74 },
  { id: "turmeric", name: "Turmeric Powder", brand: "SpiceRoute", category: "oils-spices", weight: "200 g", price: 58, mrp: 72, rating: 4.5, reviews: 294, img: "photo-1615485500704-8e990f9900f7", desc: "Bright, aromatic turmeric ground from sun-dried roots. High curcumin content.", pop: 66 },
  { id: "pasta", name: "Penne Pasta", brand: "GrainHouse", category: "rice-grains", weight: "500 g", price: 85, mrp: 105, rating: 4.3, reviews: 186, img: "photo-1551462147-ff29053bfc14", desc: "Durum wheat penne that holds sauce perfectly. Cooks al dente in 11 minutes.", pop: 61 },
  { id: "oats", name: "Rolled Oats", brand: "GrainHouse", category: "rice-grains", weight: "1 kg", price: 165, mrp: 210, rating: 4.5, reviews: 428, img: "photo-1517673132405-a56a62b18caf", desc: "Wholegrain rolled oats for a hearty, high-fibre breakfast.", pop: 72 },
  { id: "besan", name: "Gram Flour (Besan)", brand: "GrainHouse", category: "atta-flour", weight: "1 kg", price: 95, mrp: 120, rating: 4.4, reviews: 232, img: "photo-1596797038530-2c107229654b", desc: "Finely milled gram flour for pakoras, besan chilla and sweets.", pop: 59 },
];

const FC_PRODUCTS: Product[] = FC_SEEDS.map((seed, index) => ({
  id: seed.id,
  name: seed.name,
  brand: seed.brand,
  category: seed.category,
  weight: seed.weight,
  price: seed.price,
  mrp: seed.mrp,
  rating: seed.rating,
  reviews: seed.reviews,
  image: IMG(seed.img, 600),
  images: [IMG(seed.img, 900), IMG(seed.img, 600), IMG(seed.img, 400)],
  description: seed.desc,
  inStock: seed.stock !== false,
  isNew: seed.isNew === true,
  popularity: seed.pop,
  addedAt: Date.now() - index * 86400000,
  tags: seed.tags ?? [],
}));

/* ------------------------------------------------------------
   UTILITIES
------------------------------------------------------------ */

function qs<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

function qsa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Format a number as Indian rupees, e.g. 1299 -> ₹1,299 */
function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

/** Discount percentage for a product (0 when there is no discount). */
function discountPercent(product: Product): number {
  if (product.mrp <= product.price) return 0;
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function getProduct(id: string): Product | undefined {
  return FC_PRODUCTS.find((p) => p.id === id);
}

function getCategory(id: string): Category | undefined {
  return FC_CATEGORIES.find((c) => c.id === id);
}

function categoryName(id: string): string {
  return getCategory(id)?.name ?? "Groceries";
}

function productsInCategory(id: string): Product[] {
  return FC_PRODUCTS.filter((p) => p.category === id);
}

/** Read JSON from localStorage with a safe fallback. */
function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Write JSON to localStorage, ignoring quota / privacy-mode failures. */
function writeStore(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Storage unavailable — state still works in memory for this session. */
  }
}

type ToastKind = "success" | "error" | "info";

function showToast(message: string, kind: ToastKind = "success"): void {
  const stack = qs<HTMLElement>("#fcToastStack");
  if (!stack) return;

  const icons: Record<ToastKind, string> = {
    success: "bi-check-circle-fill",
    error: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill",
  };

  const toast = document.createElement("div");
  toast.className = `fc-toast fc-toast--${kind}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<i class="bi ${icons[kind]}"></i><span>${message}</span>`;
  stack.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));
  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 340);
  }, 2600);
}

/** Attach a graceful fallback to every image on the page. */
function initImageFallbacks(): void {
  const handle = (img: HTMLImageElement): void => {
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = FC_FALLBACK_IMAGE;
    img.classList.add("fc-img-fallback");
  };

  qsa<HTMLImageElement>("img").forEach((img) => {
    img.addEventListener("error", () => handle(img));
    if (img.complete && img.naturalWidth === 0) handle(img);
  });
}

/* ------------------------------------------------------------
   PRODUCT CARD RENDERING
------------------------------------------------------------ */

/** Build the markup for a single product card. */
function productCardHTML(product: Product): string {
  const off = discountPercent(product);
  const badge = off > 0
    ? `<span class="fc-product__badge">${off}% OFF</span>`
    : product.isNew
      ? '<span class="fc-product__badge fc-product__badge--new">NEW</span>'
      : "";

  return `
    <article class="fc-product" data-product="${product.id}">
      <div class="fc-product__media">
        <a href="product-details.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name} — ${product.weight}" loading="lazy" width="600" height="600" />
        </a>
        ${badge}
        <button class="fc-product__wish" type="button" data-wish="${product.id}"
                aria-label="Add ${product.name} to wishlist" aria-pressed="false">
          <i class="bi bi-heart"></i>
        </button>
        ${product.inStock ? "" : '<span class="fc-product__oos">Out of stock</span>'}
      </div>
      <div class="fc-product__body">
        <span class="fc-product__brand">${product.brand}</span>
        <h3 class="fc-product__name">
          <a href="product-details.html?id=${product.id}" style="color:inherit">${product.name}</a>
        </h3>
        <span class="fc-product__weight">${product.weight}</span>
        <div class="fc-product__rating">
          <i class="bi bi-star-fill"></i> ${product.rating.toFixed(1)} <span>(${product.reviews})</span>
        </div>
        <div class="fc-product__price">
          <strong>${formatINR(product.price)}</strong>
          ${product.mrp > product.price ? `<s>${formatINR(product.mrp)}</s>` : ""}
        </div>
        <div class="fc-product__actions" data-cart-slot="${product.id}"></div>
      </div>
    </article>
  `;
}

/** Render a list of products into a container element. */
function renderProducts(container: HTMLElement | null, products: Product[]): void {
  if (!container) return;
  if (products.length === 0) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = products.map(productCardHTML).join("");
  refreshCartControls();
  refreshWishlistControls();
}

/** Render the category grid into a container. */
function renderCategories(container: HTMLElement | null, categories: Category[]): void {
  if (!container) return;
  container.innerHTML = categories
    .map((cat) => {
      const count = productsInCategory(cat.id).length;
      return `
        <a class="fc-cat" href="products.html?category=${cat.id}" data-category="${cat.id}">
          <span class="fc-cat__media">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy" width="300" height="300" />
          </span>
          <span class="fc-cat__name">${cat.name}</span>
          <span class="fc-cat__count">${count} products</span>
        </a>
      `;
    })
    .join("");
}
