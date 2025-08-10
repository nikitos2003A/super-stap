(function () {
  const cartCountEl = document.querySelector("[data-cart-count]");

  function updateCartCount(n) {
    if (cartCountEl) cartCountEl.textContent = n;
  }

  async function addToCart(id, qty = 1) {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, qty })
    });
    const data = await res.json();
    if (data.count !== undefined) updateCartCount(data.count);
  }

  async function buyNow(id) {
    await addToCart(id, 1);
    const res = await fetch("/api/cart/checkout", { method: "POST" });
    const data = await res.json();
    if (data.ok) alert(`Заказ оформлен. Итого: ${data.total}€`);
    else alert(data.error || "Ошибка оформления");
  }

  function toggleLocalList(key, id) {
    const list = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    if (list.has(id)) list.delete(id); else list.add(id);
    localStorage.setItem(key, JSON.stringify([...list]));
    return list.has(id);
  }

  function isInList(key, id) {
    const list = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    return list.has(id);
  }

  function renderState(btn, active) {
    btn.classList.toggle("active", active);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;

    if (t.classList.contains("btn-add")) {
      e.preventDefault();
      addToCart(t.dataset.id);
    }

    if (t.classList.contains("btn-buy")) {
      e.preventDefault();
      buyNow(t.dataset.id);
    }

    if (t.classList.contains("btn-fav")) {
      e.preventDefault();
      const active = toggleLocalList("favorites", t.dataset.id);
      renderState(t, active);
    }

    if (t.classList.contains("btn-compare")) {
      e.preventDefault();
      const active = toggleLocalList("compare", t.dataset.id);
      renderState(t, active);
    }
  });

  // Init state for fav/compare buttons
  document.querySelectorAll(".btn-fav").forEach(btn => renderState(btn, isInList("favorites", btn.dataset.id)));
  document.querySelectorAll(".btn-compare").forEach(btn => renderState(btn, isInList("compare", btn.dataset.id)));
})();
