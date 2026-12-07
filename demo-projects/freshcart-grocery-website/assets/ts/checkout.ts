/* ============================================================
   FRESHCART — checkout.ts
   Address book, delivery slots, payment selection, step
   navigation, validation, demo order placement and the
   orders list page.
============================================================ */

interface DeliverySlot {
  id: string;
  name: string;
  time: string;
  note: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const FC_SLOTS: DeliverySlot[] = [
  { id: "express", name: "Express Delivery", time: "Within 30 minutes", note: "Fastest available" },
  { id: "standard", name: "Standard Delivery", time: "Today, 2 – 4 hours", note: "Most popular" },
  { id: "slot-evening", name: "Scheduled", time: "Today, 6:00 PM – 8:00 PM", note: "Evening slot" },
  { id: "slot-morning", name: "Scheduled", time: "Tomorrow, 8:00 AM – 10:00 AM", note: "Morning slot" },
  { id: "slot-noon", name: "Scheduled", time: "Tomorrow, 12:00 PM – 2:00 PM", note: "Midday slot" },
];

const FC_PAYMENTS: PaymentMethod[] = [
  { id: "cod", name: "Cash on Delivery", description: "Pay in cash when your order arrives", icon: "bi-cash-coin" },
  { id: "upi", name: "UPI", description: "Google Pay, PhonePe, Paytm (demo)", icon: "bi-phone" },
  { id: "card", name: "Credit / Debit Card", description: "Simulated only — no card details collected", icon: "bi-credit-card" },
  { id: "netbanking", name: "Net Banking", description: "Simulated only — no credentials collected", icon: "bi-bank" },
];

const FC_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const FC_PIN_PATTERN = /^[1-9][0-9]{5}$/;

let fcAddresses: CustomerAddress[] = [];
let fcSelectedAddressId: string | null = null;
let fcSelectedSlotId: string | null = null;
let fcSelectedPaymentId: string | null = null;
let fcCheckoutStep = 1;

/* ------------------------------------------------------------
   ADDRESS BOOK
------------------------------------------------------------ */

function loadAddresses(): void {
  const stored = readStore<CustomerAddress[]>(FC_KEYS.addresses, []);
  fcAddresses = Array.isArray(stored) ? stored : [];
  fcSelectedAddressId = fcAddresses.length > 0 ? fcAddresses[0].id : null;
}

function saveAddresses(): void {
  writeStore(FC_KEYS.addresses, fcAddresses);
}

function getSelectedAddress(): CustomerAddress | null {
  if (!fcSelectedAddressId) return null;
  return fcAddresses.find((a) => a.id === fcSelectedAddressId) ?? null;
}

function addressLine(address: CustomerAddress): string {
  return [address.house, address.street, address.landmark, address.city, address.state, address.pin]
    .filter((part) => part && part.trim().length > 0)
    .join(", ");
}

function renderAddressList(): void {
  const list = qs<HTMLElement>("#fcAddressList");
  if (!list) return;

  if (fcAddresses.length === 0) {
    list.innerHTML = `<p style="font-size:.84rem;color:var(--fc-muted);margin:0 0 .6rem">
      No saved addresses yet — add one below to continue.</p>`;
    return;
  }

  list.innerHTML = fcAddresses
    .map(
      (address) => `
      <label class="fc-address ${address.id === fcSelectedAddressId ? "is-selected" : ""}" data-address="${address.id}">
        <input type="radio" name="fcAddress" value="${address.id}" ${address.id === fcSelectedAddressId ? "checked" : ""} />
        <span class="fc-address__body">
          <span class="fc-address__name">${address.name} · ${address.phone}</span>
          <span class="fc-address__text">${addressLine(address)}</span>
        </span>
        <button class="fc-address__del" type="button" data-address-del="${address.id}" aria-label="Delete this address">
          <i class="bi bi-trash3"></i>
        </button>
      </label>
    `
    )
    .join("");
}

function initAddressBook(): void {
  const form = qs<HTMLFormElement>("#fcAddressForm");
  const toggleBtn = qs<HTMLButtonElement>("#fcAddAddressBtn");
  const cancelBtn = qs<HTMLButtonElement>("#fcAddressCancel");

  toggleBtn?.addEventListener("click", () => {
    if (!form) return;
    form.hidden = false;
    toggleBtn.hidden = true;
    qs<HTMLInputElement>("#fcAddrName")?.focus();
  });

  cancelBtn?.addEventListener("click", () => {
    if (!form) return;
    form.hidden = true;
    if (toggleBtn) toggleBtn.hidden = false;
  });

  // Select an address
  document.addEventListener("change", (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target || target.name !== "fcAddress") return;
    fcSelectedAddressId = target.value;
    renderAddressList();
  });

  // Delete an address
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const del = target && target.closest ? target.closest<HTMLElement>("[data-address-del]") : null;
    if (!del) return;

    event.preventDefault();
    const id = del.dataset.addressDel;
    if (!id) return;

    fcAddresses = fcAddresses.filter((a) => a.id !== id);
    if (fcSelectedAddressId === id) {
      fcSelectedAddressId = fcAddresses.length > 0 ? fcAddresses[0].id : null;
    }
    saveAddresses();
    renderAddressList();
    showToast("Address removed", "info");
  });

  form?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const address = validateAddressForm();
    if (!address) return;

    fcAddresses.push(address);
    fcSelectedAddressId = address.id;
    saveAddresses();
    renderAddressList();

    form.reset();
    form.hidden = true;
    if (toggleBtn) toggleBtn.hidden = false;

    showToast("Address saved", "success");
  });
}

function validateAddressForm(): CustomerAddress | null {
  const name = qs<HTMLInputElement>("#fcAddrName");
  const phone = qs<HTMLInputElement>("#fcAddrPhone");
  const house = qs<HTMLInputElement>("#fcAddrHouse");
  const street = qs<HTMLInputElement>("#fcAddrStreet");
  const landmark = qs<HTMLInputElement>("#fcAddrLandmark");
  const city = qs<HTMLInputElement>("#fcAddrCity");
  const state = qs<HTMLInputElement>("#fcAddrState");
  const pin = qs<HTMLInputElement>("#fcAddrPin");

  let valid = true;

  const check = (
    input: HTMLInputElement | null,
    test: (value: string) => boolean,
    message: string
  ): void => {
    if (!input) return;
    if (!test(input.value.trim())) {
      setFieldError(input, message);
      valid = false;
    } else {
      setFieldValid(input);
    }
  };

  check(name, (v) => v.length >= 2, "Enter the recipient's full name.");
  check(phone, (v) => /^[6-9][0-9]{9}$/.test(v.replace(/\D/g, "")), "Enter a valid 10-digit mobile number.");
  check(house, (v) => v.length >= 1, "Enter your house / flat number.");
  check(street, (v) => v.length >= 3, "Enter your street or area.");
  check(city, (v) => v.length >= 2, "Enter your city.");
  check(state, (v) => v.length >= 2, "Enter your state.");
  check(pin, (v) => FC_PIN_PATTERN.test(v), "Enter a valid 6-digit PIN code.");

  if (!valid) {
    showToast("Please correct the highlighted address fields.", "error");
    return null;
  }

  return {
    id: `addr-${Date.now().toString(36)}`,
    name: name?.value.trim() ?? "",
    phone: phone?.value.trim() ?? "",
    house: house?.value.trim() ?? "",
    street: street?.value.trim() ?? "",
    landmark: landmark?.value.trim() ?? "",
    city: city?.value.trim() ?? "",
    state: state?.value.trim() ?? "",
    pin: pin?.value.trim() ?? "",
  };
}

/* ------------------------------------------------------------
   FIELD HELPERS
------------------------------------------------------------ */

function setFieldError(input: HTMLElement, message: string): void {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = message;
}

function setFieldValid(input: HTMLElement): void {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = "";
}

function clearFieldState(input: HTMLElement): void {
  input.classList.remove("is-invalid", "is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = "";
}

/* ------------------------------------------------------------
   SLOTS & PAYMENT RENDERING
------------------------------------------------------------ */

function renderSlots(): void {
  const wrap = qs<HTMLElement>("#fcSlotList");
  if (!wrap) return;

  wrap.innerHTML = FC_SLOTS.map(
    (slot) => `
      <button type="button" class="fc-slot ${slot.id === fcSelectedSlotId ? "is-selected" : ""}" data-slot="${slot.id}">
        <span class="fc-slot__name">${slot.name}</span>
        <span class="fc-slot__time">${slot.time}</span>
        <span class="fc-slot__price">${slot.note}</span>
      </button>
    `
  ).join("");
}

function renderPayments(): void {
  const wrap = qs<HTMLElement>("#fcPaymentList");
  if (!wrap) return;

  wrap.innerHTML = FC_PAYMENTS.map(
    (method) => `
      <label class="fc-pay ${method.id === fcSelectedPaymentId ? "is-selected" : ""}">
        <input type="radio" name="fcPayment" value="${method.id}" ${method.id === fcSelectedPaymentId ? "checked" : ""} />
        <span class="fc-pay__icon"><i class="bi ${method.icon}"></i></span>
        <span class="fc-pay__body">
          <span class="fc-pay__name">${method.name}</span>
          <span class="fc-pay__desc">${method.description}</span>
        </span>
      </label>
    `
  ).join("");
}

/* ------------------------------------------------------------
   STEP NAVIGATION
------------------------------------------------------------ */

function setCheckoutStep(step: number): void {
  fcCheckoutStep = Math.min(4, Math.max(1, step));

  qsa<HTMLElement>("[data-step-panel]").forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== fcCheckoutStep;
  });

  qsa<HTMLElement>("[data-step-indicator]").forEach((indicator) => {
    const index = Number(indicator.dataset.stepIndicator);
    indicator.classList.toggle("is-active", index === fcCheckoutStep);
    indicator.classList.toggle("is-done", index < fcCheckoutStep);
  });

  const backBtn = qs<HTMLButtonElement>("#fcStepBack");
  const nextBtn = qs<HTMLButtonElement>("#fcStepNext");
  const placeBtn = qs<HTMLButtonElement>("#fcPlaceOrder");

  if (backBtn) backBtn.hidden = fcCheckoutStep === 1;
  if (nextBtn) nextBtn.hidden = fcCheckoutStep === 4;
  if (placeBtn) placeBtn.hidden = fcCheckoutStep !== 4;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function validateStep(step: number): boolean {
  if (step === 1) {
    if (!getSelectedAddress()) {
      showToast("Please add or select a delivery address.", "error");
      return false;
    }
    return true;
  }

  if (step === 2) {
    if (!fcSelectedSlotId) {
      showToast("Please choose a delivery slot.", "error");
      return false;
    }
    return true;
  }

  if (step === 3) {
    if (!fcSelectedPaymentId) {
      showToast("Please select a payment method.", "error");
      return false;
    }
    return true;
  }

  return true;
}

/* ------------------------------------------------------------
   ORDER PLACEMENT
------------------------------------------------------------ */

function generateOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `FC-${stamp}-${rand}`;
}

function getOrders(): Order[] {
  const stored = readStore<Order[]>(FC_KEYS.orders, []);
  return Array.isArray(stored) ? stored : [];
}

function saveOrders(orders: Order[]): void {
  writeStore(FC_KEYS.orders, orders);
}

function placeDemoOrder(): Order | null {
  const address = getSelectedAddress();
  const slot = FC_SLOTS.find((s) => s.id === fcSelectedSlotId);
  const payment = FC_PAYMENTS.find((p) => p.id === fcSelectedPaymentId);

  if (!address || !slot || !payment) {
    showToast("Please complete every checkout step first.", "error");
    return null;
  }
  if (fcCart.length === 0) {
    showToast("Your cart is empty.", "error");
    return null;
  }

  const totals = calculateCartTotal();
  const coupon = getAppliedCoupon();

  const order: Order = {
    id: generateOrderId(),
    createdAt: Date.now(),
    items: fcCart.map((line) => ({ productId: line.productId, qty: line.qty })),
    subtotal: totals.itemsTotal,
    productDiscount: totals.productDiscount,
    delivery: totals.delivery,
    couponCode: coupon ? coupon.code : null,
    couponDiscount: totals.couponDiscount,
    total: totals.total,
    address,
    slot: slot.id,
    slotLabel: `${slot.name} · ${slot.time}`,
    payment: payment.name,
    status: "placed",
    eta: slot.time,
  };

  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);

  // Clear the cart now that the demo order exists.
  fcCart = [];
  fcCouponCode = null;
  saveCartState();

  return order;
}

function showOrderConfirmation(order: Order): void {
  const main = qs<HTMLElement>("#fcCheckoutMain");
  const confirm = qs<HTMLElement>("#fcCheckoutConfirm");
  const ref = qs<HTMLElement>("#fcOrderRef");
  const summary = qs<HTMLElement>("#fcOrderConfirmSummary");

  if (main) main.hidden = true;
  if (confirm) confirm.hidden = false;
  if (ref) ref.textContent = order.id;
  if (summary) {
    summary.innerHTML = `
      <div class="fc-summary__row"><span>Items</span><span>${order.items.reduce((n, i) => n + i.qty, 0)}</span></div>
      <div class="fc-summary__row"><span>Delivery slot</span><span>${order.slotLabel}</span></div>
      <div class="fc-summary__row"><span>Payment</span><span>${order.payment}</span></div>
      <div class="fc-summary__row"><span>Delivering to</span><span>${order.address.city} ${order.address.pin}</span></div>
      <div class="fc-summary__total"><span>Order total</span><span>${formatINR(order.total)}</span></div>
    `;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ------------------------------------------------------------
   INIT
------------------------------------------------------------ */

function initCheckout(): void {
  const layout = qs<HTMLElement>("#fcCheckoutMain");
  if (!layout) return;

  loadAddresses();
  renderAddressList();
  renderSlots();
  renderPayments();
  setCheckoutStep(1);

  // Show the address form immediately when nothing is saved.
  const form = qs<HTMLFormElement>("#fcAddressForm");
  const toggleBtn = qs<HTMLButtonElement>("#fcAddAddressBtn");
  if (fcAddresses.length === 0 && form) {
    form.hidden = false;
    if (toggleBtn) toggleBtn.hidden = true;
  }

  // Slot selection
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const slotBtn = target && target.closest ? target.closest<HTMLElement>("[data-slot]") : null;
    if (!slotBtn) return;
    fcSelectedSlotId = slotBtn.dataset.slot ?? null;
    renderSlots();
  });

  // Payment selection
  document.addEventListener("change", (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target || target.name !== "fcPayment") return;
    fcSelectedPaymentId = target.value;
    renderPayments();
  });

  // Step navigation
  qs<HTMLButtonElement>("#fcStepNext")?.addEventListener("click", () => {
    if (!validateStep(fcCheckoutStep)) return;
    setCheckoutStep(fcCheckoutStep + 1);
  });

  qs<HTMLButtonElement>("#fcStepBack")?.addEventListener("click", () => {
    setCheckoutStep(fcCheckoutStep - 1);
  });

  // Place order
  qs<HTMLButtonElement>("#fcPlaceOrder")?.addEventListener("click", () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    const order = placeDemoOrder();
    if (!order) return;

    refreshCartUI();
    showOrderConfirmation(order);
    showToast("Demo order placed — nothing was charged.", "success");
  });

  // Clear validation state as the user types
  qsa<HTMLElement>(".fc-input").forEach((input) => {
    input.addEventListener("input", () => clearFieldState(input));
  });
}

/* ------------------------------------------------------------
   ORDERS PAGE
------------------------------------------------------------ */

const FC_STATUS_LABELS: Record<DeliveryStatus, string> = {
  placed: "Order Placed",
  confirmed: "Order Confirmed",
  preparing: "Preparing Your Order",
  "out-for-delivery": "Out For Delivery",
  delivered: "Delivered Successfully",
};

function orderCardHTML(order: Order): string {
  const products = order.items
    .map((line) => getProduct(line.productId))
    .filter((p): p is Product => p !== undefined);

  const thumbs = products
    .slice(0, 4)
    .map((p) => `<img src="${p.image}" alt="${p.name}" loading="lazy" width="42" height="42" />`)
    .join("");

  const extra = products.length > 4 ? `<span class="fc-order__more">+${products.length - 4} more</span>` : "";
  const date = new Date(order.createdAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return `
    <article class="fc-order">
      <div class="fc-order__head">
        <div>
          <div class="fc-order__id">${order.id}</div>
          <div class="fc-order__date">${date}</div>
        </div>
        <span class="fc-order__status ${order.status === "delivered" ? "fc-order__status--done" : "fc-order__status--active"}">
          ${FC_STATUS_LABELS[order.status]}
        </span>
      </div>
      <div class="fc-order__body">
        <div class="fc-order__thumbs">${thumbs}${extra}</div>
        <span class="fc-order__total">${formatINR(order.total)}</span>
        <a href="order-tracking.html?order=${encodeURIComponent(order.id)}" class="fc-btn fc-btn--outline fc-btn--sm">
          Track Order <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    </article>
  `;
}

function renderOrdersPage(): void {
  const list = qs<HTMLElement>("#fcOrdersList");
  const empty = qs<HTMLElement>("#fcOrdersEmpty");
  if (!list) return;

  const orders = getOrders();

  if (orders.length === 0) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;
  list.innerHTML = orders.map(orderCardHTML).join("");
}
