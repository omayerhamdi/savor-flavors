/* Savor — site behaviour. No dependencies. */
import {
  CATEGORIES, PRODUCERS, PRODUCTS, FREE_SHIPPING, SHIPPING_FEE,
  byId, producerOf, categoryOf, money,
} from "./data.js";
import { packshot, seal, emptyBasket } from "./art.js";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="assets/icons/sprite.svg#i-${name}"></use></svg>`;
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------------------------------------------------------------- Cart store */
const KEY = "savor-cart";
const cart = {
  read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  },
  write(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ }
    document.dispatchEvent(new CustomEvent("cart:change"));
  },
  add(id, qty = 1) {
    const d = this.read();
    d[id] = Math.min(20, (d[id] || 0) + qty);
    this.write(d);
  },
  set(id, qty) {
    const d = this.read();
    if (qty <= 0) delete d[id]; else d[id] = Math.min(20, qty);
    this.write(d);
  },
  lines() {
    return Object.entries(this.read())
      .map(([id, qty]) => ({ product: byId(PRODUCTS, id), qty }))
      .filter((l) => l.product);
  },
  count() { return this.lines().reduce((n, l) => n + l.qty, 0); },
  subtotal() { return this.lines().reduce((n, l) => n + l.qty * l.product.price, 0); },
};

function updateCount(bump = false) {
  const n = cart.count();
  $$("[data-cart-count]").forEach((el) => {
    el.textContent = n ? String(n) : "";
    if (bump) {
      el.classList.remove("is-bumped");
      void el.offsetWidth;
      el.classList.add("is-bumped");
    }
  });
  const link = $("[data-cart-link]");
  if (link) link.setAttribute("aria-label", n ? `Bag, ${n} item${n > 1 ? "s" : ""}` : "Bag, empty");
}

/* ---------------------------------------------------------------- Toast */
let toastTimer;
function toast(message, withLink = true) {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.innerHTML = `${icon("check")}<span>${esc(message)}</span>${withLink ? '<a href="cart.html">View bag</a>' : ""}`;
  requestAnimationFrame(() => el.classList.add("is-visible"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3800);
}

function addToCart(id, qty = 1, button) {
  const p = byId(PRODUCTS, id);
  if (!p) return;
  cart.add(id, qty);
  updateCount(true);
  toast(`${p.name} added to your bag`);
  if (button && button.classList.contains("quick-add")) {
    button.classList.add("is-added");
    button.innerHTML = icon("check");
    setTimeout(() => {
      button.classList.remove("is-added");
      button.innerHTML = icon("plus");
    }, 1600);
  }
}

/* ---------------------------------------------------------------- Shared UI */
function header() {
  const head = $(".site-header");
  const onScroll = () => head?.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = icon(open ? "x" : "list");
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  matchMedia("(min-width: 52.01rem)").addEventListener("change", () => setOpen(false));
}

function reveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

/* Delegated add-to-cart for any [data-add] button */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  e.preventDefault();
  const qtyEl = btn.dataset.qtyFrom ? $(btn.dataset.qtyFrom) : null;
  addToCart(btn.dataset.add, qtyEl ? Number(qtyEl.value) || 1 : 1, btn);
});

/* ---------------------------------------------------------------- Product card */
function card(p, { heading = "h3" } = {}) {
  const prod = producerOf(p);
  const cat = categoryOf(p);
  return `<article class="card">
    <div class="card__media" style="--tint:${cat.tint}">
      ${packshot(p)}
      ${p.badge ? `<span class="card__badge">${esc(p.badge)}</span>` : ""}
    </div>
    <p class="card__meta">${esc(prod.place.split(",").pop().trim())} · ${esc(p.size)}</p>
    <${heading} class="card__title"><a href="product.html?p=${p.id}">${esc(p.name)}</a></${heading}>
    <div class="card__foot">
      <span class="price">${money(p.price)}</span>
      <button class="quick-add" type="button" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${icon("plus")}</button>
    </div>
  </article>`;
}

/* ---------------------------------------------------------------- Pages */
const pages = {
  home() {
    const grid = $("#featured-products");
    if (grid) grid.innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map((p) => card(p)).join("");

    const cats = $("#category-list");
    if (cats) {
      cats.innerHTML = CATEGORIES.map((c) => {
        const items = PRODUCTS.filter((p) => p.category === c.id);
        return `<li><a class="category" href="shop.html?category=${c.id}">
          <span class="category__art" style="--tint:${c.tint}">${packshot(items[0])}</span>
          <span class="category__label">${esc(c.name)} ${icon("arrow-up-right")}</span>
          <span class="category__count">${items.length} products</span>
        </a></li>`;
      }).join("");
    }
  },

  shop() {
    const params = new URLSearchParams(location.search);
    const state = {
      category: params.get("category") || "all",
      producer: params.get("producer") || "",
      q: params.get("q") || "",
      sort: params.get("sort") || "featured",
    };
    if (!CATEGORIES.some((c) => c.id === state.category)) state.category = "all";
    if (!byId(PRODUCERS, state.producer)) state.producer = "";

    const chips = $("#category-chips");
    const search = $("#search");
    const sort = $("#sort");
    const grid = $("#product-grid");
    const count = $("#result-count");
    const empty = $("#empty-state");
    const banner = $("#producer-banner");

    chips.innerHTML = [{ id: "all", name: "All" }, ...CATEGORIES]
      .map((c) => `<button class="chip" type="button" data-category="${c.id}" aria-pressed="${c.id === state.category}">${esc(c.name)}</button>`)
      .join("");
    search.value = state.q;
    sort.value = state.sort;
    $("#empty-art").innerHTML = emptyBasket;

    const sync = () => {
      const p = new URLSearchParams();
      if (state.category !== "all") p.set("category", state.category);
      if (state.producer) p.set("producer", state.producer);
      if (state.q) p.set("q", state.q);
      if (state.sort !== "featured") p.set("sort", state.sort);
      const qs = p.toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    };

    const render = () => {
      const q = state.q.trim().toLowerCase();
      let list = PRODUCTS.filter((p) =>
        (state.category === "all" || p.category === state.category) &&
        (!state.producer || p.producer === state.producer) &&
        (!q || [p.name, p.notes, producerOf(p).name, producerOf(p).place, categoryOf(p).name]
          .join(" ").toLowerCase().includes(q)));
      if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
      if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
      if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      if (state.sort === "featured") list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

      grid.innerHTML = list.map((p) => card(p, { heading: "h2" })).join("");
      empty.hidden = list.length > 0;
      count.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;

      if (state.producer) {
        const pr = byId(PRODUCERS, state.producer);
        banner.hidden = false;
        banner.innerHTML = `<p>Showing products from <strong>${esc(pr.name)}</strong>, ${esc(pr.place)}</p>
          <button class="arrow-link" type="button" data-clear-producer>${icon("x")} Show all producers</button>`;
      } else {
        banner.hidden = true;
      }
      sync();
    };

    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-category]");
      if (!b) return;
      state.category = b.dataset.category;
      $$(".chip", chips).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      render();
    });
    let t;
    search.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = search.value; render(); }, 150);
    });
    $("#search-form").addEventListener("submit", (e) => { e.preventDefault(); state.q = search.value; render(); });
    sort.addEventListener("change", () => { state.sort = sort.value; render(); });
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-clear-producer]")) { state.producer = ""; render(); }
      if (e.target.closest("[data-reset]")) {
        state.category = "all"; state.producer = ""; state.q = ""; search.value = "";
        $$(".chip", chips).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.category === "all")));
        render();
      }
    });
    if (params.has("focus")) search.focus();
    render();
  },

  product() {
    const id = new URLSearchParams(location.search).get("p");
    const p = byId(PRODUCTS, id);
    const root = $("#pdp");
    if (!p) {
      document.title = "Product not found — Savor";
      root.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
        ${emptyBasket}<h1 class="h2" style="font-size:var(--step-3)">We couldn't find that product</h1>
        <p class="muted">It may have sold out for the season or the link is incomplete.</p>
        <a class="btn" href="shop.html">Browse the pantry ${icon("arrow-right", "icon-arrow")}</a></div>`;
      return;
    }
    const prod = producerOf(p);
    const cat = categoryOf(p);
    document.title = `${p.name} — ${prod.name} — Savor`;
    $('meta[name="description"]')?.setAttribute("content", p.description);
    $("#crumb-cat").innerHTML = `<a href="shop.html?category=${cat.id}">${esc(cat.name)}</a>`;
    $("#crumb-current").textContent = p.name;

    const left = FREE_SHIPPING - p.price;
    root.innerHTML = `
      <div class="pdp__media">
        <div class="pdp__stage" style="--tint:${cat.tint}">
          ${packshot(p, { title: true })}
          <span class="pdp__stage-note">${icon("map-pin")} ${esc(prod.place)}</span>
        </div>
      </div>
      <div class="pdp__info">
        <p class="eyebrow">${esc(cat.name)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="pdp__producer">By <a class="text-link" href="shop.html?producer=${prod.id}">${esc(prod.name)}</a></p>
        <p class="pdp__price" style="margin-top:1rem">${money(p.price)} <small>${esc(p.size)}</small></p>
        <p class="pdp__desc">${esc(p.description)}</p>
        <dl class="facts">
          <div><dt>Origin</dt><dd>${esc(prod.place.split(",").pop().trim())}</dd></div>
          <div><dt>Size</dt><dd>${esc(p.size)}</dd></div>
          <div><dt>Tastes of</dt><dd>${esc(p.notes.split(",")[0])}</dd></div>
        </dl>
        <div class="buy-row">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-step="-1" aria-label="Decrease quantity" disabled>${icon("minus")}</button>
            <input id="qty" type="number" inputmode="numeric" min="1" max="20" value="1" aria-label="Quantity" readonly>
            <button type="button" data-step="1" aria-label="Increase quantity">${icon("plus")}</button>
          </div>
          <button class="btn" type="button" data-add="${p.id}" data-qty-from="#qty">${icon("handbag")} Add to bag</button>
        </div>
        <p class="ship-note">${icon("truck")} ${left > 0 ? `Free delivery on orders over ${money(FREE_SHIPPING)}` : "This item ships free"}</p>
        <div class="accordion">
          <details open><summary>Tasting notes ${icon("plus")}</summary><div class="panel"><p>${esc(p.notes)}.</p></div></details>
          <details><summary>How to use ${icon("plus")}</summary><div class="panel"><p>${esc(p.use)}</p></div></details>
          <details><summary>About the producer ${icon("plus")}</summary><div class="panel"><p>${esc(prod.story)}</p>
            <p><a class="arrow-link" href="shop.html?producer=${prod.id}">More from ${esc(prod.name)} ${icon("arrow-right")}</a></p></div></details>
          <details><summary>Delivery and returns ${icon("plus")}</summary><div class="panel"><p>Orders leave us within two working days in paper and card packaging. If something arrives damaged, write to us within 14 days and we will replace it.</p></div></details>
        </div>
      </div>`;

    const qty = $("#qty");
    const [dec, inc] = $$("[data-step]", root);
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-step]");
      if (!b) return;
      qty.value = Math.max(1, Math.min(20, Number(qty.value) + Number(b.dataset.step)));
      dec.disabled = qty.value <= 1;
      inc.disabled = qty.value >= 20;
    });

    const related = PRODUCTS.filter((x) => x.id !== p.id && (x.producer === p.producer || x.category === p.category)).slice(0, 4);
    $("#related").innerHTML = related.map((x) => card(x)).join("");
  },

  producers() {
    $("#producer-list").innerHTML = PRODUCERS.map((pr) => {
      const n = PRODUCTS.filter((p) => p.producer === pr.id).length;
      return `<li class="producer reveal">
        <div class="producer__top">${seal(pr)}<div>
          <h2>${esc(pr.name)}</h2>
          <p class="producer__place" style="margin:0">${icon("map-pin")} ${esc(pr.place)}</p></div></div>
        <p>${esc(pr.story)}</p>
        <ul class="producer__tags" role="list">${pr.focus.map((f) => `<li class="tag">${esc(f)}</li>`).join("")}<li class="tag">Since ${pr.since}</li></ul>
        <a class="arrow-link" href="shop.html?producer=${pr.id}">Shop ${n} product${n > 1 ? "s" : ""} <span class="visually-hidden">from ${esc(pr.name)}</span>${icon("arrow-right")}</a>
      </li>`;
    }).join("");
  },

  cart() {
    const root = $("#cart");
    const dialog = $("#checkout-dialog");

    const render = () => {
      const lines = cart.lines();
      if (!lines.length) {
        root.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${emptyBasket}
          <h2>Your bag is empty</h2>
          <p class="muted">Start with something small: a tin of tea or a jar of honey.</p>
          <a class="btn" href="shop.html">Browse the pantry ${icon("arrow-right", "icon-arrow")}</a></div>`;
        return;
      }
      const sub = cart.subtotal();
      const ship = sub >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
      const pct = Math.min(100, (sub / FREE_SHIPPING) * 100);
      root.innerHTML = `
        <section aria-labelledby="lines-title">
          <h2 id="lines-title" class="visually-hidden">Items</h2>
          <ul class="cart-lines" role="list">
            ${lines.map(({ product: p, qty }) => `
              <li class="cart-line">
                <a class="cart-line__media" href="product.html?p=${p.id}" style="--tint:${categoryOf(p).tint}" tabindex="-1" aria-hidden="true">${packshot(p)}</a>
                <div>
                  <h2><a href="product.html?p=${p.id}">${esc(p.name)}</a></h2>
                  <p class="cart-line__meta">${esc(producerOf(p).name)} · ${esc(p.size)} · ${money(p.price)}</p>
                  <div class="cart-line__actions">
                    <div class="qty" role="group" aria-label="Quantity of ${esc(p.name)}">
                      <button type="button" data-set="${p.id}" data-to="${qty - 1}" aria-label="Decrease quantity">${icon(qty > 1 ? "minus" : "trash")}</button>
                      <output aria-live="polite">${qty}</output>
                      <button type="button" data-set="${p.id}" data-to="${qty + 1}" aria-label="Increase quantity" ${qty >= 20 ? "disabled" : ""}>${icon("plus")}</button>
                    </div>
                    <button class="remove" type="button" data-set="${p.id}" data-to="0">Remove<span class="visually-hidden"> ${esc(p.name)}</span></button>
                  </div>
                </div>
                <p class="cart-line__total">${money(p.price * qty)}</p>
              </li>`).join("")}
          </ul>
          <p style="margin-top:1.5rem"><a class="arrow-link" href="shop.html">${icon("arrow-left")} Continue shopping</a></p>
        </section>
        <aside class="summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Summary</h2>
          <div class="progress">
            <p>${ship ? `Add <strong>${money(FREE_SHIPPING - sub)}</strong> more for free delivery` : "Your order ships free"}</p>
            <div class="progress__bar" role="progressbar" aria-label="Progress to free delivery" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><span style="width:${pct}%"></span></div>
          </div>
          <dl>
            <div><dt>Subtotal</dt><dd>${money(sub)}</dd></div>
            <div><dt>Delivery</dt><dd>${ship ? money(ship) : "Free"}</dd></div>
            <div class="total"><dt>Total</dt><dd>${money(sub + ship)}</dd></div>
          </dl>
          <button class="btn btn--block" type="button" data-checkout>Checkout ${icon("arrow-right", "icon-arrow")}</button>
          <p class="fine">Taxes calculated at checkout.</p>
        </aside>`;
    };

    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-set]");
      if (b) {
        const focusKey = b.dataset.to > (cart.read()[b.dataset.set] || 0) ? "inc" : "dec";
        cart.set(b.dataset.set, Number(b.dataset.to));
        updateCount();
        render();
        // keep keyboard focus near where it was
        const again = $(`[data-set="${b.dataset.set}"]${focusKey === "inc" ? ":nth-of-type(2)" : ""}`, root);
        (again || $("h1"))?.focus?.();
        return;
      }
      if (e.target.closest("[data-checkout]")) dialog?.showModal();
    });
    dialog?.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
    render();
  },
};

/* ---------------------------------------------------------------- Forms (demo) */
function forms() {
  $$("form[data-demo]").forEach((form) => {
    form.noValidate = true;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      $$("[required]", form).forEach((field) => {
        const err = $(`#${field.id}-error`, form);
        let msg = "";
        if (!field.value.trim()) msg = `Please enter your ${field.dataset.label || "details"}.`;
        else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value)) msg = "That email doesn't look right. Check for a missing @ or dot.";
        field.setAttribute("aria-invalid", String(Boolean(msg)));
        if (err) err.innerHTML = msg ? `${icon("x")}${esc(msg)}` : "";
        if (msg && !firstBad) firstBad = field;
      });
      if (firstBad) { firstBad.focus(); return; }
      const ok = $(form.dataset.success);
      form.hidden = true;
      if (ok) { ok.hidden = false; ok.focus(); }
    });
  });
}

/* ---------------------------------------------------------------- Boot */
header();
updateCount();
document.addEventListener("cart:change", () => updateCount());
window.addEventListener("storage", (e) => { if (e.key === KEY) updateCount(); });
pages[document.body.dataset.page]?.();
forms();
reveal();
const year = $("[data-year]");
if (year) year.textContent = new Date().getFullYear();
