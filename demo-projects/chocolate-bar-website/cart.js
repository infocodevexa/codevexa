const CART_STORAGE_KEY = "stride-cart-v1";
const cartList = document.querySelector("#cartList");
const headerCount = document.querySelector("#headerCount");
const subtotalEl = document.querySelector("#subtotal");
const totalEl = document.querySelector("#total");
const checkoutButton = document.querySelector("#checkout");
const checkoutNote = document.querySelector("#checkoutNote");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const spriteSize = { width: 2688, height: 1520 };
const flavorArt = [
  { name: "Peanut Cocoa", box: [98, 145, 403, 849] },
  { name: "Berry Oat", box: [620, 145, 402, 849] },
  { name: "Salted Caramel", box: [1137, 145, 402, 849] },
  { name: "Mint Chip", box: [1661, 145, 402, 849] },
  { name: "Strawberry", box: [2184, 145, 403, 849] }
];

function loadCart() {
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if (!saved) return [];

  try {
    const items = JSON.parse(saved);
    if (!Array.isArray(items)) return [];
    return items.filter((item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      Number.isFinite(item.price) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch (error) {
    console.error("Unable to read the saved shopping bag.", error);
    return [];
  }
}

let items = loadCart();

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

function createButton(label, className, text, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.setAttribute("aria-label", label);
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function createProductArt(name) {
  const flavor = flavorArt.find((entry) => entry.name === name);
  if (!flavor) return null;

  const pad = 4;
  const [x, y, width, height] = flavor.box;
  const cropX = x - pad;
  const cropY = y - pad;
  const cropWidth = width + pad * 2;
  const cropHeight = height + pad * 2;
  const art = document.createElement("span");
  art.className = "cart-art";
  art.setAttribute("aria-hidden", "true");
  art.style.backgroundSize =
    `${(spriteSize.width / cropWidth * 100).toFixed(4)}% ` +
    `${(spriteSize.height / cropHeight * 100).toFixed(4)}%`;
  art.style.backgroundPosition =
    `${(cropX / (spriteSize.width - cropWidth) * 100).toFixed(4)}% ` +
    `${(cropY / (spriteSize.height - cropHeight) * 100).toFixed(4)}%`;
  return art;
}

function removeItem(id) {
  items = items.filter((item) => item.id !== id);
  saveCart();
  render();
}

function changeQuantity(id, amount) {
  const item = items.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + amount);
  saveCart();
  render();
}

function renderItem(item) {
  const row = document.createElement("article");
  row.className = "cart-item";

  const main = document.createElement("div");
  main.className = "cart-item-main";
  const artWrap = document.createElement("div");
  artWrap.className = "cart-art-wrap";
  artWrap.setAttribute("aria-hidden", "true");
  const selectedFlavors = item.type === "pack" && Array.isArray(item.flavors)
    ? item.flavors
    : [item.name];
  if (item.type === "pack") artWrap.classList.add("is-pack");
  selectedFlavors.slice(0, 3).forEach((flavor) => {
    const art = createProductArt(flavor);
    if (art) artWrap.append(art);
  });

  const copy = document.createElement("div");
  copy.className = "cart-item-copy";
  const name = document.createElement("h2");
  name.textContent = item.name;
  const detail = document.createElement("p");
  detail.textContent = item.type === "pack" && Array.isArray(item.flavors)
    ? `Includes: ${item.flavors.join(" · ")}`
    : `Single bar · ${money.format(item.price)} each`;
  copy.append(name, detail);
  main.append(artWrap, copy);

  const actions = document.createElement("div");
  actions.className = "item-actions";
  const controls = document.createElement("div");
  controls.className = "qty-control";
  const decrease = createButton(`Decrease ${item.name} quantity`, "", "−", () => changeQuantity(item.id, -1));
  const quantity = document.createElement("output");
  quantity.value = String(item.quantity);
  quantity.textContent = String(item.quantity);
  const increase = createButton(`Increase ${item.name} quantity`, "", "+", () => changeQuantity(item.id, 1));
  controls.append(decrease, quantity, increase);

  const price = document.createElement("strong");
  price.className = "item-price";
  price.textContent = money.format(item.price * item.quantity);
  const remove = createButton(`Remove ${item.name}`, "remove-item", "Remove", () => removeItem(item.id));
  actions.append(controls, price, remove);
  row.append(main, actions);
  return row;
}

function render() {
  cartList.replaceChildren();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  headerCount.textContent = String(count);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  subtotalEl.textContent = money.format(subtotal);
  totalEl.textContent = money.format(subtotal);
  checkoutButton.disabled = items.length === 0;
  checkoutNote.hidden = true;

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-cart";
    const heading = document.createElement("h2");
    heading.textContent = "Your bag is waiting.";
    const message = document.createElement("p");
    message.textContent = "Pick a favourite bar or build a custom 3-pack and it will show up here.";
    const offer = document.createElement("a");
    offer.className = "offer-button";
    offer.href = "index.html#shop";
    offer.textContent = "Explore the flavours";
    empty.append(heading, message, offer);
    cartList.append(empty);
    return;
  }

  items.forEach((item) => cartList.append(renderItem(item)));
}

checkoutButton.addEventListener("click", () => {
  checkoutNote.hidden = false;
});

window.addEventListener("storage", (event) => {
  if (event.key === CART_STORAGE_KEY) {
    items = loadCart();
    render();
  }
});

render();
