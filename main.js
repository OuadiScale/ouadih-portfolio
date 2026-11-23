(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Nav: cristal al hacer scroll + menú móvil */
  const nav = $("#nav");
  const toggle = $(".nav-toggle");
  const menu = $("#mobile-menu");
  const onScrollNav = () => nav.classList.toggle("scrolled", window.scrollY > 12);
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
    if (open) nav.classList.add("scrolled"); else onScrollNav();
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* Entradas: difuminado → nítido */
  const reveals = $$(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }

  /* Manifiesto: las palabras se iluminan con el scroll */
  const manifesto = $("[data-words]");
  let words = [];
  if (manifesto) {
    const text = manifesto.textContent.trim().replace(/\s+/g, " ");
    manifesto.innerHTML = text.split(" ").map((w) => `<span class="word">${w}</span>`).join(" ");
    words = $$(".word", manifesto);
  }

  /* Hero: parallax suave de la foto */
  const heroPhoto = $(".hero-photo");
  const heroCopy = $(".hero-copy");

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      if (words.length) {
        const r = manifesto.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("lit", i < lit));
      }
      if (!reduce && heroPhoto) {
        const y = Math.min(window.scrollY, vh);
        heroPhoto.style.transform = `translate3d(0, ${y * 0.12}px, 0) scale(${1 + y * 0.00012})`;
        heroCopy.style.transform = `translate3d(0, ${y * -0.05}px, 0)`;
        heroCopy.style.opacity = String(Math.max(0, 1 - y / (vh * 0.9)));
      }
      ticking = false;
    });
  };
  if (reduce) words.forEach((w) => w.classList.add("lit"));
  else { onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); }

  /* Luz que sigue al cursor en tarjetas */
  $$("[data-spot]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* Contadores */
  const counters = $$("[data-count]");
  const runCount = (el) => {
    const target = Number(el.dataset.count);
    const from = el.hasAttribute("data-plain") ? target - 10 : 0;
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = String(Math.round(from + (target - from) * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!reduce && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* Filtro de trabajos */
  const chips = $$(".chip[data-filter]");
  const works = $$(".work");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => { const on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-selected", String(on)); });
    works.forEach((w) => {
      const show = f === "all" || w.dataset.type.split(" ").includes(f);
      w.classList.toggle("is-hidden", !show);
      if (show) w.classList.add("in");
    });
  }));
})();
