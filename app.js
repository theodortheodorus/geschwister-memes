// ============================================================
// Geschwisterarchiv - Anwendungslogik
// Filter, Raster, Lupa (Lightbox), Zufall, Farbschema
// ============================================================

(function () {
  "use strict";

  const state = {
    filter: "alle",
    index: 0,
    visible: [],
  };

  const $ = (sel) => document.querySelector(sel);
  const els = {
    grid: $("#grid"),
    filters: $("#filters"),
    empty: $("#empty-state"),
    count: $("#entry-count"),
    randomBtn: $("#random-btn"),
    themeToggle: $("#theme-toggle"),
    themeLabel: $(".theme-label"),
    lightbox: $("#lightbox"),
    lbIndex: $("#lightbox-index"),
    lbImg: $("#lightbox-img"),
    lbTitle: $("#lightbox-title"),
    lbCaption: $("#lightbox-caption"),
    lbCategory: $("#lightbox-category"),
    lbDate: $("#lightbox-date"),
    lbClose: $("#lightbox-close"),
    lbPrev: $("#lightbox-prev"),
    lbNext: $("#lightbox-next"),
  };

  // ---------- Farbschema ----------
  function initTheme() {
    const stored = localStorage.getItem("ga-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(stored || (prefersDark ? "dark" : "light"));

    els.themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("ga-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (els.themeLabel) {
      els.themeLabel.textContent = theme === "dark" ? "Hell" : "Dunkel";
    }
  }

  // ---------- Helfer ----------
  function categoryLabel(id) {
    const c = CATEGORIES.find((x) => x.id === id);
    return c ? c.label : id;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[ch]);
  }

  function entryNumber(index) {
    return String(index + 1).padStart(3, "0");
  }

  // ---------- Filter ----------
  function renderFilters() {
    els.filters.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const count = cat.id === "alle"
        ? MEMES.length
        : MEMES.filter((m) => m.category === cat.id).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.category = cat.id;
      btn.setAttribute("aria-pressed", String(cat.id === state.filter));
      btn.innerHTML = `${escapeHtml(cat.label)}<span class="count">${count}</span>`;
      btn.addEventListener("click", () => {
        state.filter = cat.id;
        renderFilters();
        renderGrid();
      });
      els.filters.appendChild(btn);
    });
  }

  // ---------- Raster ----------
  function renderGrid() {
    state.visible = state.filter === "alle"
      ? MEMES.slice()
      : MEMES.filter((m) => m.category === state.filter);

    els.count.textContent = String(MEMES.length);
    els.grid.innerHTML = "";

    if (state.visible.length === 0) {
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    state.visible.forEach((meme, i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${meme.title} öffnen`);

      const media = document.createElement("div");
      media.className = "card-media";

      const img = document.createElement("img");
      img.src = meme.image || "";
      img.alt = meme.title || "Abbildung";
      img.loading = i < 6 ? "eager" : "lazy";
      img.addEventListener("error", () => {
        media.innerHTML = "";
        media.appendChild(buildFallback(meme));
      });
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "card-body";

      const kicker = document.createElement("p");
      kicker.className = "kicker";
      kicker.textContent = categoryLabel(meme.category);

      const title = document.createElement("h2");
      title.className = "card-title";
      title.textContent = meme.title || "(ohne Titel)";

      const caption = document.createElement("p");
      caption.className = "card-caption";
      caption.textContent = meme.caption || "";

      const meta = document.createElement("div");
      meta.className = "card-meta";
      const num = document.createElement("span");
      num.className = "num";
      num.textContent = `Nr. ${entryNumber(i)}`;
      const date = document.createElement("span");
      date.className = "num";
      date.textContent = formatDate(meme.date);
      meta.append(num, date);

      body.append(kicker, title, caption, meta);
      card.append(media, body);

      card.addEventListener("click", () => openLightbox(i));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(i);
        }
      });

      els.grid.appendChild(card);
    });
  }

  function buildFallback(meme) {
    const wrap = document.createElement("div");
    wrap.className = "card-fallback";
    const mark = document.createElement("div");
    mark.className = "card-fallback-mark";
    mark.textContent = "§";
    const text = document.createElement("div");
    text.className = "card-fallback-text";
    text.textContent = meme.title || "Abbildung nicht hinterlegt";
    wrap.append(mark, text);
    return wrap;
  }

  // ---------- Lightbox ----------
  function openLightbox(index) {
    state.index = index;
    updateLightbox();
    els.lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    els.lbClose.focus();
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  function updateLightbox() {
    const meme = state.visible[state.index];
    if (!meme) return;
    els.lbIndex.textContent = `Eintrag Nr. ${entryNumber(state.index)} von ${state.visible.length}`;
    els.lbImg.src = meme.image || "";
    els.lbImg.alt = meme.title || "Abbildung";
    els.lbTitle.textContent = meme.title || "";
    els.lbCaption.textContent = meme.caption || "";
    els.lbCategory.textContent = categoryLabel(meme.category);
    els.lbDate.textContent = formatDate(meme.date);
  }

  function stepLightbox(delta) {
    const n = state.visible.length;
    if (n === 0) return;
    state.index = (state.index + delta + n) % n;
    updateLightbox();
  }

  // ---------- Zufall ----------
  function openRandom() {
    if (state.visible.length === 0) return;
    const idx = Math.floor(Math.random() * state.visible.length);
    openLightbox(idx);
  }

  // ---------- Ereignisse ----------
  function bindEvents() {
    els.randomBtn.addEventListener("click", openRandom);
    els.lbClose.addEventListener("click", closeLightbox);
    els.lbPrev.addEventListener("click", () => stepLightbox(-1));
    els.lbNext.addEventListener("click", () => stepLightbox(1));

    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (els.lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  // ---------- Seitentexte ----------
  function applySiteConfig() {
    if (typeof SITE === "undefined") return;
    if (SITE.title) {
      document.title = SITE.title;
      const t = $("#site-title");
      if (t) t.textContent = SITE.title;
    }
    if (SITE.tagline) {
      const tl = $("#site-tagline");
      if (tl) tl.textContent = SITE.tagline;
    }
    if (SITE.author) {
      const fa = $("#footer-author");
      if (fa) fa.textContent = SITE.author;
    }
  }

  // ---------- Start ----------
  function init() {
    if (typeof MEMES === "undefined" || !Array.isArray(MEMES)) {
      console.error("memes.js fehlt oder MEMES ist kein Array.");
      return;
    }
    applySiteConfig();
    initTheme();
    renderFilters();
    renderGrid();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
