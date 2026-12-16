(() => {
  "use strict";

  const u = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

  const PHOTOS = [
    { id: "1506744038136-46273834b3fb", title: "Valley at sunrise",   category: "nature" },
    { id: "1441974231531-c6227db76b6e", title: "Sunlit forest",       category: "nature" },
    { id: "1470071459604-3b5ec3a7fe05", title: "Misty woodland",      category: "nature" },
    { id: "1507525428034-b723cf961d3e", title: "Quiet beach",         category: "nature" },
    { id: "1477959858617-67f85cf4f1df", title: "Downtown aerial",     category: "city" },
    { id: "1449824913935-59a10b8d2000", title: "Street at dusk",      category: "city" },
    { id: "1480714378408-67cf0d13bc1b", title: "City lights",         category: "city" },
    { id: "1514565131-fce0801e5785",    title: "Skyline",             category: "city" },
    { id: "1504674900247-0877df9cc836", title: "Plated dinner",       category: "food" },
    { id: "1493770348161-369560ae357d", title: "Breakfast spread",    category: "food" },
    { id: "1546069901-ba9599a7e63c",    title: "Fresh salad",         category: "food" },
    { id: "1517248135467-4c7edcad34c4", title: "Restaurant interior", category: "food" },
    { id: "1518770660439-4636190af475", title: "Circuit board",       category: "tech" },
    { id: "1485827404703-89b55fcc595e", title: "Robotics",            category: "tech" },
    { id: "1550751827-4bd374c3f58b",    title: "Cyber glow",          category: "tech" },
    { id: "1518837695005-2083093ee35b", title: "Ocean wave",          category: "nature" }
  ];

  const LABELS = { nature: "Nature", city: "City", food: "Food", tech: "Technology" };

  const gallery  = document.getElementById("gallery");
  const filters  = document.getElementById("filters");
  const countEl  = document.getElementById("count");
  const lightbox = document.getElementById("lightbox");
  const lbImg    = document.getElementById("lbImg");
  const lbCap    = document.getElementById("lbCaption");
  const lbIndex  = document.getElementById("lbIndex");

  let visible = [];     // photos in the current filter
  let current = 0;      // index inside `visible`
  let lastFocus = null; // element to return focus to

  const fallback = (label) =>
    "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#1b212b"/><text x="50%" y="50%" fill="#98a2b3" font-family="sans-serif" font-size="28" text-anchor="middle">${label}</text></svg>`
    );

  /* ---------- Render ---------- */
  function render(filter = "all") {
    visible = PHOTOS.filter(p => filter === "all" || p.category === filter);
    gallery.innerHTML = "";

    visible.forEach((p, i) => {
      const card = document.createElement("button");
      card.className = "card";
      card.type = "button";
      card.dataset.title = p.title;
      card.style.animationDelay = `${Math.min(i * 40, 400)}ms`;
      card.setAttribute("aria-label", `Open photo: ${p.title}`);

      const img = document.createElement("img");
      img.src = u(p.id, 700);
      img.alt = p.title;
      img.loading = "lazy";
      img.onerror = () => { img.onerror = null; img.src = fallback(p.title); };

      card.appendChild(img);
      card.addEventListener("click", () => openLightbox(i));
      gallery.appendChild(card);
    });

    countEl.textContent = `Showing ${visible.length} ${visible.length === 1 ? "photo" : "photos"}` +
      (filter === "all" ? "" : ` in ${LABELS[filter]}`);
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filters.querySelectorAll(".filter").forEach(b => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    render(btn.dataset.filter);
  });

  /* ---------- Lightbox ---------- */
  function show(index) {
    current = (index + visible.length) % visible.length;
    const p = visible[current];
    lbImg.classList.add("is-loading");
    lbImg.onload = () => lbImg.classList.remove("is-loading");
    lbImg.onerror = () => { lbImg.src = fallback(p.title); lbImg.classList.remove("is-loading"); };
    lbImg.src = u(p.id, 1600);
    lbImg.alt = p.title;
    lbCap.textContent = `${p.title} (${LABELS[p.category]})`;
    lbIndex.textContent = `${current + 1} / ${visible.length}`;
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    show(index);
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  const next = () => show(current + 1);
  const prev = () => show(current - 1);

  document.getElementById("lbNext").addEventListener("click", next);
  document.getElementById("lbPrev").addEventListener("click", prev);
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
    if (e.key === "Tab") { // keep focus inside the dialog
      const f = lightbox.querySelectorAll("button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe support on touch screens
  let startX = 0;
  lightbox.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  });

  render();
})();
