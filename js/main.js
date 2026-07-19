/* PINKY · Shared behaviour */

(function () {
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const money = (n) => "$" + n.toLocaleString("en-US");

  /* ---------- Photography layer ----------
     Curated placeholder photos (in /img), themed by category, sit over the
     woven silk art. If a photo fails to load it removes itself and the woven
     art shows through, so a visual is guaranteed everywhere. Swap these for
     real product photography later by giving a product an `image` field
     (a path or URL, used as-is) — see README. */
  const PHOTO_BY_CATEGORY = {
    "Punjabi Suits": "suits",
    "Party Wear": "partywear",
    "Bridal": "bridal",
    "Jewellery": "jewellery",
    "Bangles": "bangles",
    "Dupattas & Shawls": "dupatta",
    "Accessories": "accessories",
    "Gifts": "gifts",
    "Seasonal": "seasonal"
  };
  const photoFile = (name) => `img/${name}.jpg`;
  const photoLayer = (src, alt) =>
    `<img class="photo-layer" src="${src}" alt="${alt || ""}" loading="lazy" onerror="this.remove()">`;
  // Photo for a catalogue product: explicit image field wins, else themed by category.
  const productPhoto = (p) =>
    photoLayer(p.image || photoFile(PHOTO_BY_CATEGORY[p.category] || "suits"), p.name);

  /* ---------- Header: scrolled state + hide on scroll down ---------- */
  const header = $(".site-header");
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    if (y > 420 && y > lastY + 6 && !document.body.classList.contains("nav-open")) {
      header.classList.add("is-hidden");
    } else if (y < lastY - 6 || y < 120) {
      header.classList.remove("is-hidden");
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const toggle = $(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
    $$(".nav a").forEach((a) =>
      a.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Scroll reveals ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));
  if (prefersReduced) $$(".reveal").forEach((el) => el.classList.add("is-in"));

  /* ---------- Golden thread (homepage signature) ---------- */
  const thread = $(".thread-path");
  if (thread) {
    const len = thread.getTotalLength();
    thread.style.setProperty("--len", len);
    const phools = $$(".phool");
    function drawThread() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (max * 0.92)));
      thread.style.strokeDashoffset = prefersReduced ? 0 : len * (1 - p);
      phools.forEach((ph) => {
        const at = parseFloat(ph.dataset.at || "0");
        ph.classList.toggle("is-lit", p >= at);
      });
    }
    window.addEventListener("scroll", drawThread, { passive: true });
    window.addEventListener("resize", drawThread);
    drawThread();
  }

  /* ---------- Woven art: fill any [data-weave] node ---------- */
  $$("[data-weave]").forEach((el, i) => {
    const silk = (el.dataset.silk || "#33101E,#7A2E44").split(",");
    el.innerHTML = PinkyArt.weave({
      silk,
      motif: el.dataset.motif || "phool",
      seed: i + 1,
      label: el.dataset.label || ""
    });
    // Overlay a themed photo when the panel names one (data-img="suits" etc → img/suits.jpg).
    if (el.dataset.img) {
      el.insertAdjacentHTML("beforeend", photoLayer(photoFile(el.dataset.img), el.dataset.label || ""));
    }
  });
  const mandalaHost = $("[data-mandala]");
  if (mandalaHost) mandalaHost.innerHTML = PinkyArt.mandala();

  /* ---------- Wishlist ---------- */
  const WISH_KEY = "pinky-wishlist";
  const readWish = () => {
    try { return JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
    catch { return []; }
  };
  const writeWish = (ids) => {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(ids)); } catch {}
  };

  function updateWishUI() {
    const ids = readWish();
    const count = $(".wishlist-count");
    if (count) {
      count.textContent = ids.length;
      count.classList.add("bump");
      setTimeout(() => count.classList.remove("bump"), 320);
    }
    $$("[data-wish]").forEach((btn) => {
      const active = ids.includes(btn.dataset.wish);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active);
      const name = btn.dataset.wishName || "this piece";
      btn.setAttribute("aria-label", (active ? "Remove " : "Save ") + name + (active ? " from wishlist" : " to wishlist"));
    });
    renderDrawer();
  }

  function toggleWish(id, name) {
    let ids = readWish();
    const had = ids.includes(id);
    ids = had ? ids.filter((x) => x !== id) : ids.concat(id);
    writeWish(ids);
    updateWishUI();
    toast(had ? name + " removed from your wishlist" : name + " saved to your wishlist");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wish]");
    if (btn) {
      e.preventDefault();
      toggleWish(btn.dataset.wish, btn.dataset.wishName || "Piece");
    }
  });

  /* ---------- Wishlist drawer ---------- */
  const drawer = $(".drawer");
  const scrim = $(".scrim");
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    scrim.classList.toggle("is-visible", open);
    drawer.setAttribute("aria-hidden", !open);
    if (open) $(".drawer-close").focus();
  }
  const wishOpen = $(".wishlist-btn");
  if (wishOpen) wishOpen.addEventListener("click", () => setDrawer(true));
  if (drawer) {
    $(".drawer-close").addEventListener("click", () => setDrawer(false));
    scrim.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });
  }

  function renderDrawer() {
    const body = $(".drawer-body");
    if (!body || typeof PINKY_PRODUCTS === "undefined") return;
    const ids = readWish();
    if (!ids.length) {
      body.innerHTML = '<p class="drawer-empty">Nothing saved yet. When a piece speaks to you, press the heart and it will wait for you here.</p>';
      return;
    }
    body.innerHTML = ids
      .map((id) => {
        const p = PINKY_PRODUCTS.find((x) => x.id === id);
        if (!p) return "";
        return `
        <div class="drawer-item">
          <a class="thumb" href="product.html?piece=${p.id}" aria-label="${p.name}">
            ${PinkyArt.weave({ silk: p.silk, motif: p.motif, seed: id.length })}${productPhoto(p)}
          </a>
          <div class="meta">
            <div class="name"><a href="product.html?piece=${p.id}">${p.name}</a></div>
            <div class="price">${money(p.price)}</div>
          </div>
          <button class="remove" data-wish="${p.id}" data-wish-name="${p.name}">Remove</button>
        </div>`;
      })
      .join("");
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }
  window.pinkyToast = toast;

  /* ---------- Product card renderer (shared) ---------- */
  window.renderCards = function (host, items) {
    host.innerHTML = items
      .map(
        (p, i) => `
      <article class="card reveal${i % 4 ? " reveal-d" + (i % 4) : ""}">
        <div class="card-media">
          <div class="card-art">${PinkyArt.weave({ silk: p.silk, motif: p.motif, seed: i + 3, label: p.name + " — woven silk study" })}${productPhoto(p)}</div>
          ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
          <button class="card-wish" data-wish="${p.id}" data-wish-name="${p.name}" aria-pressed="false" aria-label="Save ${p.name} to wishlist">
            <svg width="15" height="14" viewBox="0 0 15 14" fill="currentColor" aria-hidden="true"><path d="M7.5 13S1 9 1 4.6C1 2.4 2.7 1 4.5 1 5.8 1 7 1.8 7.5 2.9 8 1.8 9.2 1 10.5 1 12.3 1 14 2.4 14 4.6 14 9 7.5 13 7.5 13Z"/></svg>
          </button>
        </div>
        <div class="card-body">
          <span class="card-cat">${p.category}</span>
          <h3 class="card-name" style="position:relative"><a href="product.html?piece=${p.id}">${p.name}</a></h3>
          <span class="card-price">${money(p.price)}</span>
        </div>
      </article>`
      )
      .join("");
    $$(".reveal", host).forEach((el) => io.observe(el));
    updateWishUI();
  };

  window.pinkyMoney = money;
  // Exposed so the product page (its own inline script) can reuse the photo layer.
  window.PinkyPhoto = { forProduct: productPhoto, file: photoFile, layer: photoLayer };
  updateWishUI();

  /* ---------- Footer year ---------- */
  const yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
