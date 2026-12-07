(() => {
  const storageKey = "stem-story-cart";
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  const readCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(item.price) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    } catch (error) {
      console.error("Could not read the flower cart.", error);
      return [];
    }
  };

  let items = readCart();
  const saveCart = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the flower cart.", error);
    }
  };

  const updateCount = () => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach((badge) => {
      badge.textContent = String(count);
    });
  };

  const list = document.querySelector("#cart-items");
  const empty = document.querySelector("#cart-empty");
  const summary = document.querySelector("#cart-summary");

  const renderCart = () => {
    if (!list || !empty || !summary) return;
    list.replaceChildren();
    empty.hidden = items.length > 0;
    summary.hidden = items.length === 0;

    let total = 0;
    items.forEach((item) => {
      total += item.price * item.quantity;
      const row = document.createElement("article");
      row.className = "cart-item";
      const details = document.createElement("div");
      const name = document.createElement("h2");
      name.className = "cart-item__name";
      name.textContent = item.name;
      const quantity = document.createElement("p");
      quantity.textContent = `Quantity: ${item.quantity}`;
      details.append(name, quantity);

      const price = document.createElement("strong");
      price.textContent = formatter.format(item.price * item.quantity);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "cart-remove";
      remove.dataset.removeCartItem = item.name;
      remove.textContent = "Remove";
      row.append(details, price, remove);
      list.append(row);
    });

    const totalLabel = document.querySelector("#cart-total");
    if (totalLabel) totalLabel.textContent = formatter.format(total);
  };

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
      const name = addButton.dataset.addToCart;
      const price = Number(addButton.dataset.price);
      if (!name || !Number.isFinite(price) || price < 0) {
        console.error("A bouquet has invalid cart details.", addButton);
        return;
      }

      const existing = items.find((item) => item.name === name);
      if (existing) existing.quantity += 1;
      else items.push({ name, price, quantity: 1 });
      saveCart();
      updateCount();
      renderCart();
      const originalLabel = addButton.textContent;
      addButton.textContent = "Added to cart ✓";
      window.setTimeout(() => { addButton.textContent = originalLabel; }, 1200);
      return;
    }

    const removeButton = event.target.closest("[data-remove-cart-item]");
    if (removeButton) {
      items = items.filter((item) => item.name !== removeButton.dataset.removeCartItem);
      saveCart();
      updateCount();
      renderCart();
    }
  });

  updateCount();
  renderCart();
})();
