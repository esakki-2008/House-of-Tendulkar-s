/* ============================================================
   GALLERY + LIGHTBOX
   - Editorial masonry grid rendered from central data
   - Filters: All / Food / Interior / Exterior / Branding
   - Lightbox: prev/next, keyboard, swipe, counter, caption
   ============================================================ */

export function initGallery() {
  const grid = document.getElementById("galleryGrid");
  const filters = document.getElementById("galleryFilters");
  if (!grid || typeof HOT === "undefined") return;

  /* ---------- grid (editorial mosaic) ---------- */
  grid.innerHTML = HOT.gallery
    .map(
      (item, i) => `
      <button class="gallery__item gallery__item--${item.key}" data-cat="${item.cat}" data-index="${i}"
        aria-label="Open image: ${item.caption}">
        <img src="${HOT.images[item.key]}" alt="${item.alt}" loading="lazy" />
        <span class="gallery__cap">${item.caption}</span>
      </button>`
    )
    .join("") +
    `<a href="#reserve" class="gallery__book" aria-label="Book a table at House of Tendulkar's">
      <span class="gallery__book-label">Your table awaits</span>
      <span class="gallery__book-cta">Book a Table →</span>
    </a>`;

  /* ---------- filters ---------- */
  filters?.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    filters.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-pressed", String(c === chip));
    });
    const f = chip.dataset.filter;
    grid.classList.toggle("is-filtered", f !== "all");
    grid.querySelectorAll(".gallery__item").forEach((item) => {
      item.style.display = f === "all" || item.dataset.cat === f ? "" : "none";
    });
  });

  /* ---------- lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImage");
  const lbCounter = document.getElementById("lbCounter");
  const lbCaption = document.getElementById("lbCaption");
  const btnClose = document.getElementById("lbClose");
  const btnPrev = document.getElementById("lbPrev");
  const btnNext = document.getElementById("lbNext");

  let current = 0;
  let lastFocus = null;

  function visibleItems() {
    return HOT.gallery.filter((_, i) => {
      const el = grid.querySelector(`[data-index="${i}"]`);
      return el && el.style.display !== "none";
    });
  }

  function show(index, dir = 0) {
    const items = visibleItems();
    if (!items.length) return;
    current = (index + items.length) % items.length;
    const item = items[current];

    lbImg.classList.remove("is-swapping");
    void lbImg.offsetWidth; /* restart transition */
    lbImg.src = HOT.images[item.key];
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lbCounter.textContent = `${current + 1} / ${items.length}`;
    if (dir !== 0) lbImg.classList.add("is-swapping");
  }

  function open(index) {
    lastFocus = document.activeElement;
    show(index);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
    lastFocus?.focus();
  }

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery__item");
    if (!item || item.style.display === "none") return;
    const idx = visibleItems().findIndex((it) =>
      HOT.gallery.indexOf(it) === Number(item.dataset.index)
    );
    open(idx === -1 ? Number(item.dataset.index) : idx);
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", () => show(current - 1, -1));
  btnNext.addEventListener("click", () => show(current + 1, 1));

  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1, -1);
    if (e.key === "ArrowRight") show(current + 1, 1);
  });

  /* Touch swipe */
  let touchX = 0;
  lb.addEventListener(
    "touchstart",
    (e) => { touchX = e.changedTouches[0].clientX; },
    { passive: true }
  );
  lb.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    },
    { passive: true }
  );
}
