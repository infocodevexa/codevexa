/* ============================================================
   FRESHCART — wishlist.ts
   Wishlist state, persistence and the wishlist page renderer.
============================================================ */

let fcWishlist: WishlistItem[] = [];

/* ------------------------------------------------------------
   STATE & PERSISTENCE
------------------------------------------------------------ */

function loadWishlistState(): void {
  const stored = readStore<WishlistItem[]>(FC_KEYS.wishlist, []);
  fcWishlist = Array.isArray(stored)
    ? stored.filter(
        (item) =>
          item &&
          typeof item.productId === "string" &&
          getProduct(item.productId) !== undefined
      )
    : [];
}

function saveWishlistState(): void {
  writeStore(FC_KEYS.wishlist, fcWishlist);
}

function isWishlisted(productId: string): boolean {
  return fcWishlist.some((item) => item.productId === productId);
}

function getWishlistProducts(): Product[] {
  return fcWishlist
    .map((item) => getProduct(item.productId))
    .filter((p): p is Product => p !== undefined);
}

/* ------------------------------------------------------------
   MUTATIONS
------------------------------------------------------------ */

function toggleWishlist(productId: string): void {
  const product = getProduct(productId);
  if (!product) return;

  if (isWishlisted(productId)) {
    fcWishlist = fcWishlist.filter((item) => item.productId !== productId);
    showToast(`${product.name} removed from wishlist`, "info");
  } else {
    fcWishlist.unshift({ productId, addedAt: Date.now() });
    showToast(`${product.name} saved to wishlist`, "success");
  }

  saveWishlistState();
  refreshWishlistUI();
}

function removeFromWishlist(productId: string): void {
  const product = getProduct(productId);
  fcWishlist = fcWishlist.filter((item) => item.productId !== productId);
  saveWishlistState();
  refreshWishlistUI();
  if (product) showToast(`${product.name} removed from wishlist`, "info");
}

/* ------------------------------------------------------------
   UI
------------------------------------------------------------ */

function refreshWishlistControls(): void {
  qsa<HTMLButtonElement>("[data-wish]").forEach((button) => {
    const id = button.dataset.wish;
    if (!id) return;
    const active = isWishlisted(id);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));

    const icon = button.querySelector<HTMLElement>("i");
    if (icon) icon.className = active ? "bi bi-heart-fill" : "bi bi-heart";
  });
}

function refreshWishlistBadges(): void {
  const count = fcWishlist.length;
  qsa<HTMLElement>("[data-wish-count]").forEach((el) => {
    el.textContent = String(count);
    el.hidden = count === 0;
  });
}

function wishlistCardHTML(product: Product): string {
  const off = discountPercent(product);

  return `
    <article class="fc-product" data-product="${product.id}">
      <div class="fc-product__media">
        <a href="product-details.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name} — ${product.weight}" loading="lazy" width="600" height="600" />
        </a>
        ${off > 0 ? `<span class="fc-product__badge">${off}% OFF</span>` : ""}
        <button class="fc-product__wish is-active" type="button" data-wish="${product.id}"
                aria-label="Remove ${product.name} from wishlist" aria-pressed="true">
          <i class="bi bi-heart-fill"></i>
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

function renderWishlistPage(): void {
  const grid = qs<HTMLElement>("#fcWishlistGrid");
  const empty = qs<HTMLElement>("#fcWishlistEmpty");
  const countLabel = qs<HTMLElement>("#fcWishlistCount");
  if (!grid) return;

  const products = getWishlistProducts();

  if (countLabel) countLabel.textContent = String(products.length);

  if (products.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;
  grid.innerHTML = products.map(wishlistCardHTML).join("");
  refreshCartControls();
  refreshWishlistControls();
}

function refreshWishlistUI(): void {
  refreshWishlistControls();
  refreshWishlistBadges();
  renderWishlistPage();
}

/* ------------------------------------------------------------
   EVENT WIRING
------------------------------------------------------------ */

function initWishlistActions(): void {
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const button = target && target.closest ? target.closest<HTMLElement>("[data-wish]") : null;
    if (!button) return;

    const id = button.dataset.wish;
    if (!id) return;

    event.preventDefault();
    toggleWishlist(id);
  });
}
