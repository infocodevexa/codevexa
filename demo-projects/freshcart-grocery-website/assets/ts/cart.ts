/* ============================================================
   FRESHCART — cart.ts
   Cart state, persistence, totals, coupon handling and the
   cart page renderer.
============================================================ */

let fcCart: CartItem[] = [];
let fcCouponCode: string | null = null;

/* ------------------------------------------------------------
   STATE & PERSISTENCE
------------------------------------------------------------ */

function loadCartState(): void {
  const stored = readStore<CartItem[]>(FC_KEYS.cart, []);
  fcCart = Array.isArray(stored)
    ? stored.filter(
        (line) =>
          line &&
          typeof line.productId === "string" &&
          typeof line.qty === "number" &&
          line.qty > 0 &&
          getProduct(line.productId) !== undefined
      )
    : [];

  const coupon = readStore<string | null>(FC_KEYS.coupon, null);
  fcCouponCode = typeof coupon === "string" ? coupon : null;
}

function saveCartState(): void {
  writeStore(FC_KEYS.cart, fcCart);
  writeStore(FC_KEYS.coupon, fcCouponCode);
}

function getCart(): CartItem[] {
  return fcCart;
}

function getCartCount(): number {
  return fcCart.reduce((sum, line) => sum + line.qty, 0);
}

/* ------------------------------------------------------------
   MUTATIONS
------------------------------------------------------------ */

function addToCart(productId: string, qty: number = 1): void {
  const product = getProduct(productId);
  if (!product) return;
  if (!product.inStock) {
    showToast(`${product.name} is out of stock`, "error");
    return;
  }
  if (!Number.isFinite(qty) || qty < 1) {
    showToast("Invalid quantity", "error");
    return;
  }

  const existing = fcCart.find((line) => line.productId === productId);
  if (existing) existing.qty = Math.min(existing.qty + qty, 20);
  else fcCart.push({ productId, qty: Math.min(qty, 20) });

  saveCartState();
  refreshCartUI();
  showToast(`${product.name} added to cart`, "success");
}

function updateCartQuantity(productId: string, delta: number): void {
  const line = fcCart.find((entry) => entry.productId === productId);
  if (!line) return;

  const next = line.qty + delta;
  if (next <= 0) {
    removeFromCart(productId);
    return;
  }
  if (next > 20) {
    showToast("Maximum 20 units per item", "info");
    return;
  }

  line.qty = next;
  saveCartState();
  refreshCartUI();
}

function setCartQuantity(productId: string, qty: number): void {
  const line = fcCart.find((entry) => entry.productId === productId);
  if (!line) return;

  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }
  line.qty = Math.min(qty, 20);
  saveCartState();
  refreshCartUI();
}

function removeFromCart(productId: string): void {
  const product = getProduct(productId);
  fcCart = fcCart.filter((line) => line.productId !== productId);
  saveCartState();
  refreshCartUI();
  if (product) showToast(`${product.name} removed from cart`, "info");
}

function clearCart(): void {
  if (fcCart.length === 0) return;
  fcCart = [];
  fcCouponCode = null;
  saveCartState();
  refreshCartUI();
  showToast("Cart cleared", "info");
}

/* ------------------------------------------------------------
   TOTALS
------------------------------------------------------------ */

function getAppliedCoupon(): Coupon | null {
  if (!fcCouponCode) return null;
  return FC_COUPONS.find((c) => c.code === fcCouponCode) ?? null;
}

function calculateCartTotal(): CartTotals {
  let mrpTotal = 0;
  let itemsTotal = 0;
  let itemCount = 0;

  fcCart.forEach((line) => {
    const product = getProduct(line.productId);
    if (!product) return;
    mrpTotal += product.mrp * line.qty;
    itemsTotal += product.price * line.qty;
    itemCount += line.qty;
  });

  const delivery = itemsTotal === 0 ? 0 : itemsTotal >= FC_FREE_DELIVERY_OVER ? 0 : FC_DELIVERY_FEE;

  let couponDiscount = 0;
  const coupon = getAppliedCoupon();
  if (coupon && itemsTotal >= coupon.minOrder) {
    couponDiscount =
      coupon.type === "percent"
        ? Math.min((itemsTotal * coupon.value) / 100, coupon.maxDiscount)
        : Math.min(coupon.value, itemsTotal);
  }

  const total = Math.max(0, itemsTotal + delivery - couponDiscount);

  return {
    itemCount,
    mrpTotal,
    itemsTotal,
    productDiscount: mrpTotal - itemsTotal,
    delivery,
    couponDiscount,
    total,
    freeDeliveryGap: Math.max(0, FC_FREE_DELIVERY_OVER - itemsTotal),
  };
}

/* ------------------------------------------------------------
   COUPONS
------------------------------------------------------------ */

function applyCoupon(code: string): { ok: boolean; message: string } {
  const normalised = code.trim().toUpperCase();
  if (!normalised) return { ok: false, message: "Enter a coupon code." };

  const coupon = FC_COUPONS.find((c) => c.code === normalised);
  if (!coupon) return { ok: false, message: "That coupon code is not valid." };

  const { itemsTotal } = calculateCartTotal();
  if (itemsTotal < coupon.minOrder) {
    return {
      ok: false,
      message: `Add ${formatINR(coupon.minOrder - itemsTotal)} more to use ${coupon.code}.`,
    };
  }

  fcCouponCode = coupon.code;
  saveCartState();
  refreshCartUI();
  return { ok: true, message: `${coupon.code} applied — ${coupon.description}.` };
}

function removeCoupon(): void {
  fcCouponCode = null;
  saveCartState();
  refreshCartUI();
  showToast("Coupon removed", "info");
}

/* ------------------------------------------------------------
   UI REFRESH
------------------------------------------------------------ */

function bumpBadge(el: HTMLElement | null): void {
  if (!el) return;
  el.classList.remove("is-bump");
  void el.offsetWidth;
  el.classList.add("is-bump");
}

function refreshCartBadges(): void {
  const count = getCartCount();
  qsa<HTMLElement>("[data-cart-count]").forEach((el) => {
    el.textContent = String(count);
    el.hidden = count === 0;
  });
  bumpBadge(qs<HTMLElement>("#fcCartCount"));
}

/** Build the add button or quantity stepper for a product. */
function cartControlHTML(product: Product): string {
  const line = fcCart.find((entry) => entry.productId === product.id);

  if (!product.inStock) {
    return `<button class="fc-add" type="button" disabled>OUT OF STOCK</button>`;
  }

  if (!line) {
    return `
      <button class="fc-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">
        <i class="bi bi-plus-lg"></i> ADD
      </button>
    `;
  }

  return `
    <div class="fc-stepper" role="group" aria-label="Quantity for ${product.name}">
      <button type="button" data-qty="-1" data-id="${product.id}" aria-label="Decrease quantity">
        <i class="bi bi-dash-lg"></i>
      </button>
      <span aria-live="polite">${line.qty}</span>
      <button type="button" data-qty="1" data-id="${product.id}" aria-label="Increase quantity">
        <i class="bi bi-plus-lg"></i>
      </button>
    </div>
  `;
}

/** Re-render every add/stepper slot currently on the page. */
function refreshCartControls(): void {
  qsa<HTMLElement>("[data-cart-slot]").forEach((slot) => {
    const id = slot.dataset.cartSlot;
    if (!id) return;
    const product = getProduct(id);
    if (!product) return;
    slot.innerHTML = cartControlHTML(product);
  });
}

/** Update the cart page (if present) and all badges. */
function refreshCartUI(): void {
  refreshCartControls();
  refreshCartBadges();
  renderCartPage();
  updateSummaryUI();
}

/* ------------------------------------------------------------
   CART PAGE
------------------------------------------------------------ */

function cartItemHTML(line: CartItem): string {
  const product = getProduct(line.productId);
  if (!product) return "";

  return `
    <div class="fc-cart-item" data-cart-row="${product.id}">
      <img class="fc-cart-item__img" src="${product.image}" alt="${product.name}" loading="lazy" width="76" height="76" />
      <div class="fc-cart-item__info">
        <h3 class="fc-cart-item__name">${product.name}</h3>
        <div class="fc-cart-item__meta">${product.brand} · ${product.weight}</div>
        <div class="fc-cart-item__unit">
          ${formatINR(product.price)}
          ${product.mrp > product.price ? `<s style="color:var(--fc-muted);font-weight:400;font-size:.72rem">${formatINR(product.mrp)}</s>` : ""}
        </div>
      </div>
      <div class="fc-cart-item__right">
        <div class="fc-stepper" role="group" aria-label="Quantity for ${product.name}">
          <button type="button" data-qty="-1" data-id="${product.id}" aria-label="Decrease quantity">
            <i class="bi bi-dash-lg"></i>
          </button>
          <span aria-live="polite">${line.qty}</span>
          <button type="button" data-qty="1" data-id="${product.id}" aria-label="Increase quantity">
            <i class="bi bi-plus-lg"></i>
          </button>
        </div>
        <span class="fc-cart-item__total">${formatINR(product.price * line.qty)}</span>
        <button class="fc-cart-item__remove" type="button" data-remove="${product.id}" aria-label="Remove ${product.name}">
          <i class="bi bi-trash3"></i> Remove
        </button>
      </div>
    </div>
  `;
}

function renderCartPage(): void {
  const list = qs<HTMLElement>("#fcCartItems");
  const empty = qs<HTMLElement>("#fcCartEmpty");
  const countLabel = qs<HTMLElement>("#fcCartItemCount");
  const listWrap = qs<HTMLElement>("#fcCartListWrap");
  const clearBtn = qs<HTMLElement>("#fcClearCart");

  if (!list) return;

  const totals = calculateCartTotal();

  if (countLabel) countLabel.textContent = String(totals.itemCount);

  if (fcCart.length === 0) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    if (listWrap) listWrap.hidden = true;
    if (clearBtn) clearBtn.hidden = true;
    return;
  }

  if (empty) empty.hidden = true;
  if (listWrap) listWrap.hidden = false;
  if (clearBtn) clearBtn.hidden = false;

  list.innerHTML = fcCart.map(cartItemHTML).join("");
}

/* ------------------------------------------------------------
   SUMMARY PANEL (cart + checkout pages)
------------------------------------------------------------ */

function updateSummaryUI(): void {
  const totals = calculateCartTotal();
  const coupon = getAppliedCoupon();

  const setText = (selector: string, value: string): void => {
    const el = qs<HTMLElement>(selector);
    if (el) el.textContent = value;
  };

  setText("#fcSumMrp", formatINR(totals.mrpTotal));
  setText("#fcSumProductDiscount", `−${formatINR(totals.productDiscount)}`);
  setText("#fcSumDelivery", totals.delivery === 0 ? "FREE" : formatINR(totals.delivery));
  setText("#fcSumTotal", formatINR(totals.total));
  setText("#fcSumItemCount", String(totals.itemCount));

  const couponRow = qs<HTMLElement>("#fcSumCouponRow");
  if (couponRow) {
    couponRow.hidden = totals.couponDiscount <= 0;
    setText("#fcSumCouponCode", coupon ? coupon.code : "");
    setText("#fcSumCoupon", `−${formatINR(totals.couponDiscount)}`);
  }

  // Free-delivery progress bar
  const bar = qs<HTMLElement>("#fcFreeBar");
  const fill = qs<HTMLElement>("#fcFreeBarFill");
  const barText = qs<HTMLElement>("#fcFreeBarText");
  if (bar && fill && barText) {
    if (totals.itemsTotal === 0) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      const pct = Math.min(100, (totals.itemsTotal / FC_FREE_DELIVERY_OVER) * 100);
      fill.style.width = `${pct}%`;
      barText.textContent =
        totals.freeDeliveryGap > 0
          ? `Add ${formatINR(totals.freeDeliveryGap)} more for FREE delivery`
          : "You've unlocked FREE delivery 🎉";
    }
  }

  // Coupon applied state
  const applied = qs<HTMLElement>("#fcCouponApplied");
  const form = qs<HTMLElement>("#fcCouponForm");
  const appliedCode = qs<HTMLElement>("#fcCouponAppliedCode");
  const appliedDesc = qs<HTMLElement>("#fcCouponAppliedDesc");

  if (applied && form) {
    const active = coupon !== null && totals.couponDiscount > 0;
    applied.hidden = !active;
    form.hidden = active;
    if (active && appliedCode) appliedCode.textContent = coupon!.code;
    if (active && appliedDesc) appliedDesc.textContent = coupon!.description;
  }

  // Checkout button disabled when empty
  const checkoutBtn = qs<HTMLButtonElement>("#fcCheckoutBtn");
  if (checkoutBtn) checkoutBtn.disabled = fcCart.length === 0;
}

/* ------------------------------------------------------------
   EVENT WIRING
------------------------------------------------------------ */

function initCartActions(): void {
  // Delegated clicks for add / quantity / remove anywhere on the page.
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target || !target.closest) return;

    const addBtn = target.closest<HTMLElement>("[data-add]");
    if (addBtn) {
      const id = addBtn.dataset.add;
      if (id) addToCart(id);
      return;
    }

    const qtyBtn = target.closest<HTMLElement>("[data-qty]");
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      const delta = Number(qtyBtn.dataset.qty);
      if (id && Number.isFinite(delta)) updateCartQuantity(id, delta);
      return;
    }

    const removeBtn = target.closest<HTMLElement>("[data-remove]");
    if (removeBtn) {
      const id = removeBtn.dataset.remove;
      if (id) removeFromCart(id);
    }
  });

  // Clear cart
  qs<HTMLElement>("#fcClearCart")?.addEventListener("click", () => clearCart());

  // Coupon form
  const couponForm = qs<HTMLFormElement>("#fcCouponForm");
  const couponInput = qs<HTMLInputElement>("#fcCouponInput");
  const couponMsg = qs<HTMLElement>("#fcCouponMsg");

  couponForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    if (!couponInput) return;

    const result = applyCoupon(couponInput.value);

    if (couponMsg) {
      couponMsg.textContent = result.message;
      couponMsg.className = `fc-coupon__msg ${result.ok ? "is-ok" : "is-error"}`;
    }
    couponInput.classList.toggle("is-invalid", !result.ok);

    if (result.ok) {
      couponInput.value = "";
      showToast(result.message, "success");
    } else {
      showToast(result.message, "error");
    }
  });

  couponInput?.addEventListener("input", () => {
    couponInput.classList.remove("is-invalid");
    if (couponMsg) couponMsg.textContent = "";
  });

  // Remove coupon
  qs<HTMLElement>("#fcCouponRemove")?.addEventListener("click", () => {
    removeCoupon();
    if (couponMsg) {
      couponMsg.textContent = "";
      couponMsg.className = "fc-coupon__msg";
    }
  });
}
