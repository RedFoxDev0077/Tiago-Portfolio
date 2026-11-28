(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const catById = Object.fromEntries(CATEGORIES.map((c, i) => [c.id, { ...c, order: i }]));
  const LANGS = Object.keys(I18N);
  const DEFAULTS = { q: "", tech: "all", cat: "all", type: "all", market: "all", sort: "category", lang: "pt" };
  const techById = Object.fromEntries(TECHS.map((t) => [t.id, t]));

  const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  PROJECTS.forEach((p) => {
    p.tech = p.tech || "custom";
    p.slug = slugOf(p.name);
    p.host = p.url ? hostOf(p.url) : "";
    p.icon = p.type === "app" ? `images/${p.slug}-icon.webp` : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(p.host)}&sz=64`;
    // search text covers every language so any keyword works whatever the UI language
    p.hay = fold([p.name, p.host, ...Object.values(p.desc), ...Object.values(catById[p.category].label),
      ...Object.values(MARKETS[p.market].label), ...Object.values(techById[p.tech].label), ...LANGS.map((l) => I18N[l].keywords[p.type])].join(" "));
  });

  const state = { ...DEFAULTS, view: "grid" };
  const t = (k) => I18N[state.lang][k];
  const L = (obj) => obj[state.lang] || obj.en;
  let current = [];

  // ---------- URL / storage ----------
  function readState() {
    const p = new URLSearchParams(location.search);
    state.lang = localStorage.getItem("lang") || DEFAULTS.lang;
    state.view = localStorage.getItem("view") || "grid";
    for (const k of Object.keys(DEFAULTS)) if (p.has(k)) state[k] = p.get(k);
    if (!LANGS.includes(state.lang)) state.lang = DEFAULTS.lang;
    if (state.cat !== "all" && !catById[state.cat]) state.cat = "all";
    if (state.market !== "all" && !MARKETS[state.market]) state.market = "all";
    if (!["all", "web", "app"].includes(state.type)) state.type = "all";
    if (state.tech !== "all" && !techById[state.tech]) state.tech = "all";
  }
  function writeURL() {
    const p = new URLSearchParams();
    for (const k of Object.keys(DEFAULTS)) if (state[k] !== DEFAULTS[k]) p.set(k, state[k]);
    const qs = p.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }

  // ---------- Static text ----------
  function animateCount(el, to) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = to; return; }
    const start = performance.now(), dur = 900;
    const step = (now) => {
      const k = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  let statsAnimated = false;
  function renderStats() {
    const web = PROJECTS.filter((p) => p.type === "web").length;
    const items = [
      { n: PROJECTS.length,       label: t("statProjects"), sub: t("statProjectsSub"), icon: "briefcase", tone: "indigo" },
      { n: web,                   label: t("statWeb"),      sub: t("statWebSub"),      icon: "monitor",   tone: "cyan" },
      { n: PROJECTS.length - web, label: t("statApps"),     sub: t("statAppsSub"),     icon: "phone",     tone: "pink" },
      { n: CATEGORIES.length,     label: t("statInd"),      sub: t("statIndSub")(Object.keys(MARKETS).length),      icon: "shapes",    tone: "amber" },
    ];
    $("#stats").innerHTML = items.map((s) => `
      <div class="stat tone-${s.tone}">
        <div class="stat-icon">${ic(s.icon)}</div>
        <div class="stat-text">
          <b data-n="${s.n}">${statsAnimated ? s.n : 0}</b>
          <span class="stat-label">${esc(s.label)}</span>
          <span class="stat-sub">${esc(s.sub)}</span>
        </div>
      </div>`).join("");
    if (!statsAnimated) { $$("#stats b").forEach((b) => animateCount(b, +b.dataset.n)); statsAnimated = true; }
  }

  function applyLang() {
    const d = I18N[state.lang];
    document.documentElement.lang = d.htmlLang;
    document.title = d.title;
    $$("[data-i18n]").forEach((el) => { el.textContent = d[el.dataset.i18n]; });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = d[el.dataset.i18nPh]; });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", d[el.dataset.i18nAria]); });
    $$("[data-i18n-title]").forEach((el) => { el.title = d[el.dataset.i18nTitle]; });
    $("#chips").setAttribute("aria-label", d.industry);
    $$("#langSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === state.lang));
    $("#sort").innerHTML = [["category", d.sortCat], ["az", d.sortAz], ["za", d.sortZa]]
      .map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("");
    renderStats();
  }

  // ---------- Filtering ----------
  function matches(p, ignore) {
    if (ignore !== "cat" && state.cat !== "all" && p.category !== state.cat) return false;
    if (ignore !== "type" && state.type !== "all" && p.type !== state.type) return false;
    if (ignore !== "market" && state.market !== "all" && p.market !== state.market) return false;
    if (ignore !== "tech" && state.tech !== "all" && p.tech !== state.tech) return false;
    if (state.q && !fold(state.q).split(/\s+/).every((w) => p.hay.includes(w))) return false;
    return true;
  }
  function countBy(ignore, key) {
    const out = { all: 0 };
    PROJECTS.forEach((p) => { if (matches(p, ignore)) { out.all++; out[p[key]] = (out[p[key]] || 0) + 1; } });
    return out;
  }
  function sortList(list) {
    const byName = (a, b) => a.name.localeCompare(b.name);
    if (state.sort === "az") return list.sort(byName);
    if (state.sort === "za") return list.sort((a, b) => byName(b, a));
    return list.sort((a, b) => catById[a.category].order - catById[b.category].order || (a.type === b.type ? 0 : a.type === "web" ? -1 : 1) || byName(a, b));
  }

  // ---------- Rendering ----------
  const pill = (attr, val, active, icon, label, n) =>
    `<button role="radio" data-${attr}="${val}" aria-checked="${active}" ${n === 0 && !active ? "disabled" : ""}>${icon ? ic(icon) : ""}<span>${esc(label)}</span><span class="n">${n}</span></button>`;

  function renderFilters() {
    const xc = countBy("tech", "tech");
    $("#techSeg").innerHTML = pill("tech", "all", state.tech === "all", "layers", t("all"), xc.all) +
      TECHS.map((x) => pill("tech", x.id, state.tech === x.id, x.icon, L(x.label), xc[x.id] || 0)).join("");

    const tc = countBy("type", "type");
    $("#typeSeg").innerHTML =
      pill("type", "all", state.type === "all", "layers", t("all"), tc.all) +
      pill("type", "web", state.type === "web", "monitor", t("web"), tc.web || 0) +
      pill("type", "app", state.type === "app", "phone", t("mobile"), tc.app || 0);

    const mc = countBy("market", "market");
    $("#marketSeg").innerHTML = pill("market", "all", state.market === "all", "globe", t("all"), mc.all) +
      Object.entries(MARKETS).map(([k, m]) => pill("market", k, state.market === k, m.icon, L(m.label), mc[k] || 0)).join("");

    const cc = countBy("cat", "category");
    const chip = (id, label, icon, color, n) =>
      `<button class="chip" data-cat="${id}" aria-pressed="${state.cat === id}" style="--c:${color}" ${n === 0 && state.cat !== id ? "disabled" : ""}>` +
      `<span class="chip-ic">${ic(icon)}</span>${esc(label)}<span class="n">${n}</span></button>`;
    $("#chips").innerHTML = chip("all", t("allInd"), "grid", "var(--accent)", cc.all) +
      CATEGORIES.map((c) => chip(c.id, L(c.label), c.icon, c.color, cc[c.id] || 0)).join("");

    $("#sort").value = state.sort;
    $$("#viewSeg button").forEach((b) => b.setAttribute("aria-checked", b.dataset.view === state.view));
    if ($("#search").value !== state.q) $("#search").value = state.q;
  }

  function storeButtons(p, cls, short) {
    return `${p.ios ? `<a class="btn ${cls}" href="${esc(p.ios)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} – App Store">${ic("apple")}${short ? "iOS" : t("appStore")}</a>` : ""}` +
           `${p.android ? `<a class="btn ${cls}" href="${esc(p.android)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} – Google Play">${ic("play")}${short ? "Android" : t("googlePlay")}</a>` : ""}`;
  }

  function cardHTML(p, i) {
    const cat = catById[p.category], mk = MARKETS[p.market], isApp = p.type === "app";
    const actions = `<button class="btn" data-preview="${p.slug}">${ic("eye")}${t("preview")}</button>` +
      (isApp ? storeButtons(p, "ghost sq", true)
             : `<a class="btn ghost" href="${esc(p.url)}" target="_blank" rel="noopener">${t("visit")}${ic("external")}</a>`);
    return `
      <article class="card" style="animation-delay:${Math.min(i, 12) * 25}ms">
        <button class="thumb" data-preview="${p.slug}" aria-label="${esc(t("preview"))}: ${esc(p.name)}">
          <span class="type">${ic(isApp ? "phone" : "monitor")}${isApp ? t("badgeApp") : t("badgeWeb")}</span>
          ${p.tech !== "custom" ? `<span class="tech tech-${p.tech}">${ic(techById[p.tech].icon)}${esc(L(techById[p.tech].label))}</span>` : ""}
          <img src="images/${p.slug}.webp" alt="" loading="lazy" decoding="async" width="800" height="500"
               onload="this.classList.add('loaded')" onerror="this.parentNode.classList.add('noimg');this.remove()">
          <span class="zoom" aria-hidden="true">${ic("eye")}${t("preview")}</span>
        </button>
        <div class="body">
          <div class="title">
            <span class="logo"><img src="${p.icon}" alt="" loading="lazy" width="28" height="28" onerror="this.style.visibility='hidden'"></span>
            <div>
              <h3>${esc(p.name)}</h3>
              <span class="domain">${isApp ? t("iosAndroid") : esc(p.host)}</span>
            </div>
          </div>
          <p class="desc">${esc(L(p.desc))}</p>
          <div class="tags">
            <button class="tag" data-cat="${cat.id}" style="--c:${cat.color}" title="${esc(t("filterBy"))}: ${esc(L(cat.label))}">${ic(cat.icon)}${esc(L(cat.label))}</button>
            <button class="tag" data-market="${p.market}" title="${esc(t("filterBy"))}: ${esc(L(mk.label))}">${ic(mk.icon)}${esc(L(mk.label))}</button>
          </div>
          <div class="actions${isApp ? " app" : ""}">${actions}</div>
        </div>
      </article>`;
  }

  function summaryText() {
    const parts = [];
    if (state.tech !== "all") parts.push(L(techById[state.tech].label));
    if (state.type !== "all") parts.push(state.type === "web" ? t("web") : t("mobile"));
    if (state.market !== "all") parts.push(L(MARKETS[state.market].label));
    if (state.cat !== "all") parts.push(L(catById[state.cat].label));
    if (state.q) parts.push(`“${state.q}”`);
    return parts.length ? parts.join(" · ") : t("anyFilter");
  }

  function render() {
    current = sortList(PROJECTS.filter((p) => matches(p)));
    const grid = $("#grid");
    grid.classList.toggle("list", state.view === "list");

    let html = "";
    if (state.sort === "category" && state.cat === "all") {
      let last = null, i = 0;
      for (const p of current) {
        if (p.category !== last) {
          last = p.category;
          const c = catById[last];
          html += `<h2 class="section-title" style="--c:${c.color}"><span class="sec-ic">${ic(c.icon)}</span>${esc(L(c.label))} <small>${current.filter((x) => x.category === last).length}</small></h2>`;
        }
        html += cardHTML(p, i++);
      }
    } else {
      html = current.map(cardHTML).join("");
    }
    grid.innerHTML = html;

    const filtered = !!(state.q || state.tech !== "all" || state.cat !== "all" || state.type !== "all" || state.market !== "all");
    $("#empty").hidden = current.length > 0;
    $("#count").textContent = t("count")(current.length, PROJECTS.length);
    $("#reset").hidden = !filtered;
    $("#miniReset").hidden = !filtered;
    $("#miniSummary").textContent = summaryText();
    $("#miniCount").textContent = `${current.length}/${PROJECTS.length}`;

    renderFilters();
    writeURL();
  }

  function set(patch, scroll) {
    Object.assign(state, patch);
    render();
    if (scroll) {
      const top = $("#grid").getBoundingClientRect().top + window.scrollY - 80;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }
  const resetAll = () => set({ q: "", tech: "all", cat: "all", type: "all", market: "all" }, true);

  // ---------- Preview modal ----------
  const modal = $("#modal");
  let openIdx = -1, lastFocus = null;

  function showPreview(idx) {
    if (idx < 0 || idx >= current.length) return;
    openIdx = idx;
    const p = current[idx], isApp = p.type === "app", cat = catById[p.category];
    $("#mTitle").textContent = p.name;
    $("#mSub").innerHTML = `<span class="m-cat" style="--c:${cat.color}">${ic(cat.icon)}${esc(L(cat.label))}</span><span>${esc(isApp ? t("iosAndroid") : p.host)}</span>`;
    $("#mIcon").src = p.icon;
    $("#mDesc").textContent = L(p.desc);
    $("#mActions").innerHTML = isApp ? storeButtons(p, "sm") : `<a class="btn sm" href="${esc(p.url)}" target="_blank" rel="noopener">${t("visit")}${ic("external")}</a>`;
    const body = $("#mBody"), img = $("#mImg");
    body.classList.toggle("is-app", isApp);
    body.classList.add("loading");
    img.onload = () => body.classList.remove("loading");
    img.onerror = () => { body.classList.remove("loading"); img.src = `images/${p.slug}.webp`; };
    img.alt = p.name;
    img.src = `images/${p.slug}-full.webp`;
    body.scrollTop = 0;
    $("#mPrev").disabled = idx === 0;
    $("#mNext").disabled = idx === current.length - 1;
    [current[idx - 1], current[idx + 1]].forEach((n) => { if (n) new Image().src = `images/${n.slug}-full.webp`; });
  }
  function openModal(slug) {
    const idx = current.findIndex((p) => p.slug === slug);
    if (idx < 0) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    showPreview(idx);
    requestAnimationFrame(() => modal.classList.add("open"));
    $(".modal-head [data-close]").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    setTimeout(() => { modal.hidden = true; $("#mImg").removeAttribute("src"); }, 180);
    openIdx = -1;
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  $("#mPrev").addEventListener("click", () => showPreview(openIdx - 1));
  $("#mNext").addEventListener("click", () => showPreview(openIdx + 1));
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = $$("button:not([disabled]), a[href]", modal);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  // ---------- Events ----------
  let deb;
  $("#search").addEventListener("input", (e) => { clearTimeout(deb); deb = setTimeout(() => set({ q: e.target.value.trim() }), 120); });
  $("#search").addEventListener("keydown", (e) => { if (e.key === "Escape") { e.target.value = ""; set({ q: "" }); e.target.blur(); } });
  $("#typeSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ type: b.dataset.type }); });
  $("#techSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ tech: b.dataset.tech }); });
  $("#marketSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ market: b.dataset.market }); });
  $("#viewSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { localStorage.setItem("view", b.dataset.view); set({ view: b.dataset.view }); } });
  $("#sort").addEventListener("change", (e) => set({ sort: e.target.value }));
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) set({ cat: b.dataset.cat === state.cat && b.dataset.cat !== "all" ? "all" : b.dataset.cat });
  });
  $("#grid").addEventListener("click", (e) => {
    const pv = e.target.closest("[data-preview]");
    if (pv) return openModal(pv.dataset.preview);
    const tag = e.target.closest(".tag");
    if (!tag) return;
    if (tag.dataset.cat) set({ cat: tag.dataset.cat }, true);
    if (tag.dataset.market) set({ market: tag.dataset.market }, true);
  });
  $("#reset").addEventListener("click", () => set({ q: "", tech: "all", cat: "all", type: "all", market: "all" }));
  $("#emptyReset").addEventListener("click", resetAll);
  $("#miniReset").addEventListener("click", resetAll);
  $("#toFilters").addEventListener("click", () => {
    window.scrollTo({ top: $("#filters").getBoundingClientRect().top + window.scrollY - 16, behavior: "smooth" });
  });

  $("#langSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.lang = b.dataset.lang;
    localStorage.setItem("lang", state.lang);
    applyLang();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.hidden) {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") showPreview(openIdx - 1);
      else if (e.key === "ArrowRight") showPreview(openIdx + 1);
      return;
    }
    if (e.key === "/" && !/input|select|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); $("#search").focus(); }
  });

  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  const minibar = $("#minibar"), toTop = $("#toTop");
  new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting && e.boundingClientRect.top < 0;
    minibar.classList.toggle("show", show);
    minibar.setAttribute("aria-hidden", !show);
  }).observe($("#filters"));
  window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 600; }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ---------- Init ----------
  $$("[data-icon]").forEach((el) => { el.innerHTML = ic(el.dataset.icon); });
  readState();
  applyLang();
  render();
})();
