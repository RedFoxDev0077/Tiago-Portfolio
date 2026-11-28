(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const catById = Object.fromEntries(CATEGORIES.map((c, i) => [c.id, { ...c, order: i }]));

  // Stable gradient per project for placeholders
  const GRADS = [
    ["#6366f1", "#06b6d4"], ["#f43f5e", "#f59e0b"], ["#10b981", "#3b82f6"],
    ["#8b5cf6", "#ec4899"], ["#0ea5e9", "#22c55e"], ["#f97316", "#ef4444"],
  ];
  const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const gradFor = (name) => {
    const [a, b] = GRADS[hash(name) % GRADS.length];
    return `linear-gradient(135deg, ${a}, ${b})`;
  };
  const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { q: "", cat: "all", type: "all", market: "all", sort: "category", view: "grid" };

  // ---------- URL state (shareable filtered links) ----------
  function readURL() {
    const p = new URLSearchParams(location.search);
    for (const k of Object.keys(state)) if (p.has(k)) state[k] = p.get(k);
    if (state.cat !== "all" && !catById[state.cat]) state.cat = "all";
    const saved = localStorage.getItem("view");
    if (!p.has("view") && saved) state.view = saved;
  }
  function writeURL() {
    const p = new URLSearchParams();
    const defaults = { q: "", cat: "all", type: "all", market: "all", sort: "category", view: "grid" };
    for (const k of Object.keys(state)) if (state[k] !== defaults[k] && k !== "view") p.set(k, state[k]);
    const qs = p.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }

  // ---------- Filtering ----------
  function matches(p, ignore) {
    if (ignore !== "cat" && state.cat !== "all" && p.category !== state.cat) return false;
    if (ignore !== "type" && state.type !== "all" && p.type !== state.type) return false;
    if (ignore !== "market" && state.market !== "all" && p.market !== state.market) return false;
    if (state.q) {
      const hay = `${p.name} ${hostOf(p.url || "")} ${p.desc} ${catById[p.category].label} ${p.market} ${p.type === "app" ? "mobile app android ios" : "web site saas"}`.toLowerCase();
      if (!state.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function sorted(list) {
    const byName = (a, b) => a.name.localeCompare(b.name);
    if (state.sort === "az") return list.sort(byName);
    if (state.sort === "za") return list.sort((a, b) => byName(b, a));
    return list.sort((a, b) => catById[a.category].order - catById[b.category].order || (a.type === b.type ? 0 : a.type === "web" ? -1 : 1) || byName(a, b));
  }

  // ---------- Rendering ----------
  function renderStats() {
    const web = PROJECTS.filter((p) => p.type === "web").length;
    const apps = PROJECTS.length - web;
    $("#stats").innerHTML = [
      [PROJECTS.length, "Projects"],
      [web, "Web platforms"],
      [apps, "Mobile apps"],
      [CATEGORIES.length, "Industries"],
    ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  }

  function renderChips() {
    const counts = {};
    let total = 0;
    PROJECTS.forEach((p) => { if (matches(p, "cat")) { counts[p.category] = (counts[p.category] || 0) + 1; total++; } });
    const chip = (id, label, icon, n) =>
      `<button class="chip" data-cat="${id}" aria-pressed="${state.cat === id}" ${n === 0 && state.cat !== id ? "disabled" : ""}>${icon ? `<span aria-hidden="true">${icon}</span>` : ""}${esc(label)}<span class="n">${n}</span></button>`;
    $("#chips").innerHTML = chip("all", "All industries", "", total) + CATEGORIES.map((c) => chip(c.id, c.label, c.icon, counts[c.id] || 0)).join("");
    const active = $("#chips .chip[aria-pressed='true']");
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function cardHTML(p, i) {
    const cat = catById[p.category];
    const isApp = p.type === "app";
    const host = isApp ? "" : hostOf(p.url);
    const initials = p.name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    const primary = isApp ? (p.ios || p.android) : p.url;
    const shot = isApp ? "" : `https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=800&h=500`;

    const thumb = `
      <a class="thumb" href="${esc(primary)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        <span class="type">${isApp ? "📱 Mobile app" : "🌐 Web"}</span>
        <div class="ph" style="background:${gradFor(p.name)}">${isApp ? `<span>${esc(initials)}</span>` : esc(initials)}</div>
        ${shot ? `<img src="${shot}" alt="" loading="lazy" decoding="async" onload="this.naturalWidth>40&&this.classList.add('loaded')" onerror="this.remove()">` : ""}
      </a>`;

    const icon = isApp
      ? `<span class="fav" style="background:${gradFor(p.name)}">${esc(initials)}</span>`
      : `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64" alt="" loading="lazy" width="28" height="28" onerror="this.style.visibility='hidden'">`;

    const actions = isApp
      ? `${p.ios ? `<a class="btn" href="${esc(p.ios)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on the App Store">App Store</a>` : ""}
         ${p.android ? `<a class="btn ghost" href="${esc(p.android)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on Google Play">▶ Google Play</a>` : ""}`
      : `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(p.name)} (opens in new tab)">Visit site ↗</a>`;

    return `
      <article class="card" style="animation-delay:${Math.min(i, 12) * 25}ms">
        ${thumb}
        <div class="body">
          <div class="title">
            ${icon}
            <div>
              <h3>${esc(p.name)}</h3>
              <span class="domain">${isApp ? "iOS · Android" : esc(host)}</span>
            </div>
          </div>
          <p class="desc">${esc(p.desc)}</p>
          <div class="tags">
            <button class="tag" data-cat="${cat.id}" title="Filter by ${esc(cat.label)}">${cat.icon} ${esc(cat.label)}</button>
            <button class="tag" data-market="${esc(p.market)}" title="Filter by ${esc(p.market)}">${esc(p.market)}</button>
          </div>
          <div class="actions">${actions}</div>
        </div>
      </article>`;
  }

  function render() {
    const list = sorted(PROJECTS.filter((p) => matches(p)));
    const grid = $("#grid");
    grid.classList.toggle("list", state.view === "list");

    let html = "";
    if (state.sort === "category" && state.cat === "all") {
      let last = null, i = 0;
      for (const p of list) {
        if (p.category !== last) {
          last = p.category;
          const c = catById[last];
          const n = list.filter((x) => x.category === last).length;
          html += `<h2 class="section-title"><span aria-hidden="true">${c.icon}</span>${esc(c.label)} <small>${n}</small></h2>`;
        }
        html += cardHTML(p, i++);
      }
    } else {
      html = list.map(cardHTML).join("");
    }
    grid.innerHTML = html;

    $("#empty").hidden = list.length > 0;
    $("#count").textContent = `Showing ${list.length} of ${PROJECTS.length} projects`;
    const filtered = state.q || state.cat !== "all" || state.type !== "all" || state.market !== "all";
    $("#reset").hidden = !filtered;

    // sync controls
    document.querySelectorAll("#typeSeg button").forEach((b) => b.setAttribute("aria-checked", b.dataset.type === state.type));
    document.querySelectorAll("#viewSeg button").forEach((b) => b.setAttribute("aria-checked", b.dataset.view === state.view));
    $("#market").value = state.market;
    $("#sort").value = state.sort;
    if ($("#search").value !== state.q) $("#search").value = state.q;

    renderChips();
    writeURL();
  }

  function set(patch, scroll) {
    Object.assign(state, patch);
    render();
    if (scroll) {
      const top = $("#toolbar").offsetTop;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }

  function resetAll() { set({ q: "", cat: "all", type: "all", market: "all" }, true); }

  // ---------- Events ----------
  let t;
  $("#search").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => set({ q: e.target.value.trim() }), 120); });
  $("#search").addEventListener("keydown", (e) => { if (e.key === "Escape") { e.target.value = ""; set({ q: "" }); e.target.blur(); } });
  $("#typeSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ type: b.dataset.type }, true); });
  $("#viewSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { localStorage.setItem("view", b.dataset.view); set({ view: b.dataset.view }); } });
  $("#market").addEventListener("change", (e) => set({ market: e.target.value }, true));
  $("#sort").addEventListener("change", (e) => set({ sort: e.target.value }));
  $("#chips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) set({ cat: b.dataset.cat === state.cat && b.dataset.cat !== "all" ? "all" : b.dataset.cat }, true); });
  $("#grid").addEventListener("click", (e) => {
    const tag = e.target.closest(".tag");
    if (!tag) return;
    if (tag.dataset.cat) set({ cat: tag.dataset.cat }, true);
    if (tag.dataset.market) set({ market: tag.dataset.market }, true);
  });
  $("#reset").addEventListener("click", resetAll);
  $("#emptyReset").addEventListener("click", resetAll);

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|select|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); $("#search").focus(); }
  });

  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  const toolbar = $("#toolbar"), toTop = $("#toTop");
  window.addEventListener("scroll", () => {
    toolbar.classList.toggle("stuck", toolbar.getBoundingClientRect().top <= 0 && window.scrollY > 0);
    toTop.hidden = window.scrollY < 600;
  }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ---------- Init ----------
  readURL();
  renderStats();
  render();
})();
