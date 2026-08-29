/* ============================================================
   HOUSE OF TENDULKAR'S — main controller
   Navbar · mobile menu · reveals · active links · reservation
   form · phone/directions wiring · central image binding
   ============================================================ */

import { initMenu } from "./menu.js";
import { initGallery } from "./gallery.js";
import { initReviews } from "./reviews.js";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ------------------------------------------------------------
   1. Bind image paths from the central config to [data-img]
   (paths themselves live in js/data.js → HOT.images)
------------------------------------------------------------ */
function bindImages() {
  if (typeof HOT === "undefined") return;
  $$("[data-img]").forEach((el) => {
    const key = el.dataset.img;
    if (HOT.images[key]) el.src = HOT.images[key];
  });
}

/* ------------------------------------------------------------
   2. Navbar: solid on scroll
------------------------------------------------------------ */
function initNavbar() {
  const navbar = $("#navbar");
  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ------------------------------------------------------------
   3. Mobile menu
------------------------------------------------------------ */
function initMobileMenu() {
  const toggle = $("#navToggle");
  const menu = $("#mobileMenu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest(".mobile-link")) setOpen(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ------------------------------------------------------------
   4. Scroll reveals
------------------------------------------------------------ */
function initReveals() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   5. Active nav link highlighting
------------------------------------------------------------ */
function initActiveLinks() {
  const links = $$(".nav-link");
  const byId = new Map(
    links.map((l) => [l.getAttribute("href").slice(1), l])
  );
  if (!("IntersectionObserver" in window) || !byId.size) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.remove("is-active"));
        byId.get(entry.target.id)?.classList.add("is-active");
      });
    },
    { rootMargin: "-42% 0px -52% 0px" }
  );
  byId.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) io.observe(sec);
  });
}

/* ------------------------------------------------------------
   6. Phone + directions wiring (single source: js/data.js)
------------------------------------------------------------ */
function initActions() {
  if (typeof HOT === "undefined") return;
  const { phoneTel, directionsUrl } = HOT.contact;

  $$(".js-phone").forEach((a) => (a.href = phoneTel));
  $$(".js-directions").forEach((a) => {
    a.href = directionsUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

/* ------------------------------------------------------------
   7. Reservation form — frontend request only.
      No backend is connected: the form NEVER claims instant
      confirmation, only that the request was received.
------------------------------------------------------------ */
function initReservationForm() {
  const form = $("#reserveForm");
  if (!form) return;

  const dateInput = $("#rDate");
  const phoneInput = $("#rPhone");

  /* Restrict date picker to today onwards */
  const today = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  dateInput.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  const setError = (input, msg) => {
    const err = document.getElementById(`${input.id}Error`);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg;
    return !msg;
  };

  const validators = {
    rName: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    rPhone: (v) =>
      /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""))
        ? ""
        : "Please enter a valid 10-digit Indian mobile number.",
    rDate: (v) => {
      if (!v) return "Please choose a date.";
      return v >= dateInput.min ? "" : "Please choose today or a future date.";
    },
    rTime: (v) => (v ? "" : "Please choose a time."),
    rGuests: (v) => (v ? "" : "Please select the number of guests."),
  };

  /* Live formatting hint for phone */
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^\d\s-]/g, "").slice(0, 12);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let ok = true;
    let firstInvalid = null;
    for (const [id, validate] of Object.entries(validators)) {
      const input = document.getElementById(id);
      const valid = setError(input, validate(input.value));
      if (!valid) {
        ok = false;
        firstInvalid ??= input;
      }
    }
    if (!ok) {
      firstInvalid?.focus();
      return;
    }

    /* No reservation backend is connected. Show the honest
       "request received" state — no instant confirmation is claimed. */
    form.reset();
    const success = $("#reserveSuccess");
    success.hidden = false;
    success.focus();
    success.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
  });

  /* Clear errors while typing */
  Object.keys(validators).forEach((id) => {
    const input = document.getElementById(id);
    input?.addEventListener("input", () => setError(input, ""));
  });
}

/* ------------------------------------------------------------
   Boot
------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  bindImages();
  initNavbar();
  initMobileMenu();
  initReveals();
  initActiveLinks();
  initActions();
  initReservationForm();
  initMenu();
  initGallery();
  initReviews();
});
