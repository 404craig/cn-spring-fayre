/* Craigmarloch Spring Fayre 2027 – iPad catalogue mockup. Plain JS, no build step. */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const gbp = n => "£" + (Math.round(n * 100) / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const int = n => Math.round(n).toLocaleString("en-GB");
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MON3 = MONTHS.map(m => m.slice(0, 3));
  const VAT = 1.2, LABEL_COST = 0.10;
  const slug = s => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  /* ---------- customer ---------- */
  const params = new URLSearchParams(location.search);
  const custId = (params.get("customer") || "caulders").toLowerCase();
  const CUST = window.CUSTOMERS[custId] || Object.assign({}, window.CUSTOMERS.demo, { name: params.get("customer") || window.CUSTOMERS.demo.name });
  const MY_CONTACT = window.CONTACTS.find(c => c.name === CUST.contact) || window.CONTACTS[0];

  /* ---------- delivery weeks (2027) ---------- */
  // ISO week 1 of 2027 starts Monday 4 January 2027. Orders close the Thursday before.
  const WEEKS = [];
  for (let wk = 9; wk <= 20; wk++) {
    const mon = new Date(Date.UTC(2027, 0, 4 + (wk - 1) * 7));
    const thu = new Date(mon.getTime() - 4 * 864e5);
    const f = d => d.getUTCDate() + " " + MON3[d.getUTCMonth()];
    WEEKS.push({ wk, wc: f(mon), by: "Thu " + f(thu) });
  }

  /* ---------- images ---------- */
  const IMG = window.IMAGES || {};
  const imgFor = term => (IMG[term] && IMG[term].src) || null;
  const initials = name => name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  function pic(term, name, cls = "") {
    const src = imgFor(term);
    if (src) return `<img class="${cls}" src="${esc(src)}" alt="${esc(name)}" loading="lazy" decoding="async" onerror="this.outerHTML='<div class=&quot;ph ${cls}&quot;>${esc(initials(name))}</div>'">`;
    return `<div class="ph ${cls}">${esc(initials(name))}</div>`;
  }

  /* ---------- catalogue model ---------- */
  const plantsIn = q => { if (!q) return 0; const m = String(q).match(/^(\d+)x(\d+)$/); return m ? +m[1] * +m[2] : +q; };
  const qtyWords = q => { const m = String(q).match(/^(\d+)x(\d+)$/); return m ? `${m[1]} tray${m[1] === "1" ? "" : "s"} of ${m[2]}` : `${q} plants`; };
  const monthsOf = f => {
    if (!f) return [];
    const m = f.match(/([A-Z][a-z]{2})\s*-\s*([A-Z][a-z]{2})/); if (!m) return [];
    let a = MON3.indexOf(m[1]), b = MON3.indexOf(m[2]); const out = [];
    for (let i = a; ; i = (i + 1) % 12) { out.push(i); if (i === b || out.length > 12) break; }
    return out;
  };
  const productItem = (name, shelfQty, trolleyQty) => {
    const p = window.PRODUCTS[name];
    if (!p) throw new Error("Unknown product " + name);
    return { name, flowering: p[0], size: p[1], normal: p[2], shelf: { qty: shelfQty, price: p[3] }, trolley: { qty: trolleyQty, price: p[4] }, rrp: p[5], img: p[6] };
  };

  const SECTIONS = [];
  const DEALS = {};
  function addSection(id, title, group, blurb, deals, extra = {}) {
    const s = Object.assign({ id, title, group, blurb, deals }, extra);
    deals.forEach(d => { d.section = id; DEALS[d.code] = d; });
    SECTIONS.push(s); return s;
  }
  // Offers
  addSection("top-sellers", "Top Sellers by Month", "offers", "Each month's five best sellers as a ready-made bundle: 7 of each on a shelf, 35 of each on a trolley.",
    window.TOP_SELLERS.map((list, m) => ({
      code: "TS" + String(m + 1).padStart(2, "0"), kind: "bundle", title: MONTHS[m] + " Top Sellers",
      blurb: `The five plants garden centres sell most of in ${MONTHS[m]}. Put them by the till and let them sell themselves.`,
      items: list.slice(0, 5).map(n => productItem(n, "7", "35")), month: m
    })));
  addSection("bundles", "Themed Bundles", "offers", "The marketing is done for you: themed benches ready to go, 7 plants of each variety.",
    window.BUNDLES.map(b => ({ code: b.code, kind: "bundle", title: b.title + " Bundle", blurb: b.blurb, items: b.items.map(n => productItem(n, "7", "35")) })));
  addSection("duos", "Plant Duos", "offers", "Proven planting partners sold as a pair: 10 of each per shelf, 50 of each per trolley.",
    window.DUOS.map(d => ({ code: d.code, kind: "duo", title: d.items.join(" & "), blurb: d.blurb, items: d.items.map(n => productItem(n, "10", "50")) })));
  addSection("trolleys", "Mixed Trolley Deals", "offers", "Full trolleys of one plant in mixed colours, from the ranges we grow best ourselves.",
    window.TROLLEYS.map(t => ({
      code: t[0], kind: "trolley", title: t[1], homeGrown: !!t[9],
      blurb: t[9] ? "Grown by us at Craigmarloch. A full trolley in a good range of colours." : "A full trolley in a good range of colours.",
      items: [{ name: t[1], flowering: t[2], size: t[3], normal: t[4], shelf: null, trolley: { qty: t[5], price: t[6] }, rrp: t[7], img: t[8] }]
    })));
  // Plants A–Z
  window.SECTIONS.slice().sort((a, b) => a[0].localeCompare(b[0])).forEach(([title, rows]) => {
    addSection(slug(title), title, "plants", "", rows.map(r => ({
      code: r[0], kind: "line", title: r[1], homeGrown: !!r[11],
      items: [{ name: r[1], flowering: r[2], size: r[3], normal: r[4], shelf: r[5] ? { qty: r[5], price: r[6] } : null, trolley: { qty: r[7], price: r[8] }, rrp: r[9], img: r[10] }]
    })), title === "Perennials" ? { feature: true } : {});
  });
  const secById = id => SECTIONS.find(s => s.id === id);
  const dealImg = d => d.items[0].img;
  const dealMonths = d => { const s = new Set(); d.items.forEach(i => monthsOf(i.flowering).forEach(m => s.add(m))); return [...s]; };

  /* ---------- state (per device, per customer) ---------- */
  const KEY = "cnsf27:" + custId;
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.lines = S.lines || {}; S.weeks = S.weeks || []; if (S.labels == null) S.labels = true; S.details = S.details || {}; S.seen = S.seen || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  const line = code => S.lines[code] || { shelf: 0, trolley: 0 };
  // Labels: chosen once at the start (S.labels) and applied to every deal; a deal can be switched on its own (line.lab).
  const labelsOn = code => { const l = S.lines[code]; return l && l.lab != null ? l.lab : S.labels; };
  const hasQty = l => l && (l.shelf || l.trolley);
  const tidy = code => { const l = S.lines[code]; if (l && !hasQty(l)) delete S.lines[code]; };

  /* ---------- maths ---------- */
  // Retail price on the label: RRP, or the buyer's own price (single-plant deals only).
  const labelPrice = (d, item) => (d.items.length === 1 && line(d.code).own) ? line(d.code).own : item.rrp;
  function tierCalc(d, tier) {
    let plants = 0, cost = 0, retail = 0;
    for (const it of d.items) {
      const t = it[tier]; if (!t) return null;
      const n = plantsIn(t.qty); plants += n; cost += n * t.price; retail += n * labelPrice(d, it);
    }
    const exVat = retail / VAT;
    return { plants, cost, retail, exVat, cash: exVat - cost, pct: exVat ? (exVat - cost) / exVat : 0 };
  }
  function lineCalc(code) {
    const d = DEALS[code], l = line(code);
    const out = { plants: 0, cost: 0, retail: 0, exVat: 0 };
    for (const tier of ["shelf", "trolley"]) {
      const c = tierCalc(d, tier); const n = l[tier] || 0; if (!c || !n) continue;
      out.plants += c.plants * n; out.cost += c.cost * n; out.retail += c.retail * n; out.exVat += c.exVat * n;
    }
    out.cash = out.exVat - out.cost; out.pct = out.exVat ? out.cash / out.exVat : 0;
    return out;
  }
  function orderCalc() {
    const codes = Object.keys(S.lines).filter(c => DEALS[c] && (S.lines[c].shelf || S.lines[c].trolley));
    const t = { codes, lines: codes.length, plants: 0, cost: 0, retail: 0, exVat: 0 };
    t.labelled = 0;
    codes.forEach(c => { const l = lineCalc(c); t.plants += l.plants; t.cost += l.cost; t.retail += l.retail; t.exVat += l.exVat; if (labelsOn(c)) t.labelled += l.plants; });
    t.labels = t.labelled * LABEL_COST;
    t.goodsEx = t.cost + t.labels; t.vat = t.goodsEx * (VAT - 1); t.inc = t.goodsEx + t.vat;
    t.cash = t.exVat - t.cost - t.labels; t.pct = t.exVat ? t.cash / t.exVat : 0;
    t.deliveries = Math.max(S.weeks.length, 1);
    return t;
  }
  const pctTxt = p => Math.round(p * 1000) / 10 + "%";
  const mClass = p => p >= 0.55 ? "margin" : p >= 0.5 ? "margin mid" : "margin low";

  /* ---------- small UI helpers ---------- */
  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    trolley: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 10.5a2 2 0 0 0 2 1.5h7.8a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>',
    tick: '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  const custLogo = (big) => CUST.logo
    ? `<img class="cust-logo${big ? " big" : ""}" src="${esc(CUST.logo)}" alt="${esc(CUST.name)}" onerror="this.outerHTML='<span class=&quot;cust-name&quot;>${esc(CUST.name)}</span>'">`
    : `<span class="cust-name">${esc(CUST.name)}</span>`;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800); }
  // A deliberate two-step confirm for removing deals: a sheet with "Keep it" as the default.
  function confirmSheet(title, body, okLabel) {
    return new Promise(resolve => {
      const el = document.createElement("div"); el.className = "sheet-back";
      el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetT"><h2 id="sheetT">${title}</h2><p>${body}</p>
        <div class="sheet-btns"><button class="btn" data-k="keep">Keep it</button><button class="btn danger" data-k="ok">${okLabel}</button></div></div>`;
      const close = v => { el.classList.remove("show"); setTimeout(() => el.remove(), 200); resolve(v); };
      el.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) close(b.dataset.k === "ok"); else if (e.target === el) close(false); });
      document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("show")); $("[data-k=keep]", el).focus();
    });
  }
  const go = h => { location.hash = h; };
  const dotsBg = '<div class="dots-bg" aria-hidden="true"><i></i><i></i></div>';

  /* ---------- order bar ---------- */
  function renderBar(show) {
    const bar = $("#orderbar");
    if (!show) { bar.hidden = true; return; }
    const t = orderCalc();
    bar.hidden = false;
    bar.innerHTML = `
      <div class="ob-icon">${ICON.trolley}${t.lines ? `<span class="ob-count">${t.lines}</span>` : ""}</div>
      <div class="ob-main">
        <div class="ob-top">${t.lines ? `${gbp(t.cash)} profit <small style='font-weight:500;opacity:.75'>for your benches · ${pctTxt(t.pct)} margin</small>` : "Start building your order"}</div>
        <div class="ob-sub">${t.lines ? `Sells for ${gbp(t.retail)} · costs ${gbp(t.goodsEx)} ex VAT a delivery` : "Tap “Add a shelf” or “Add a trolley” on any deal"}</div>
      </div>
      <a class="btn" href="#order">${t.lines ? "Review order" : "Your order"}</a>`;
  }
  function bumpBar() { const b = $("#orderbar"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }

  /* ================= SCREENS ================= */
  const app = $("#app");

  function welcome() {
    renderBar(false);
    app.innerHTML = `<section class="welcome">${dotsBg}
      <div class="inner">
        <div class="logos"><span class="cn-logo big" role="img" aria-label="Craigmarloch Nurseries"></span>${CUST.logo ? `<span class="x">×</span>${custLogo(true)}` : ""}</div>
        <h1>Welcome, ${esc(CUST.name)}</h1>
        <div class="fayre"><b>Spring Fayre 2027</b> · Offers &amp; Promotions</div>
        <div class="contact"><div class="avatar">${initials(MY_CONTACT.name)}</div><div><b>${esc(MY_CONTACT.name)}</b><div style="font-size:14px;color:var(--muted)">Your Craigmarloch contact · ${esc(MY_CONTACT.role)}</div></div></div>
        <div><div class="labels-q"><div><b>Price labels on your plants?</b><small>10p a label, printed with the RRP or your own price. Applies to every deal: you can still change a single deal later.</small></div>
          <div class="seg" id="labSeg"><button data-l="1" class="${S.labels ? "on" : ""}">Yes, label them</button><button data-l="0" class="${S.labels ? "" : "on"}">No labels</button></div></div></div>
        <div class="actions">
          <a class="btn" href="#intro">Start</a>
          <a class="btn secondary" href="#contents">Go to the deals</a>
        </div>
        <div class="demo-note">Demonstration catalogue: prices are from the 2026 draft and plant photos are placeholders.</div>
      </div></section>`;
    $$("#labSeg button").forEach(b => b.onclick = () => { S.labels = b.dataset.l === "1"; save(); $$("#labSeg button").forEach(x => x.classList.toggle("on", x === b)); });
  }

  function intro() {
    renderBar(false);
    const slides = [
      `<div class="pic"><img src="img/history.jpg" alt="Craigmarloch through the years"></div>
       <div><div class="eyebrow">About us</div><h2>Family growers in Scotland for over 50 years</h2>
       <p>Drew McFarlane started Craigmarloch in his back garden in 1969, growing heathers and conifers. More than 50 years on we're still a family business in Kilsyth.</p>
       <p>Today we grow under the Dumbreck Glasshouse and on 9 acres of outdoor field, and source from 150 suppliers to bring you one trade order for the whole garden centre.</p></div>`,
      `<div class="pic"><img src="img/homegrown.jpg" alt="Our home-grown plants"></div>
       <div><div class="eyebrow">Scottish grown</div><h2>Led by our home-grown perennials</h2>
       <p>Agapanthus, Geranium, Helleborus, Heuchera, Lupins, Salvia and many more, raised here at Craigmarloch alongside bedding, heathers, primroses, strawberries and herbs.</p>
       <p>Look for the <span class="badge home">Home-grown</span> badge as you browse.</p></div>`,
      `<div class="pic"><img src="img/site3.jpg" alt="Trolleys at the nursery" onerror="this.src='img/glasshouse.jpg'"></div>
       <div><div class="eyebrow">How the deals work</div><h2>Shelf or trolley. That's it.</h2>
       <div class="tiers2"><div><b>Shelf</b>A smaller quantity at a deal price. Good for trying something new.</div><div><b>Trolley</b>A full trolley at our best price. The more you take, the better the margin.</div></div>
       <p>Every deal shows the RRP and <b>your margin after VAT</b>. Want price labels? Add them for 10p each, printed with the RRP or your own price.</p></div>`,
      `<div class="pic"><img src="img/glasshouse.jpg" alt="The Dumbreck Glasshouse"></div>
       <div><div class="eyebrow">Book the whole season</div><h2>Pick as many delivery weeks as you like</h2>
       <p>Choose any weeks from WK 9 to WK 20 and we'll deliver the same order each week. Order by the Thursday before.</p>
       <div class="weeks-demo">${WEEKS.slice(0, 6).map(w => `<span class="chip">WK ${w.wk} · ${w.wc}</span>`).join("")}<span class="chip">… to WK 20</span></div></div>`,
      `<div class="pic"><img src="img/site2.jpg" alt="Craigmarloch nursery"></div>
       <div><div class="eyebrow">Here to help</div><h2>Your contacts</h2><p>Ask any of us at the Fayre, or call after.</p>
       <div class="contacts">${window.CONTACTS.map(c => contactCard(c)).join("")}</div></div>`
    ];
    app.innerHTML = `<section class="intro">
      <header class="topbar"><span class="cn-logo" role="img" aria-label="Craigmarloch"></span><div class="grow"></div>${custLogo()}<a class="btn ghost" href="#contents">Skip</a></header>
      <div class="slides">${slides.map(s => `<div class="slide">${s}</div>`).join("")}</div>
      <div class="foot"><div class="pager">${slides.map((_, i) => `<button aria-label="Slide ${i + 1}" data-i="${i}"></button>`).join("")}</div>
      <button class="btn" id="introNext">Next</button></div></section>`;
    const sc = $(".slides"), pager = $$(".pager button"), nextBtn = $("#introNext");
    const idx = () => Math.round(sc.scrollLeft / sc.clientWidth);
    const upd = () => { const i = idx(); pager.forEach((b, j) => b.classList.toggle("on", i === j)); nextBtn.textContent = i === slides.length - 1 ? "Browse the deals" : "Next"; };
    sc.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
    pager.forEach(b => b.onclick = () => sc.scrollTo({ left: b.dataset.i * sc.clientWidth, behavior: "smooth" }));
    nextBtn.onclick = () => { const i = idx(); if (i >= slides.length - 1) go("#contents"); else sc.scrollTo({ left: (i + 1) * sc.clientWidth, behavior: "smooth" }); };
    upd();
  }
  function contactCard(c) {
    return `<div class="contact-card${c === MY_CONTACT ? " mine" : ""}"><div class="avatar">${initials(c.name)}</div><div class="who"><b>${esc(c.name)}</b><span>${esc(c.role)}${c === MY_CONTACT ? " · your contact" : ""}</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a> · <a href="tel:${esc(c.tel)}">${esc(c.tel)}</a></div></div>`;
  }

  function topbar(title, sub, backHref) {
    return `<header class="topbar">
      ${backHref ? `<a class="iconbtn" href="${backHref}" aria-label="Back">${ICON.back}</a>` : `<span class="cn-logo" role="img" aria-label="Craigmarloch"></span>`}
      <div class="grow">${title ? `<div class="title">${title}</div>` : ""}${sub ? `<div class="sub">${sub}</div>` : ""}</div>
      ${custLogo()}
    </header>`;
  }

  let contentsMonth = null;
  function contents() {
    renderBar(true);
    const now = new Date(); const curM = contentsMonth == null ? (now.getMonth() < 1 || now.getMonth() > 5 ? 2 : now.getMonth()) : contentsMonth;
    const offers = SECTIONS.filter(s => s.group === "offers"), plants = SECTIONS.filter(s => s.group === "plants");
    const tile = (s, feature) => {
      const d = s.deals.find(x => imgFor(dealImg(x))) || s.deals[0];
      const over = { "top-sellers": ["Geranium Rozanne", "Geranium Rozanne"], bundles: ["Digitalis purpurea", "Foxgloves"], trolleys: ["Lupinus polyphyllus garden", "Lupins"] }[s.id];
      const name = over ? over[1] : d.items[0].name;
      const term = over ? over[0] : dealImg(d);
      return `<a class="tile${feature ? " feature" : ""}" href="#deck/${s.id}">${pic(term, name)}
        ${s.feature ? '<span class="flag badge home">Home-grown range</span>' : ""}${(n => n ? `<span class="count badge">${n} in your order</span>` : "")(s.deals.filter(x => hasQty(S.lines[x.code])).length)}
        ${(st => st.left ? `<span class="seenbar"><i style="width:${st.seen / st.total * 100}%"></i></span>` : `<span class="done-tick badge">✓ All seen</span>`)(seenStats(s.deals))}<div class="t"><b>${esc(s.title)}</b><span>${(st => st.seen ? `${st.seen} of ${st.total} seen` : `${st.total} deal${st.total > 1 ? "s" : ""}`)(seenStats(s.deals))}${s.blurb && feature ? " · " + esc(s.blurb) : ""}</span></div></a>`;
    };
    app.innerHTML = `<section class="screen">${topbar("Spring Fayre 2027", "Offers &amp; Promotions")}
      <div class="contents">
        <div class="hello"><div><h1>Hello, ${esc(CUST.short || CUST.name)}</h1><p>Swipe page by page through every deal, jump to a section, or scan the QR code on any display.</p></div>
          <label class="search">${ICON.search}<input id="q" type="search" placeholder="Search plants or deal numbers" autocomplete="off" value="${esc(contents.q || "")}"></label></div>
        <div id="searchOut"></div>
        <div id="browse">${carryOn()}${orderedStrip()}
          <div class="sec-h"><h2>Offers</h2><span>Bundles, duos and full trolleys</span></div>
          <div class="tiles offers">${offers.map(s => tile(s)).join("")}</div>

          <div class="sec-h"><h2>Top plants by month</h2><span>What sells, and when</span></div>
          <div class="months" id="months">${MONTHS.map((m, i) => `<button class="chip${i === curM ? " on" : ""}" data-m="${i}">${m}</button>`).join("")}</div>
          <div class="tops">
            <div class="tops-list">${window.TOP_SELLERS[curM].map((n, i) => `<div class="top-item">${pic(window.PRODUCTS[n][6], n)}<span class="rk">${i + 1}</span><span class="nm">${esc(n)}</span></div>`).join("")}</div>
            <div class="tops-side"><span class="badge code" style="align-self:flex-start">TS${String(curM + 1).padStart(2, "0")}</span><h3>${MONTHS[curM]} Top Sellers Bundle</h3>
              <p>The top five for ${MONTHS[curM]} in one deal: 7 of each on a shelf or 35 of each on a trolley. Ideal for less experienced buyers or a ready-made "plant of the month" display.</p>
              <a class="btn" href="#deck/top-sellers/TS${String(curM + 1).padStart(2, "0")}">See the bundle</a></div>
          </div>

          <div class="sec-h"><h2>Plants by type, A–Z</h2><span>${plants.reduce((a, s) => a + s.deals.length, 0)} deals</span></div>
          <div class="tiles">${plants.map(s => tile(s, s.feature)).join("")}</div>

          <div class="sec-h"><h2>What's in flower?</h2><span>Plan your benches by month</span></div>
          <div class="flower-row">${MONTHS.map((m, i) => `<a class="chip" href="#deck/flower-${i}">${m}</a>`).join("")}</div>

          <div class="sec-h"><h2>Your contacts</h2><span>Placeholder details</span></div>
          <div class="contacts-row">${window.CONTACTS.map(contactCard).join("")}</div>
          <div class="foot-links"><a href="#intro">About Craigmarloch</a><a href="#qr">QR codes for displays</a><a href="#credits">Photo credits</a><a href="#welcome">Start again</a></div>
        </div>
      </div></section>`;
    $$("#months button").forEach(b => b.onclick = () => { contentsMonth = +b.dataset.m; const y = window.scrollY; contents(); window.scrollTo(0, y); });
    const q = $("#q");
    q.oninput = () => { contents.q = q.value; renderSearch(); };
    renderSearch();
  }
  function carryOn() {
    const st = seenStats(), next = firstUnseen();
    const pct = st.seen / st.total * 100;
    if (!next) return `<div class="carry"><div class="grow"><b>You've seen all ${st.total} deals</b><span>Swipe back through any section, or check your order.</span></div><a class="btn" href="#order">Review my order</a></div>`;
    return `<div class="carry"><div class="grow"><b>${st.seen ? "Carry on through the catalogue" : "Walk through the catalogue"}</b><span>${st.seen ? `${st.seen} of ${st.total} deals seen · ${st.left} to go` : `${st.total} deals, one page at a time. Swipe to turn the page.`}</span><div class="bar"><i style="width:${pct}%"></i></div></div><a class="btn" href="#deck/${next.section}/${next.code}">${st.seen ? "Next deal I haven't seen" : "Start at page one"}</a></div>`;
  }
  // Quick way back to every deal already in the order.
  function orderedStrip() {
    const codes = Object.keys(S.lines).filter(c => DEALS[c] && hasQty(S.lines[c]));
    if (!codes.length) return "";
    return `<div class="sec-h"><h2>Your deals so far</h2><a class="link" href="#order">See your order</a></div>
      <div class="ordered-strip">${codes.map(c => { const d = DEALS[c]; return `<a href="#deck/${d.section}/${c}"><div class="th">${pic(dealImg(d), d.items[0].name)}</div><span>${c} · ${esc(d.title)}</span></a>`; }).join("")}</div>`;
  }
  function renderSearch() {
    const q = (contents.q || "").trim().toLowerCase(), out = $("#searchOut"), browse = $("#browse");
    if (!q) { out.innerHTML = ""; browse.hidden = false; return; }
    browse.hidden = true;
    const hits = Object.values(DEALS).filter(d => (d.code + " " + d.title + " " + d.items.map(i => i.name).join(" ")).toLowerCase().includes(q));
    out.innerHTML = `<div class="sec-h"><h2>${hits.length} result${hits.length === 1 ? "" : "s"}</h2><span>for “${esc(contents.q)}”</span></div>` +
      (hits.length ? `<div class="results">${hits.map(d => `<a class="result" href="#deck/${d.section}/${d.code}"><div class="th">${pic(dealImg(d), d.items[0].name)}</div><div><b>${esc(d.title)}</b><span>${d.code} · ${esc(secById(d.section).title)}</span></div></a>`).join("")}</div>`
        : `<div class="empty">Nothing found. Try a plant name like “Geranium”, or a deal number like “S439”.</div>`);
  }

  /* ---------- deck ---------- */
  /* ---------- seen tracking: every buyer should see every deal ---------- */
  const CATALOGUE = () => SECTIONS.flatMap(s => s.deals);
  const isSeen = code => !!S.seen[code];
  const seenStats = (deals = CATALOGUE()) => { const n = deals.filter(d => isSeen(d.code)).length; return { seen: n, total: deals.length, left: deals.length - n }; };
  const firstUnseen = (after = -1) => { const all = CATALOGUE(); for (let k = 1; k <= all.length; k++) { const d = all[(after + k) % all.length]; if (!isSeen(d.code)) return d; } return null; };

  function deckList(id) {
    const fm = id.match(/^flower-(\d+)$/);
    if (fm) {
      const m = +fm[1];
      return { title: "In flower in " + MONTHS[m], sub: "Every deal that flowers in " + MONTHS[m], deals: Object.values(DEALS).filter(d => d.kind !== "bundle" || d.section !== "top-sellers").filter(d => dealMonths(d).includes(m)) };
    }
    const s = secById(id); if (!s) return null;
    // Sections are chapters of one continuous catalogue: swiping past the end of one carries on into the next.
    return { all: true, deals: CATALOGUE(), first: s.deals[0].code };
  }

  function endCardHTML() {
    const st = seenStats(), next = firstUnseen();
    const bySec = SECTIONS.map(s => ({ s, left: s.deals.filter(d => !isSeen(d.code)).length })).filter(x => x.left);
    return `<div class="card-in end-card"><div class="end-in">
      <div class="eyebrow">End of the catalogue</div>
      ${st.left ? `<h2>You've seen ${st.seen} of ${st.total} deals</h2><p>${st.left} still to look at, so you don't miss a good one:</p>
        <div class="left-list">${bySec.map(x => `<a class="chip" href="#deck/${x.s.id}/${x.s.deals.find(d => !isSeen(d.code)).code}">${esc(x.s.title)} · ${x.left}</a>`).join("")}</div>
        <div class="end-btns"><a class="btn" href="#deck/${next.section}/${next.code}">Show me the next one</a><a class="btn secondary" href="#order">Review my order</a></div>`
      : `<h2>You've seen every deal</h2><p>That's all ${st.total} deals in the Spring Fayre catalogue. Time to check your order and pick your delivery weeks.</p>
        <div class="end-btns"><a class="btn" href="#order">Review my order</a><a class="btn secondary" href="#contents">Back to contents</a></div>`}
    </div></div>`;
  }

  function deck(id, code) {
    const L = deckList(id); if (!L) return go("#contents");
    renderBar(true);
    const deals = L.deals, N = deals.length, total = N + (L.all ? 1 : 0);
    let start = Math.max(0, deals.findIndex(d => d.code === (code || L.first)));
    let stripHTML = "", lastSec = null;
    deals.forEach((d, i) => {
      if (L.all && d.section !== lastSec) { lastSec = d.section; stripHTML += `<span class="strip-sep">${esc(secById(d.section).title)}</span>`; }
      stripHTML += `<button data-i="${i}" class="${isSeen(d.code) ? "seen" : ""}" aria-label="${esc(d.title)}">${pic(dealImg(d), d.items[0].name)}${hasQty(S.lines[d.code]) ? '<span class="in"></span>' : ""}<span class="new"></span></button>`;
    });
    if (L.all) stripHTML += `<button data-i="${N}" class="end-thumb" aria-label="End of the catalogue">End</button>`;
    app.innerHTML = `<section class="deck-wrap">
      <header class="topbar"><a class="iconbtn" href="#contents" aria-label="Contents">${ICON.home}</a>
        <div class="grow"><div class="title" id="dTitle">${esc(L.title || "")}</div><div class="sub" id="dSub">${esc(L.sub || "")}</div></div>
        <span class="pos" id="pos"></span>${custLogo()}
        ${L.all ? `<div class="progress" aria-hidden="true"><i id="prog"></i></div>` : ""}</header>
      <div class="deck" id="deck">${deals.map(d => `<article class="card${isSeen(d.code) ? " seen" : ""}" data-code="${d.code}">${cardHTML(d)}</article>`).join("")}${L.all ? `<article class="card" data-end>${endCardHTML()}</article>` : ""}</div>
      <div class="deck-nav">
        <button class="arrow" id="prev" aria-label="Previous deal">${ICON.back}</button>
        <div class="strip" id="strip">${stripHTML}</div>
        ${L.all ? `<button class="chip jump" id="jump" hidden></button>` : ""}
        <button class="arrow" id="next" aria-label="Next deal">${ICON.next}</button>
      </div></section>`;
    const dk = $("#deck"), strip = $$("#strip button");
    let cur = -1, seenT = null;
    const idx = () => Math.round(dk.scrollLeft / dk.clientWidth);
    const refreshProgress = () => {
      if (!L.all) return;
      const st = seenStats();
      $("#prog").style.width = (st.seen / st.total * 100) + "%";
      const j = $("#jump"), nxt = firstUnseen(cur);
      j.hidden = !st.left || !nxt; if (nxt) j.textContent = `${st.left} not seen · next one`;
      j.onclick = () => nxt && goTo(deals.indexOf(nxt));
      if (cur === N) $("[data-end]").innerHTML = endCardHTML();
    };
    const setPos = () => {
      const i = Math.min(total - 1, Math.max(0, idx())); if (i === cur) return; cur = i;
      strip.forEach((b, j) => b.classList.toggle("on", j === i));
      const sb = strip[i]; if (sb) sb.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      $("#prev").disabled = i === 0; $("#next").disabled = i === total - 1;
      clearTimeout(seenT);
      if (i === N) { $("#dTitle").textContent = "End of the catalogue"; $("#dSub").textContent = ""; $("#pos").textContent = ""; refreshProgress(); return; }
      const d = deals[i];
      if (L.all) {
        const s = secById(d.section), k = s.deals.indexOf(d), st = seenStats();
        $("#dTitle").textContent = s.title; $("#pos").textContent = `${k + 1} of ${s.deals.length}`;
        $("#dSub").textContent = `Deal ${i + 1} of ${N} in the catalogue · ${st.seen} seen so far`;
      } else $("#pos").textContent = `${i + 1} of ${N}`;
      history.replaceState(null, "", location.pathname + location.search + "#deck/" + (L.all ? d.section : id) + "/" + d.code);
      // Counts as seen once it has been on screen for a moment (not when flicking past).
      seenT = setTimeout(() => {
        if (cur !== i || isSeen(d.code)) return;
        S.seen[d.code] = 1; save();
        strip[i].classList.add("seen"); $$(".card")[i].classList.add("seen");
        if (L.all) { const st = seenStats(); $("#dSub").textContent = `Deal ${i + 1} of ${N} in the catalogue · ${st.seen} seen so far`; }
        refreshProgress();
      }, 900);
      refreshProgress();
    };
    const goTo = (i, smooth = true) => dk.scrollTo({ left: i * dk.clientWidth, behavior: smooth ? "smooth" : "auto" });
    dk.addEventListener("scroll", () => requestAnimationFrame(setPos), { passive: true });
    window.onresize = () => goTo(cur, false);
    $("#prev").onclick = () => goTo(cur - 1); $("#next").onclick = () => goTo(cur + 1);
    strip.forEach(b => b.onclick = () => goTo(+b.dataset.i));
    dk.addEventListener("click", onCardClick);
    dk.addEventListener("change", onCardChange);
    requestAnimationFrame(() => { goTo(start, false); setPos(); });
    if (!sessionStorage.getItem("cnsf-hint") && N > 1) {
      sessionStorage.setItem("cnsf-hint", "1");
      const h = document.createElement("div"); h.className = "swipe-hint"; h.textContent = "Swipe to turn the page: the whole catalogue flows on"; $(".deck-wrap").appendChild(h);
      setTimeout(() => h.remove(), 2800);
    }
    document.onkeydown = e => { if (!$("#deck")) return; if (e.key === "ArrowRight") goTo(cur + 1); if (e.key === "ArrowLeft") goTo(cur - 1); };
  }

  function mbar(months) {
    const on = new Set(months);
    return `<div class="mbar" aria-label="Flowering months">${MON3.map((m, i) => `<span class="${on.has(i) ? "on" : ""}">${m[0]}</span>`).join("")}</div>`;
  }

  function cardHTML(d) {
    const it = d.items[0], multi = d.items.length > 1, l = line(d.code);
    const flags = [
      d.homeGrown ? '<span class="badge home">Home-grown</span>' : "",
      !d.items[0].shelf ? '<span class="badge trolley">Trolley only</span>' : ""
    ].join("");
    const credit = !multi && IMG[it.img] && IMG[it.img].credit ? `<span class="credit">Photo: ${esc(IMG[it.img].credit)} · ${esc(IMG[it.img].license || "")}</span>` : "";
    const photo = multi
      ? `<div class="collage n${d.items.length === 5 ? 5 : 2}">${d.items.map(i => `<div>${pic(i.img, i.name)}<span class="cap">${esc(i.name)}</span></div>`).join("")}</div>`
      : pic(it.img, it.name);
    const months = dealMonths(d);
    const facts = multi
      ? `<div class="facts"><span><b>${d.items.length} varieties</b></span><span>Shelf: <b>${d.items[0].shelf.qty} of each</b></span><span>Trolley: <b>${d.items[0].trolley.qty} of each</b></span></div>`
      : `<div class="facts"><span>Size <b>${esc(it.size)}</b></span>${it.flowering ? `<span>Flowers <b>${esc(it.flowering.replace("-", " – "))}</b></span>` : `<span>Foliage / evergreen</span>`}<span>Normally <s>${gbp(it.normal)}</s></span><span>RRP <b>${gbp(it.rrp)}</b></span></div>`;
    const vars = multi ? `<div class="vars"><div class="vh"><span>Variety</span><span>Size</span><span>Cost shelf / trolley</span><span>RRP</span></div>${d.items.map(i => `<div><span>${esc(i.name)}</span><span>${esc(i.size)}</span><span>${gbp(i.shelf.price)} / ${gbp(i.trolley.price)}</span><span>${gbp(i.rrp)}</span></div>`).join("")}</div>` : "";
    return `<div class="card-in">
      <div class="photo"><div class="flags">${flags}</div>${photo}${credit}</div>
      <div class="info"><div class="info-top">
        <div class="codes"><span class="badge code">${d.code}</span><span class="badge">${esc(secById(d.section).title)}</span><span class="badge new-b">New to you</span><span class="badge seen-b">✓ Seen</span></div>
        <h2>${esc(d.title)}</h2>
        ${d.blurb ? `<p class="blurb">${esc(d.blurb)}</p>` : ""}
        ${facts}
        ${months.length ? mbar(months) : ""}
        ${vars}
        </div><div class="card-foot">
          ${multi ? "" : `<div class="retail" data-retail>${retailHTML(d)}</div>`}
          <div data-labelrow>${labelRowHTML(d)}</div>
          <div class="tiers" data-tiers>${tiersHTML(d)}</div>
        </div>
      </div></div>`;
  }
  function labelRowHTML(d) {
    if (!hasQty(S.lines[d.code])) return "";
    const on = labelsOn(d.code);
    return `<div class="labelrow"><span>Price labels: <b>${on ? "yes, 10p each" : "none"}</b></span>
      <div class="seg"><button data-act="lab" data-v="1" class="${on ? "on" : ""}">Labels</button><button data-act="lab" data-v="0" class="${on ? "" : "on"}">No labels</button></div></div>`;
  }

  function tiersHTML(d) {
    const l = line(d.code), shelfC = tierCalc(d, "shelf");
    return ["shelf", "trolley"].map(tier => {
      const c = tierCalc(d, tier), n = l[tier] || 0;
      if (!c) return `<div class="tier na"><span class="tn">${tier}</span><span class="tq">Not available on the shelf. Trolley only.</span></div>`;
      const multi = d.items.length > 1, it = d.items[0];
      const qty = multi ? `${int(c.plants)} plants · ${it[tier].qty} of each` : qtyWords(it[tier].qty) + (/x/.test(it[tier].qty) ? ` · ${int(c.plants)} plants` : "");
      const price = multi ? `${gbp(c.cost)} <small>a ${tier}</small>` : `${gbp(it[tier].price)} <small>each</small>`;
      const total = multi ? `${int(c.plants)} plants` : `${gbp(c.cost)} a ${tier}`;
      const figs = multi ? `<span class="figs"><span>Avg cost <b>${gbp(c.cost / c.plants)}</b></span><span>Avg RRP <b>${gbp(c.retail / c.plants)}</b></span><span>Sells for <b>${gbp(c.retail)}</b></span><span>Profit <b>${gbp(c.cash)}</b> · <b class="${mClass(c.pct)}">${pctTxt(c.pct)}</b></span></span>` : "";
      return `<div class="tier${n ? " active" : ""}">
        <span class="tn">${tier === "shelf" ? "Shelf deal" : "Trolley deal"}</span>
        <span class="tq">${qty}</span>
        <span class="tp">${price}</span>
        ${multi ? figs : `<span class="tt">${total} · <span class="${mClass(c.pct)}">${pctTxt(c.pct)} margin</span></span>`}
        ${tier === "trolley" && shelfC ? `<span class="nudge">Best value: ${gbp(shelfC.cost / shelfC.plants - c.cost / c.plants)} less a plant, +${Math.round((c.pct - shelfC.pct) * 1000) / 10} pts margin</span>` : ""}
        ${n ? `<div class="stepper"><button data-act="dec" data-tier="${tier}" aria-label="One fewer ${tier}">−</button><span class="n">${n}<small>${tier}${n > 1 ? (tier === "shelf" ? "s" : "s") : ""}</small></span><button data-act="inc" data-tier="${tier}" aria-label="One more ${tier}">+</button></div>`
          : `<button class="add-btn" data-act="inc" data-tier="${tier}">Add a ${tier}</button>`}
      </div>`;
    }).join("");
  }

  function retailHTML(d) {
    const it = d.items[0], l = line(d.code), lp = labelPrice(d, it);
    const best = tierCalc(d, d.items[0].shelf ? "shelf" : "trolley");
    const exVat = lp / VAT, cash = exVat - (d.items[0].shelf ? it.shelf.price : it.trolley.price);
    if (retailHTML.editing === d.code) {
      return `<span class="lbl">Your label price</span><span><input type="number" inputmode="decimal" step="0.01" min="0" data-own value="${lp.toFixed(2)}" aria-label="Your label price"></span><button class="edit" data-act="own-done">Done</button>
        <span class="mg">RRP is ${gbp(it.rrp)}. Margin updates as you type.</span>`;
    }
    return `<span class="lbl">${l.own ? "Your price" : "Label price (RRP)"}</span><span class="val">${gbp(lp)}</span>
      <button class="edit" data-act="own">${l.own ? "Change" : "Use my own price"}</button>
      <span class="mg">At ${gbp(lp)} you make <b>${gbp(cash)}</b> a plant after VAT: <span class="${mClass(best.pct)}">${pctTxt(best.pct)}</span> on the ${d.items[0].shelf ? "shelf" : "trolley"} price${l.own ? ` · <button class="link" data-act="own-reset">Back to RRP</button>` : ""}</span>`;
  }

  function refreshCard(code) {
    const card = $(`.card[data-code="${code}"]`); if (!card) return;
    const d = DEALS[code];
    $("[data-tiers]", card).innerHTML = tiersHTML(d);
    const r = $("[data-retail]", card); if (r) r.innerHTML = retailHTML(d);
    $("[data-labelrow]", card).innerHTML = labelRowHTML(d);
    const i = $$(".card").indexOf(card), sb = $$("#strip button")[i];
    if (sb) { const has = line(code).shelf || line(code).trolley; const dot = $(".in", sb); if (has && !dot) sb.insertAdjacentHTML("beforeend", '<span class="in"></span>'); if (!has && dot) dot.remove(); }
    renderBar(true);
  }

  function setQty(code, tier, delta) {
    const l = Object.assign({ shelf: 0, trolley: 0 }, S.lines[code]);
    l[tier] = Math.max(0, (l[tier] || 0) + delta);
    if (!l.shelf && !l.trolley && !l.own) delete S.lines[code]; else S.lines[code] = l;
    save();
    if (delta > 0) { bumpBar(); if (l[tier] === 1) toast(`Added a ${tier} of ${DEALS[code].code}`); }
  }
  // Taking the last shelf/trolley off a deal removes it from the order, so ask first.
  async function stepDown(code, tier) {
    const l = line(code), other = tier === "shelf" ? "trolley" : "shelf";
    if ((l[tier] || 0) === 1 && !(l[other] || 0)) { if (!(await askRemove(code))) return false; }
    setQty(code, tier, -1); if (!hasQty(S.lines[code]) && S.lines[code]) { delete S.lines[code].lab; save(); }
    return true;
  }
  function askRemove(code) {
    const d = DEALS[code];
    return confirmSheet(`Remove ${esc(d.code)} from your order?`, `${esc(d.title)} will come off your order. You can add it again at any time from ${esc(secById(d.section).title)}.`, "Yes, remove it");
  }

  async function onCardClick(e) {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const card = b.closest(".card"); const code = card.dataset.code; const act = b.dataset.act;
    if (act === "inc") setQty(code, b.dataset.tier, 1);
    else if (act === "dec") { if (!(await stepDown(code, b.dataset.tier))) return; }
    else if (act === "lab") { const l = S.lines[code]; if (l) { const v = b.dataset.v === "1"; l.lab = v === S.labels ? undefined : v; save(); } }
    else if (act === "own") { retailHTML.editing = code; refreshCard(code); const inp = $("[data-own]", card); inp.focus(); inp.select(); return; }
    else if (act === "own-done") { retailHTML.editing = null; }
    else if (act === "own-reset") { const l = S.lines[code]; if (l) { delete l.own; if (!l.shelf && !l.trolley) delete S.lines[code]; } save(); }
    refreshCard(code);
  }
  function onCardChange(e) {
    const inp = e.target.closest("[data-own]"); if (!inp) return;
    const code = inp.closest(".card").dataset.code, v = parseFloat(inp.value);
    const l = Object.assign({ shelf: 0, trolley: 0 }, S.lines[code]);
    if (v > 0 && Math.abs(v - DEALS[code].items[0].rrp) > 0.001) l.own = Math.round(v * 100) / 100; else delete l.own;
    S.lines[code] = l; if (!l.shelf && !l.trolley && !l.own) delete S.lines[code];
    save(); retailHTML.editing = null; refreshCard(code);
  }
  document.addEventListener("input", e => {
    const inp = e.target.closest && e.target.closest("[data-own]"); if (!inp) return;
    const card = inp.closest(".card"), d = DEALS[card.dataset.code], v = parseFloat(inp.value);
    if (!(v > 0)) return;
    const price = d.items[0].shelf ? d.items[0].shelf.price : d.items[0].trolley.price, ex = v / VAT;
    $(".mg", card).innerHTML = `At ${gbp(v)} you make <b>${gbp(ex - price)}</b> a plant after VAT: <span class="${mClass((ex - price) / ex)}">${pctTxt((ex - price) / ex)}</span>`;
  });

  /* ---------- order ---------- */
  function order() {
    renderBar(false);
    const t = orderCalc();
    const groups = SECTIONS.map(s => ({ s, codes: t.codes.filter(c => DEALS[c].section === s.id) })).filter(g => g.codes.length);
    const linesHTML = groups.map(g => `<div class="ol-group">${esc(g.s.title)}</div>` + g.codes.map(c => {
      const d = DEALS[c], l = line(c), lc = lineCalc(c), shelfOK = !!d.items[0].shelf;
      return `<div class="ol" data-code="${c}">
        <a class="th" href="#deck/${d.section}/${c}">${pic(dealImg(d), d.items[0].name)}</a>
        <div class="nm"><a href="#deck/${d.section}/${c}"><b>${esc(d.title)}</b></a><span>${c} · ${int(lc.plants)} plants${l.own ? ` · your label price ${gbp(l.own)}` : ""} · <a href="#deck/${d.section}/${c}">view deal</a></span></div>
        <div class="amt">${gbp(lc.cost)}<span class="${mClass(lc.pct)}">${pctTxt(lc.pct)}</span></div>
        <div class="qtys">
          <div class="mini${shelfOK ? "" : " na"}"><button data-act="dec" data-tier="shelf" aria-label="Fewer shelves">−</button><span class="n">${shelfOK ? `${l.shelf || 0} shel${(l.shelf || 0) === 1 ? "f" : "ves"}` : "No shelf"}</span><button data-act="inc" data-tier="shelf" aria-label="More shelves">+</button></div>
          <div class="mini"><button data-act="dec" data-tier="trolley" aria-label="Fewer trolleys">−</button><span class="n">${l.trolley || 0} trolley${(l.trolley || 0) === 1 ? "" : "s"}</span><button data-act="inc" data-tier="trolley" aria-label="More trolleys">+</button></div>
          <button class="chip${labelsOn(c) ? " on" : ""}" data-act="lab" aria-pressed="${labelsOn(c)}">${labelsOn(c) ? "Labels: yes" : "Labels: no"}</button>
          <button class="link" data-act="remove">Remove</button>
        </div></div>`;
    }).join("")).join("");
    const n = t.deliveries;
    app.innerHTML = `<section class="screen no-bar">${topbar("Your order", esc(CUST.name), "#contents")}
      <div class="order">
        <div>
          <div class="panel"><h2>Deals</h2>${(st => st.left ? `<div class="unseen-note"><span>You haven't looked at <b>${st.left} of ${st.total}</b> deals yet. Have a look before you confirm?</span><a class="btn" href="#deck/${firstUnseen().section}/${firstUnseen().code}">Show me</a></div>` : "")(seenStats())}
            ${t.lines ? linesHTML : `<p class="hint">Nothing added yet.</p><a class="btn" href="#contents">Browse the deals</a>`}
          </div>
          <div class="panel"><h2>Delivery weeks</h2><p class="hint">Tick every week you'd like this same order delivered. Order by the Thursday before.</p>
            <div class="weeks">${WEEKS.map(w => `<button class="week${S.weeks.includes(w.wk) ? " on" : ""}" data-wk="${w.wk}"><b>WK ${w.wk}</b><span>w/c ${w.wc}</span><span>order by ${w.by}</span></button>`).join("")}</div>
            <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="chip" data-weeks="all">Every week</button><button class="chip" data-weeks="alt">Every other week</button><button class="chip" data-weeks="none">Clear</button></div>
          </div>
          <div class="panel"><h2>Price labels</h2><p class="hint">Your usual choice, used for every deal. 10p a label, one per plant, printed with the RRP or your own price. Switch single deals above.</p>
            <div class="seg"><button data-labels="1" class="${S.labels ? "on" : ""}">Labels on all deals</button><button data-labels="0" class="${S.labels ? "" : "on"}">No labels</button></div>
          </div>
          <div class="panel"><h2>Your details</h2>
            <label class="field"><span>Your name</span><input data-f="name" value="${esc(S.details.name || "")}" autocomplete="name"></label>
            <label class="field"><span>Email for your copy</span><input data-f="email" type="email" value="${esc(S.details.email || "")}" autocomplete="email"></label>
            <label class="field"><span>Notes for the team</span><textarea data-f="notes">${esc(S.details.notes || "")}</textarea></label>
            <label class="field"><span>Plant requests: anything you'd like that isn't here?</span><textarea data-f="requests">${esc(S.details.requests || "")}</textarea></label>
          </div>
        </div>
        <div class="sticky-side"><div class="panel"><h2>Summary</h2>
          <div class="kpis"><div class="kpi"><b>${gbp(t.cash)}</b><span>Your profit per delivery, after VAT${t.labelled ? " and labels" : ""}</span></div><div class="kpi"><b>${pctTxt(t.pct)}</b><span>Margin at your label prices</span></div></div>
          <table class="totals">
            <tr><td>Sells for (at label prices)</td><td>${gbp(t.retail)}</td></tr>
            <tr class="sep"><td>${int(t.plants)} plants</td><td>${gbp(t.cost)}</td></tr>
            ${t.labelled ? `<tr><td>Labels (${int(t.labelled)} × 10p)</td><td>${gbp(t.labels)}</td></tr>` : ""}
            <tr class="big"><td>Per delivery ex VAT</td><td>${gbp(t.goodsEx)}</td></tr>
            <tr class="muted"><td>VAT 20% · inc VAT ${gbp(t.inc)}</td><td>${gbp(t.vat)}</td></tr>
            ${n > 1 ? `<tr class="muted"><td>${n} deliveries across the season: ${gbp(t.cash * n)} profit</td><td>${gbp(t.goodsEx * n)}</td></tr>` : ""}
          </table>
          <button class="btn leaf" id="confirm" style="width:100%;margin-top:16px" ${t.lines && S.weeks.length ? "" : "disabled"}>Confirm order</button>
          <p class="hint" style="margin-top:10px;text-align:center">${!t.lines ? "Add at least one deal." : !S.weeks.length ? "Pick at least one delivery week." : "Nothing is sent: this is a demonstration."}</p>
        </div></div>
      </div></section>`;
    $(".order").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const ol = b.closest(".ol");
      if (ol) {
        const c = ol.dataset.code, act = b.dataset.act;
        (async () => {
          if (act === "remove") { if (!(await askRemove(c))) return; delete S.lines[c]; save(); toast(`${c} removed`); }
          else if (act === "dec") { if (!(await stepDown(c, b.dataset.tier))) return; }
          else if (act === "inc") setQty(c, b.dataset.tier, 1);
          else if (act === "lab") { const l = S.lines[c]; const v = !labelsOn(c); l.lab = v === S.labels ? undefined : v; save(); }
          else return;
          rerender();
        })();
        return;
      }
      if (b.dataset.wk) { const w = +b.dataset.wk; S.weeks = S.weeks.includes(w) ? S.weeks.filter(x => x !== w) : S.weeks.concat(w).sort((a, b) => a - b); save(); return rerender(); }
      if (b.dataset.weeks) { S.weeks = b.dataset.weeks === "all" ? WEEKS.map(w => w.wk) : b.dataset.weeks === "alt" ? WEEKS.filter((_, i) => i % 2 === 0).map(w => w.wk) : []; save(); return rerender(); }
      if (b.dataset.labels) { S.labels = b.dataset.labels === "1"; Object.values(S.lines).forEach(l => delete l.lab); save(); return rerender(); }
      if (b.id === "confirm") { S.ref = "CN27-" + custId.slice(0, 3).toUpperCase() + "-" + String(Date.now()).slice(-5); S.confirmedAt = new Date().toISOString(); save(); go("#done"); }
    });
    $$("[data-f]").forEach(f => f.oninput = () => { S.details[f.dataset.f] = f.value; save(); });
  }
  function rerender() { const y = window.scrollY; route(); window.scrollTo(0, y); }

  function orderText() {
    const t = orderCalc();
    const rows = t.codes.map(c => { const d = DEALS[c], l = line(c), lc = lineCalc(c); return `${c}  ${d.title}  ${l.shelf ? l.shelf + " shelf " : ""}${l.trolley ? l.trolley + " trolley " : ""}(${lc.plants} plants)  ${gbp(lc.cost)}${l.own ? "  label " + gbp(l.own) : ""}`; });
    return [`Craigmarloch Spring Fayre 2027 – order ${S.ref || ""}`, `Customer: ${CUST.name}${S.details.name ? " (" + S.details.name + ")" : ""}`, "",
      ...rows, "", `Delivery weeks: ${S.weeks.map(w => "WK " + w).join(", ")}`, `Labels: ${t.labelled ? int(t.labelled) + " at 10p each" : "none"}`,
      `Per delivery: ${gbp(t.goodsEx)} ex VAT / ${gbp(t.inc)} inc VAT`, `Season (${t.deliveries} deliveries): ${gbp(t.goodsEx * t.deliveries)} ex VAT`,
      S.details.notes ? "\nNotes: " + S.details.notes : "", S.details.requests ? "Plant requests: " + S.details.requests : "",
      "", "(Demonstration only – this order has not been sent.)"].join("\n");
  }

  function done() {
    renderBar(false);
    const t = orderCalc();
    if (!S.ref || !t.lines) return go("#order");
    const mail = `mailto:${encodeURIComponent(S.details.email || "")}?subject=${encodeURIComponent("Spring Fayre 2027 order " + S.ref)}&body=${encodeURIComponent(orderText())}`;
    app.innerHTML = `<section class="screen no-bar">${topbar("Order summary", esc(CUST.name), "#order")}
      <div class="done">
        <div class="tick">${ICON.tick}</div>
        <h1>Thank you, ${esc(S.details.name || CUST.short || CUST.name)}</h1>
        <p class="ref">Order reference <b>${S.ref}</b> · ${t.deliveries} deliver${t.deliveries === 1 ? "y" : "ies"} · about <b>${gbp(t.cash * t.deliveries)} profit</b> for your garden centre this season</p>
        <div class="demo-banner no-print">This is a demonstration. Nothing has been sent to Craigmarloch. In the real version, ${esc(MY_CONTACT.name)} would get this order straight away and confirm it with you.</div>
        <table class="sumtable"><thead><tr><th>Deal</th><th>Description</th><th class="r">Shelf</th><th class="r">Trolley</th><th class="r">Plants</th><th class="r">Value</th><th class="r">Margin</th></tr></thead>
          <tbody>${t.codes.map(c => { const d = DEALS[c], l = line(c), lc = lineCalc(c); return `<tr><td>${c}</td><td>${esc(d.title)}${l.own ? `<br><small>Label price ${gbp(l.own)}</small>` : ""}</td><td class="r">${l.shelf || ""}</td><td class="r">${l.trolley || ""}</td><td class="r">${int(lc.plants)}</td><td class="r">${gbp(lc.cost)}</td><td class="r">${pctTxt(lc.pct)}</td></tr>`; }).join("")}</tbody></table>
        <table class="totals" style="margin-top:16px;max-width:420px;margin-left:auto">
          ${t.labelled ? `<tr><td>Labels (${int(t.labelled)})</td><td>${gbp(t.labels)}</td></tr>` : ""}
          <tr><td>Per delivery ex VAT</td><td>${gbp(t.goodsEx)}</td></tr><tr><td>Per delivery inc VAT</td><td>${gbp(t.inc)}</td></tr>
          <tr class="big"><td>Season ex VAT</td><td>${gbp(t.goodsEx * t.deliveries)}</td></tr>
          <tr class="muted"><td>Sells for, across the season</td><td>${gbp(t.retail * t.deliveries)}</td></tr></table>
        <p><b>Delivery weeks:</b> ${S.weeks.map(w => { const W = WEEKS.find(x => x.wk === w); return `WK ${w} (w/c ${W.wc})`; }).join(", ")}</p>
        ${S.details.notes ? `<p><b>Notes:</b> ${esc(S.details.notes)}</p>` : ""}${S.details.requests ? `<p><b>Plant requests:</b> ${esc(S.details.requests)}</p>` : ""}
        <div class="actions no-print">
          <button class="btn" onclick="window.print()">Print or save as PDF</button>
          <a class="btn secondary" href="${mail}">Email a copy</a>
          <button class="btn ghost" id="newOrder">Start a new order</button>
        </div>
      </div></section>`;
    $("#newOrder").onclick = () => { if (confirm("Clear this order and start again?")) { S = { lines: {}, weeks: [], labels: true, details: {} }; save(); go("#welcome"); } };
  }

  /* ---------- QR sheet for displays ---------- */
  function qr() {
    renderBar(false);
    const base = location.origin + location.pathname + (custId !== "caulders" ? "?customer=" + encodeURIComponent(custId) : "");
    app.innerHTML = `<section class="screen no-bar">${topbar("QR codes for displays", "Print and put one on each display. Scanning opens that deal on the iPad.", "#contents")}
      <div class="no-print" style="text-align:center;margin:16px"><button class="btn" onclick="window.print()">Print</button></div>
      <div class="qr-grid" id="qrs">${Object.values(DEALS).map(d => `<div class="qr-card"><span class="code">${d.code}</span><div data-qr="${esc(base + "#deal=" + d.code)}"></div><b>${esc(d.title)}</b><span>${esc(secById(d.section).title)}</span></div>`).join("")}</div></section>`;
    const draw = () => $$("[data-qr]").forEach(el => { const q = window.qrcode(0, "M"); q.addData(el.dataset.qr); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); });
    if (window.qrcode) draw();
    else { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"; s.onload = draw; s.onerror = () => toast("Couldn't load the QR generator"); document.head.appendChild(s); }
  }

  function credits() {
    renderBar(false);
    const used = Object.entries(IMG).filter(([, v]) => v);
    app.innerHTML = `<section class="screen no-bar">${topbar("Photo credits", "Placeholder photos from Wikimedia Commons", "#contents")}
      <div class="credits"><p>The plant photos in this mockup are placeholders from Wikimedia Commons, used under their licences. Craigmarloch's own licensed photos would replace them in the real catalogue. Nursery photos © Craigmarloch Nurseries.</p>
      <ul>${used.map(([k, v]) => `<li><a href="${esc(v.page)}" target="_blank" rel="noopener">${esc(v.title.replace(/^File:/, ""))}</a>: ${esc(v.credit || "unknown")} (${esc(v.license || "see page")})</li>`).join("")}</ul></div></section>`;
  }

  /* ---------- router ---------- */
  function route() {
    document.onkeydown = null; window.onresize = null;
    const h = decodeURIComponent(location.hash.slice(1));
    const dm = h.match(/^deal=([A-Za-z]+\d+)/);
    if (dm) { const d = DEALS[dm[1].toUpperCase()]; if (d) { history.replaceState(null, "", location.pathname + location.search + "#deck/" + d.section + "/" + d.code); return deck(d.section, d.code); } }
    const parts = h.split("/");
    switch (parts[0]) {
      case "": case "welcome": return welcome();
      case "intro": return intro();
      case "contents": return contents();
      case "deck": return deck(parts[1], parts[2]);
      case "order": return order();
      case "done": return done();
      case "qr": return qr();
      case "credits": return credits();
      default: return contents();
    }
  }
  window.addEventListener("hashchange", () => { route(); if (!location.hash.startsWith("#deck")) window.scrollTo(0, 0); });
  route();
})();
