/* ============================================================
   FRESHCART — tracking.ts
   Order tracking page: timeline, delivery partner, simulated
   live progress and the demo map panel.
============================================================ */

interface TrackingStep {
  status: DeliveryStatus;
  label: string;
  icon: string;
}

const FC_TRACK_STEPS: TrackingStep[] = [
  { status: "placed", label: "Order Placed", icon: "bi-receipt" },
  { status: "confirmed", label: "Order Confirmed", icon: "bi-check2-circle" },
  { status: "preparing", label: "Preparing Your Order", icon: "bi-basket" },
  { status: "out-for-delivery", label: "Out For Delivery", icon: "bi-truck" },
  { status: "delivered", label: "Delivered Successfully", icon: "bi-house-check" },
];

let fcTrackingTimer: number | null = null;

/* ------------------------------------------------------------
   HELPERS
------------------------------------------------------------ */

function statusIndex(status: DeliveryStatus): number {
  const index = FC_TRACK_STEPS.findIndex((step) => step.status === status);
  return index === -1 ? 0 : index;
}

function getOrderFromUrl(): Order | null {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("order");
  const orders = getOrders();

  if (id) {
    const match = orders.find((order) => order.id === id);
    if (match) return match;
  }
  return orders.length > 0 ? orders[0] : null;
}

function formatOrderDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/* ------------------------------------------------------------
   RENDERING
------------------------------------------------------------ */

function renderTimeline(order: Order): void {
  const wrap = qs<HTMLElement>("#fcTimeline");
  const fill = qs<HTMLElement>("#fcTimelineFill");
  if (!wrap) return;

  const current = statusIndex(order.status);

  wrap.innerHTML = FC_TRACK_STEPS.map((step, index) => {
    const state = index < current ? "is-done" : index === current ? "is-active" : "";
    const time =
      index < current
        ? "Completed"
        : index === current
          ? order.status === "delivered"
            ? "Delivered"
            : "In progress"
          : "Pending";

    return `
      <div class="fc-tl-step ${state}">
        <span class="fc-tl-step__dot"><i class="bi ${step.icon}"></i></span>
        <span class="fc-tl-step__body">
          <span class="fc-tl-step__label">${step.label}</span>
          <span class="fc-tl-step__time">${time}</span>
        </span>
      </div>
    `;
  }).join("");

  if (fill) {
    const pct = (current / (FC_TRACK_STEPS.length - 1)) * 100;
    const vertical = window.matchMedia("(max-width: 768px)").matches;
    if (vertical) {
      fill.style.width = "100%";
      fill.style.height = `${pct}%`;
    } else {
      fill.style.height = "100%";
      fill.style.width = `${pct}%`;
    }
  }
}

function renderTrackingPage(): void {
  const root = qs<HTMLElement>("#fcTrackingRoot");
  if (!root) return;

  const order = getOrderFromUrl();
  const empty = qs<HTMLElement>("#fcTrackingEmpty");

  if (!order) {
    root.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  root.hidden = false;
  if (empty) empty.hidden = true;

  const setText = (selector: string, value: string): void => {
    const el = qs<HTMLElement>(selector);
    if (el) el.textContent = value;
  };

  setText("#fcTrackOrderId", order.id);
  setText("#fcTrackDate", formatOrderDate(order.createdAt));
  setText("#fcTrackEta", order.eta);
  setText("#fcTrackAmount", formatINR(order.total));
  setText("#fcTrackSlot", order.slotLabel);
  setText("#fcTrackPayment", order.payment);
  setText("#fcTrackAddress", `${order.address.name}, ${addressLine(order.address)}`);
  setText("#fcTrackPhone", order.address.phone);
  setText("#fcTrackItemCount", String(order.items.reduce((n, i) => n + i.qty, 0)));

  const statusLabel = qs<HTMLElement>("#fcTrackStatusLabel");
  if (statusLabel) statusLabel.textContent = FC_STATUS_LABELS[order.status];

  renderTimeline(order);
}

/* ------------------------------------------------------------
   SIMULATED LIVE PROGRESS
   Advances the demo order one step every few seconds, stopping
   at "Out For Delivery". Clearly a frontend simulation.
------------------------------------------------------------ */

function startTrackingSimulation(order: Order): void {
  stopTrackingSimulation();

  if (order.status === "delivered" || order.status === "out-for-delivery") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  fcTrackingTimer = window.setInterval(() => {
    const orders = getOrders();
    const stored = orders.find((o) => o.id === order.id);
    if (!stored) {
      stopTrackingSimulation();
      return;
    }

    const next = statusIndex(stored.status) + 1;
    if (next >= FC_TRACK_STEPS.length - 1) {
      stored.status = "out-for-delivery";
      saveOrders(orders);
      renderTrackingPage();
      stopTrackingSimulation();
      return;
    }

    stored.status = FC_TRACK_STEPS[next].status;
    saveOrders(orders);
    renderTrackingPage();
  }, 7000);
}

function stopTrackingSimulation(): void {
  if (fcTrackingTimer === null) return;
  window.clearInterval(fcTrackingTimer);
  fcTrackingTimer = null;
}

function initTracking(): void {
  const root = qs<HTMLElement>("#fcTrackingRoot");
  if (!root) return;

  renderTrackingPage();

  const order = getOrderFromUrl();
  if (order) startTrackingSimulation(order);

  // Pause the simulation while the tab is hidden.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopTrackingSimulation();
    } else {
      const current = getOrderFromUrl();
      if (current) startTrackingSimulation(current);
    }
  });

  window.addEventListener("beforeunload", stopTrackingSimulation);
}
