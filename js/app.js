/* Green Byte — Logica Applicativa (Vanilla JS ES6+, Zero dipendenze) */
(() => {
  "use strict";

  const STORAGE_KEY = "greenbyte_prefs_v1";
  const BASELINE = { weightKb: 180, co2PerVisit: 1.20 };
  const ADEME = {
    carGPerKm: 200,
    tgvGPerKm: 2,
    flightKgRoundTrip: 340,
    bottleG: 160,
    espressoG: 35,
  };

  const PROFILES = {
    sobrio:    { total: 65,  hw: 50,  hwPct: 77, use: 15,  usePct: 23, car: 394,  flight: 0.26, bottle: 542 },
    medio:     { total: 157, hw: 107, hwPct: 68, use: 50,  usePct: 32, car: 952,  flight: 0.63, bottle: 1308 },
    intensivo: { total: 584, hw: 295, hwPct: 51, use: 289, usePct: 49, car: 3539, flight: 2.34, bottle: 4867 }
  };

  let state = {
    lang: "it",
    sites: [],
    filtered: [],
    filterCountry: "ALL",
    filterCategory: "ALL",
    selectedSiteId: "elysee-fr",
    scaleTraffic: 18500000,
    participants: 3,
    transport: 30,
    activeDrawer: null,
    roomCityId: "roma",
    roomCityEdited: false,
    roomSender: "libero",
    roomReceiver: "gmail",
    roomContent: "photo",
    roomNetwork: 1,
    activeTab: "home",
    heatZone: "0"

  };

  const ROOM_CITIES = [
    { id: "roma", it: "Roma", fr: "Rome", en: "Rome", x: 572, y: 205, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 480 },
    { id: "milano", it: "Milano", fr: "Milan", en: "Milan", x: 552, y: 175, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 25 },
    { id: "torino", it: "Torino", fr: "Turin", en: "Turin", x: 536, y: 178, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 140 },
    { id: "napoli", it: "Napoli", fr: "Naples", en: "Naples", x: 584, y: 218, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 660 },
    { id: "paris", it: "Parigi", fr: "Paris", en: "Paris", x: 500, y: 142, ixp: "France-IX Paris", ixpX: 500, ixpY: 142, ixpKm: 20 },
    { id: "lyon", it: "Lione", fr: "Lyon", en: "Lyon", x: 515, y: 165, ixp: "France-IX Paris", ixpX: 500, ixpY: 142, ixpKm: 400 },
    { id: "marseille", it: "Marsiglia", fr: "Marseille", en: "Marseille", x: 520, y: 185, ixp: "France-IX Paris", ixpX: 500, ixpY: 142, ixpKm: 660 },
    { id: "zurich", it: "Zurigo", fr: "Zurich", en: "Zurich", x: 542, y: 158, ixp: "SwissIX Zurich", ixpX: 542, ixpY: 158, ixpKm: 15 },
    { id: "bruxelles", it: "Bruxelles", fr: "Bruxelles", en: "Brussels", x: 512, y: 124, ixp: "BNIX Bruxelles", ixpX: 512, ixpY: 124, ixpKm: 20 },
    { id: "madrid", it: "Madrid", fr: "Madrid", en: "Madrid", x: 468, y: 202, ixp: "ESPANIX Madrid", ixpX: 468, ixpY: 202, ixpKm: 20 },
    { id: "berlin", it: "Berlino", fr: "Berlin", en: "Berlin", x: 575, y: 122, ixp: "DE-CIX Frankfurt", ixpX: 548, ixpY: 138, ixpKm: 420 },
    { id: "london", it: "Londra", fr: "Londres", en: "London", x: 448, y: 108, ixp: "LINX London", ixpX: 448, ixpY: 108, ixpKm: 20 },
    { id: "como", it: "Como", fr: "Côme", en: "Como", x: 551, y: 170, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 45 },
    { id: "cosenza", it: "Cosenza", fr: "Cosenza", en: "Cosenza", x: 590, y: 226, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 910 },
    { id: "catanzaro", it: "Catanzaro", fr: "Catanzaro", en: "Catanzaro", x: 592, y: 231, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 970 },
    { id: "pavia", it: "Pavia", fr: "Pavie", en: "Pavia", x: 550, y: 179, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 40 },
    { id: "piacenza", it: "Piacenza", fr: "Plaisance", en: "Piacenza", x: 558, y: 181, ixp: "MIX Milano", ixpX: 552, ixpY: 175, ixpKm: 70 },

  ];

  const ROOM_PROVIDERS = {
    gmail:     { name: "Gmail (Google)", group: "usa", region: "USA", hub: "Data Center USA (Virginia)", x: 175, y: 145, kmFromEu: 6800, dcFactor: 1.25, overhead: 1.15, closed: false, local: false },
    outlook:   { name: "Outlook / Hotmail", group: "usa", region: "USA", hub: "Data Center USA (East Coast)", x: 185, y: 132, kmFromEu: 6600, dcFactor: 1.25, overhead: 1.15, closed: false, local: false },
    yahoo:     { name: "Yahoo Mail", group: "usa", region: "USA", hub: "Data Center USA (East)", x: 165, y: 155, kmFromEu: 6900, dcFactor: 1.3, overhead: 1.15, closed: false, local: false },
    orange:    { name: "Orange / Laposte (FR)", group: "eu", region: "EU", hub: "Data Center Francia", x: 502, y: 146, kmFromEu: 350, dcFactor: 0.72, overhead: 1.1, closed: false, local: false },
    libero:    { name: "Libero / Aruba (IT)", group: "eu", region: "EU", hub: "Data Center Italia", x: 558, y: 182, kmFromEu: 380, dcFactor: 0.95, overhead: 1.1, closed: false, local: false },
    proton:    { name: "Proton Mail (CH)", group: "eu", region: "EU", hub: "Data Center Svizzera", x: 542, y: 158, kmFromEu: 420, dcFactor: 0.65, overhead: 1.15, closed: false, local: false },
    meta:      { name: "WhatsApp / Instagram (Meta)", group: "social", region: "USA", hub: "Server Meta (USA)", x: 170, y: 140, kmFromEu: 6850, dcFactor: 1.3, overhead: 1.35, closed: true, local: false },
    telegram:  { name: "Telegram", group: "social", region: "EU", hub: "Server Telegram (UE / Cloud)", x: 522, y: 122, kmFromEu: 750, dcFactor: 0.95, overhead: 1.25, closed: true, local: false },
    tiktok:    { name: "TikTok", group: "social", region: "USA", hub: "Server TikTok (USA / Global)", x: 155, y: 148, kmFromEu: 7400, dcFactor: 1.35, overhead: 1.45, closed: true, local: false },
    local:     { name: "local", group: "local", region: "LOCAL", hub: "Bluetooth / Wi-Fi Direct", x: 0, y: 0, kmFromEu: 0, dcFactor: 0.02, overhead: 1.0, closed: true, local: true }
  };

  const ROOM_CONTENT_MB = { text: 0.01, photo: 2.0, video: 15.0 };

  const $ = (id) => document.getElementById(id);

  let simInitialized = false;
  let roomInitialized = false;
  let heatInitialized = false;

  function mountTemplate(sectionId, tplId) {
    const sec = $(sectionId);
    const tpl = $(tplId);
    if (sec && tpl) sec.appendChild(tpl.content.cloneNode(true));
  }

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") Object.assign(state, saved);
    } catch (_) { /* ignore */ }
    if (!PROFILES[state.profile]) state.profile = "medio";
  }

  function savePrefs() {
    try {
      const toSave = {
        lang: state.lang,
        participants: state.participants,
        transport: state.transport,
        profile: state.profile
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (_) { /* ignore */ }
  }

  function t(key, vars = {}) {
    const dict = window.GB_I18N[state.lang] || window.GB_I18N.it;
    let str = dict[key] || key;
    for (const [k, v] of Object.entries(vars)) str = str.replace(`{${k}}`, v);
    return str;
  }

  function fmtNum(n, dec = 0) {
    const locale = state.lang === "fr" ? "fr-FR" : state.lang === "en" ? "en-GB" : "it-IT";
    return Number(n).toLocaleString(locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function fmtCompact(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".0", "") + "M";
    if (n >= 1e3) return Math.round(n / 1e3) + "k";
    return String(n);
  }

  function catLabel(cat) {
    const map = { parliaments: "catParliaments", public_services: "catServices", social: "catSocial", civic_tech: "catCivic" };
    return t(map[cat] || cat);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const label = t(el.getAttribute("data-i18n-title"));
      el.title = label;
      el.setAttribute("aria-label", label);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    if (state.activeDrawer) openDrawer(state.activeDrawer);

    renderTable();
    renderScale();
    
    if(simInitialized) {
      renderSimulator();
    }

    if (roomInitialized) {
      populateRoomSelects();
      renderRoom();
    }

    if (heatInitialized) {
      renderHeat();
    }

    updateShareBar();
  }

  function applyFilters() {
    state.filtered = state.sites.filter((s) =>
      (state.filterCountry === "ALL" || s.country === state.filterCountry) &&
      (state.filterCategory === "ALL" || s.category === state.filterCategory)
    );
    renderTable();
  }

  function renderTable() {
    const tbody = $("sites-tbody");
    if (!tbody) return;
    tbody.innerHTML = state.filtered.map((s) => `
      <tr>
        <td data-label="${t("thSite")}">
          <div class="site-cell">
            <button type="button" class="site-select-btn" data-id="${s.id}">${s.name}</button>
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="site-ext-link" title="${t("visitSite", { name: s.name })}" aria-label="${t("visitSite", { name: s.name })}">
              <svg class="ic" aria-hidden="true"><use href="#ic-ext"/></svg>
            </a>
          </div>
        </td>
        <td data-label="${t("thCategory")}">${catLabel(s.category)}</td>
        <td data-label="${t("thWeight")}" class="num">${fmtNum(s.page_weight_kb)}</td>
        <td data-label="${t("thTech")}" class="num">${s.requests} / ${s.dom_nodes}</td>
        <td data-label="${t("thEco")}" class="center"><span class="nutri nutri-${s.grade}" data-g="${s.grade}" title="EcoIndex ${s.ecoindex}/100" aria-label="EcoIndex ${s.grade} (${s.ecoindex}/100)"></span></td>
        <td data-label="${t("thCo2")}" class="num">${fmtNum(s.gco2e_per_visit, 2)}</td>
        <td data-label="${t("thTraffic")}" class="num">${fmtCompact(s.annual_visits)}</td>
      </tr>`).join("");
  }

  function populateScaleSelect() {
    const sel = $("scale-site");
    sel.innerHTML = state.sites.map((s) => `<option value="${s.id}">${s.name} (${s.grade})</option>`).join("");
    if (state.sites.length) {
      const exists = state.sites.some((s) => s.id === state.selectedSiteId);
      const site = exists ? state.sites.find((s) => s.id === state.selectedSiteId) : state.sites[0];
      sel.value = site.id;
      state.selectedSiteId = site.id;
      state.scaleTraffic = site.annual_visits;
      $("scale-traffic").value = Math.min(500000000, Math.max(100000, site.annual_visits));
    }
  }

  function renderScale() {
    const site = state.sites.find((s) => s.id === state.selectedSiteId);
    if (!site) return;

    const visits = state.scaleTraffic;
    $("scale-traffic-val").textContent = fmtCompact(visits);

    const src = state.lang === "fr" ? site.traffic_source_fr : site.traffic_source_it;
    $("scale-source").textContent = `${t("sourcePrefix")} ${src}`;

    const curTon = (site.gco2e_per_visit * visits) / 1e6;
    const curTb = (site.page_weight_kb * visits) / 1e9;

    // Colore vignetta + Nutri-Score Stato attuale
    $("scale-cur-box").className = `metric-box grade-box-${site.grade}`;
    const curNutri = $("scale-cur-nutri");
    curNutri.className = `nutri nutri-${site.grade}`;
    curNutri.dataset.g = site.grade;
    curNutri.title = `EcoIndex ${site.ecoindex}/100`;

    const curCo2El = $("scale-cur-co2");
    curCo2El.textContent = t("perYearTon", { t: fmtNum(curTon, 1) });
    curCo2El.className = `metric-big grade-text-${site.grade}`;

    $("scale-cur-data").textContent = t("perYearTb", { tb: fmtNum(curTb, 1) });
    $("scale-cur-visit").textContent = t("visitSpec", { kb: fmtNum(site.page_weight_kb), g: fmtNum(site.gco2e_per_visit, 2) });

    const targetCo2 = Math.min(site.gco2e_per_visit, BASELINE.co2PerVisit);
    const targetKb = Math.min(site.page_weight_kb, BASELINE.weightKb);
    const isOptimal = (site.gco2e_per_visit <= BASELINE.co2PerVisit) && (site.page_weight_kb <= BASELINE.weightKb);

    const optTon = (targetCo2 * visits) / 1e6;
    const optTb = (targetKb * visits) / 1e9;
    $("scale-opt-co2").textContent = t("perYearTon", { t: fmtNum(optTon, 1) });
    $("scale-opt-data").textContent = t("perYearTb", { tb: fmtNum(optTb, 1) });
    $("scale-opt-visit").textContent = isOptimal
      ? t("alreadyOptimalSpec")
      : t("visitSpec", { kb: fmtNum(targetKb), g: fmtNum(targetCo2, 2) });

    const curG = site.gco2e_per_visit * visits;
    const optG = targetCo2 * visits;
    const gradeCls = `grade-text-${site.grade}`;

    [
      ["eq-car-cur", curG / ADEME.carGPerKm],
      ["eq-flight-cur", (curG / 1000) / ADEME.flightKgRoundTrip],
      ["eq-bottle-cur", curG / ADEME.bottleG]
    ].forEach(([id, val]) => {
      const el = $(id);
      el.textContent = fmtNum(val, 0);
      el.className = gradeCls;
    });

    $("eq-car-opt").textContent = fmtNum(optG / ADEME.carGPerKm, 0);
    $("eq-flight-opt").textContent = fmtNum((optG / 1000) / ADEME.flightKgRoundTrip, 0);
    $("eq-bottle-opt").textContent = fmtNum(optG / ADEME.bottleG, 0);

    const deltaCo2 = Math.max(0, site.gco2e_per_visit - targetCo2);
    const deltaKb = Math.max(0, site.page_weight_kb - targetKb);

    if (deltaCo2 === 0 && deltaKb === 0) {
      $("scale-co2-saved").textContent = "0 t CO₂e";
      $("scale-data-saved").textContent = "0 TB";
      $("scale-pct-saved").textContent = t("alreadyClassA");
      $("eq-car").textContent = "0";
      $("eq-flight").textContent = "0";
      $("eq-bottle").textContent = "0";
      return;
    }

    const totalSavedG = deltaCo2 * visits;
    const pctCo2 = site.gco2e_per_visit > 0 ? Math.round((deltaCo2 / site.gco2e_per_visit) * 100) : 0;
    const pctData = site.page_weight_kb > 0 ? Math.round((deltaKb / site.page_weight_kb) * 100) : 0;

    $("scale-co2-saved").textContent = t("co2SavedVal", { t: fmtNum(totalSavedG / 1e6, 1) });
    $("scale-data-saved").textContent = t("dataSavedVal", { tb: fmtNum((deltaKb * visits) / 1e9, 1) });
    $("scale-pct-saved").textContent = t("pctReduction", { co2: pctCo2, data: pctData });

    $("eq-car").textContent = fmtNum(totalSavedG / ADEME.carGPerKm, 0);
    $("eq-flight").textContent = fmtNum((totalSavedG / 1000) / ADEME.flightKgRoundTrip, 0);
    $("eq-bottle").textContent = fmtNum(totalSavedG / ADEME.bottleG, 0);

    updateShareBar();
  }

  function bindSimulatorEvents() {
    const simInputs = [
      ["in-participants", "participants"],
      ["in-transport", "transport"]
    ];
    simInputs.forEach(([id, key]) => {
      const el = $(id);
      if (!el) return;
      el.value = state[key];
      el.addEventListener("input", (e) => {
        state[key] = Number(e.target.value);
        savePrefs();
        renderSimulator();
      });
    });

    document.querySelectorAll('input[name="usage-profile"]').forEach((radio) => {
      radio.checked = radio.value === state.profile;
      radio.addEventListener("change", (e) => {
        if (!e.target.checked) return;
        state.profile = e.target.value;
        savePrefs();
        renderSimulator();
      });
    });
  }

  function renderSimulator() {
    if (!$("bars-container")) return;
    const n = state.participants;
    const tr = state.transport;

    $("val-participants").textContent = n;

    // 2A: Confronto singola riunione
    const audioG = 6.7 * n;
    const videoG = 18.3 * n;
    const sdG = 19.7 * n;
    const hdG = 48.3 * n;
    const barG = (ADEME.espressoG + tr) * n;

    const rows = [
      { label: t("barAudio"), val: audioG, cls: "bar-audio" },
      { label: t("barVideo"), val: videoG, cls: "bar-video" },
      { label: t("barSd"), val: sdG, cls: "bar-sd" },
      { label: t("barHd"), val: hdG, cls: "bar-hd" },
      { label: t("barCafe"), val: barG, cls: "bar-bar" }
    ];
    const maxVal = Math.max(...rows.map((r) => r.val), 1);

    $("bars-container").innerHTML = rows.map((r) => {
      const pct = Math.max(3, Math.round((r.val / maxVal) * 100));
      return `
        <div class="bar-row">
          <span>${r.label}</span>
          <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${pct}%"></div></div>
          <strong class="num">${fmtNum(r.val, 0)} gCO₂e</strong>
        </div>`;
    }).join("");

    const pedKey = tr <= 30 ? "pedagogyLow" : "pedagogyCar";
    $("bar-pedagogy").textContent = t(pedKey, {
      n,
      bar: fmtNum(barG, 0),
      hd: fmtNum(hdG, 0),
      audio: fmtNum(audioG, 0),
      ratio: Math.round(barG / Math.max(audioG, 1))
    });

    // 2B: Profilo tipo selezionato
    const p = PROFILES[state.profile] || PROFILES.medio;
    document.querySelectorAll(".profile-card").forEach((card) => {
      const isAct = card.dataset.profile === state.profile;
      card.classList.toggle("active", isAct);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = isAct;
    });

    $("prof-hw-pct").textContent = `${p.hwPct}%`;
    $("prof-use-pct").textContent = `${p.usePct}%`;

    $("daily-stacked").innerHTML = `
      <div class="stacked-seg bar-hd" style="width:${p.hwPct}%"></div>
      <div class="stacked-seg bar-video" style="width:${p.usePct}%"></div>`;

    $("daily-breakdown").innerHTML = [
      { label: `${t("brkDevices")} (${p.hwPct}%)`, val: p.hw, pct: p.hwPct, cls: "bar-hd" },
      { label: `${t("brkDailyUses")} (${p.usePct}%)`, val: p.use, pct: p.usePct, cls: "bar-video" }
    ].map((r) => `
      <div class="bar-row">
        <span>${r.label}</span>
        <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${r.pct}%"></div></div>
        <strong class="num">${fmtNum(r.val, 0)} kg</strong>
      </div>`).join("");

    $("tot-kg").textContent = fmtNum(p.total, 0);
    $("tot-car").textContent = fmtNum(p.car, 0);
    $("tot-flight").textContent = fmtNum(p.flight, 2);
    $("tot-bottle").textContent = fmtNum(p.bottle, 0);

    updateShareBar();
  }

  function bindRoomEvents(){
    // Eventi Sezione 3: Il Paradosso della Stanza
    const roomCityEl = $("room-city");
    if (roomCityEl) {
      roomCityEl.addEventListener("change", (e) => {
        state.roomCityId = e.target.value;
        state.roomCityEdited = true;
        renderRoom(true);
      });
    }

    const syncProviders = (changedSide) => {
      const sVal = $("room-sender").value;
      const rVal = $("room-receiver").value;
      const changedVal = changedSide === "sender" ? sVal : rVal;
      const prov = ROOM_PROVIDERS[changedVal];

      if (prov && prov.closed) {
        $("room-sender").value = changedVal;
        $("room-receiver").value = changedVal;
      } else {
        // Se l'altro lato era su un sistema chiuso/locale, portalo su un provider interoperabile
        const otherEl = $(changedSide === "sender" ? "room-receiver" : "room-sender");
        if (ROOM_PROVIDERS[otherEl.value]?.closed) {
          otherEl.value = changedSide === "sender" ? "gmail" : "libero";
        }
      }
      state.roomSender = $("room-sender").value;
      state.roomReceiver = $("room-receiver").value;
      renderRoom(true);
    };

    if ($("room-sender")) $("room-sender").addEventListener("change", () => syncProviders("sender"));
    if ($("room-receiver")) $("room-receiver").addEventListener("change", () => syncProviders("receiver"));

    document.querySelectorAll("#room-content-group .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#room-content-group .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.roomContent = btn.dataset.val;
        renderRoom(true);
      });
    });

    document.querySelectorAll("#room-network-group .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#room-network-group .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.roomNetwork = Number(btn.dataset.val);
        renderRoom(true);
      });
    });
  }

  function populateRoomSelects() {
    const citySel = $("room-city");
    if (citySel) {
      const sortedCities = [...ROOM_CITIES].sort((a, b) =>
        (a[state.lang] || a.it).localeCompare(b[state.lang] || b.it, state.lang)
      );
      citySel.innerHTML = sortedCities
        .map((c) => `<option value="${c.id}">${c[state.lang] || c.it}</option>`)
        .join("");
      if (!state.roomCityEdited) {
        state.roomCityId = state.lang === "fr" ? "paris" : state.lang === "en" ? "london" : "roma";
      }
      citySel.value = state.roomCityId;
    }

    const groups = [
      { key: "usa", label: t("roomGrpUsa"), items: ["gmail", "outlook", "yahoo"] },
      { key: "eu", label: t("roomGrpEu"), items: ["orange", "libero", "proton"] },
      { key: "social", label: t("roomGrpSocial"), items: ["meta", "telegram", "tiktok"] },
      { key: "local", label: t("roomGrpLocal"), items: ["local"] }
    ];

    const html = groups.map((g) => {
      const opts = g.items.map((id) => {
        const label = id === "local" ? t("roomOptLocal") : ROOM_PROVIDERS[id].name;
        return `<option value="${id}">${label}</option>`;
      }).join("");
      return `<optgroup label="${g.label}">${opts}</optgroup>`;
    }).join("");

    ["room-sender", "room-receiver"].forEach((id, idx) => {
      const sel = $(id);
      if (!sel) return;
      sel.innerHTML = html;
      sel.value = idx === 0 ? state.roomSender : state.roomReceiver;
    });
  }

  function resolveRoomCity(cityId) {
    const found = ROOM_CITIES.find((c) => c.id === cityId) || ROOM_CITIES[0];
    return {
      name: found[state.lang] || found.it,
      ...found
    };
  }

  function renderRoom(retriggerAnim = false) {
    if (!$("room-svg")) return;

    const citySel = $("room-city");
    if (citySel) {
      if (!state.roomCityEdited) {
        state.roomCityId = state.lang === "fr" ? "paris" : state.lang === "en" ? "london" : "roma";
      }
      citySel.value = state.roomCityId;
    }

    const city = resolveRoomCity(state.roomCityId);
    const snd = ROOM_PROVIDERS[state.roomSender] || ROOM_PROVIDERS.libero;
    const rcv = ROOM_PROVIDERS[state.roomReceiver] || ROOM_PROVIDERS.gmail;
    const isLocal = snd.local || rcv.local;
    const isUsa = !isLocal && (snd.region === "USA" || rcv.region === "USA");

    // Micro-testo interoperabilità
    const interopEl = $("room-interop-note");
    if (isLocal) {
      interopEl.textContent = t("roomInteropLocal");
      interopEl.hidden = false;
    } else if (snd.closed || rcv.closed) {
      interopEl.textContent = t("roomInteropSocial");
      interopEl.hidden = false;
    } else {
      interopEl.hidden = true;
    }

    // Calcolo percorso, distanza km, salti e tappe
    let pathD = "";
    let totalKm = 0;
    let hops = 0;
    let dcs = 0;
    const steps = [{ label: t("roomStepRoom", { city: city.name }), type: "room" }];
    const nodes = [{ x: city.x, y: city.y, label: city.name, sub: "2 m", type: "room" }];

    if (isLocal) {
      // Arco diretto di 2 metri attorno alla stanza
      pathD = `M ${city.x - 10},${city.y} A 12,12 0 1,1 ${city.x + 10},${city.y} A 12,12 0 1,1 ${city.x - 10},${city.y}`;
      totalKm = 0;
      hops = 1;
      dcs = 0;
      steps.push({ label: "Bluetooth / Wi-Fi Direct (2 m)", type: "room" });
      steps.push({ label: t("roomStepRoom", { city: city.name }), type: "room" });
    } else {
      // Da stanza -> IXP locale
      const pts = [`M ${city.x},${city.y}`];
      const hasDistinctIxp = Math.hypot(city.x - city.ixpX, city.y - city.ixpY) > 6;
      if (hasDistinctIxp) {
        pts.push(`L ${city.ixpX},${city.ixpY}`);
        nodes.push({ x: city.ixpX, y: city.ixpY, label: city.ixp, sub: "IXP", type: "ixp" });
      }
      steps.push({ label: city.ixp, type: "ixp" });

      if (snd.name === rcv.name) {
        // Stesso provider (es. Gmail -> Gmail o WhatsApp -> WhatsApp)
        if (isUsa) {
          pts.push(`Q 325,115 ${rcv.x},${rcv.y}`);
          steps.push({ label: t("roomStepCable"), type: "cable" });
        } else {
          pts.push(`L ${rcv.x},${rcv.y}`);
        }
        steps.push({ label: rcv.hub, type: "dc" });
        nodes.push({ x: rcv.x, y: rcv.y, label: rcv.hub, sub: rcv.region, type: "dc" });
        if (isUsa) steps.push({ label: t("roomStepCable"), type: "cable" });
        totalKm = (city.ixpKm + rcv.kmFromEu) * 2;
        hops = isUsa ? 14 : 7;
        dcs = 1;
      } else {
        // Due provider diversi (es. Libero IT -> Gmail USA)
        pts.push(`L ${snd.x},${snd.y}`);
        steps.push({ label: snd.hub, type: "dc" });
        nodes.push({ x: snd.x, y: snd.y, label: snd.hub, sub: snd.region, type: "dc" });

        if (snd.region !== rcv.region) {
          pts.push(`Q 325,120 ${rcv.x},${rcv.y}`);
          steps.push({ label: t("roomStepCable"), type: "cable" });
        } else {
          pts.push(`L ${rcv.x},${rcv.y}`);
        }
        steps.push({ label: rcv.hub, type: "dc" });
        nodes.push({ x: rcv.x, y: rcv.y, label: rcv.hub, sub: rcv.region, type: "dc" });

        if (rcv.region === "USA") steps.push({ label: t("roomStepCable"), type: "cable" });
        totalKm = (city.ixpKm * 2) + snd.kmFromEu + rcv.kmFromEu + (isUsa ? 6800 : 350);
        hops = isUsa ? 18 : 10;
        dcs = 2;
      }

      steps.push({ label: city.ixp, type: "ixp" });
      steps.push({ label: t("roomStepRoom", { city: city.name }), type: "room" });
      pathD = pts.join(" ");
    }

    // Aggiornamento SVG
    const bgPath = $("room-route-bg");
    const animPath = $("room-route-anim");
    bgPath.setAttribute("d", pathD);
    animPath.setAttribute("d", pathD);
    animPath.className.baseVal = `map-route-anim animating${isUsa ? " is-usa" : isLocal ? " is-local" : ""}`;

    if (retriggerAnim) {
      animPath.classList.remove("animating");
      void animPath.getBoundingClientRect();
      animPath.classList.add("animating");
    }

    const nodesLayer = $("room-nodes-layer");
    nodesLayer.innerHTML = nodes.map((n) => {
      const fill = n.type === "room" ? "#15803d" : n.type === "ixp" ? "#0f766e" : "#ea580c";
      const r = n.type === "room" ? 6.5 : 5;
      let dx = 0;
      let dy = -11;
      let anchor = "middle";

      if (n.type === "room") {
        dy = 18;
        dx = n.x > 560 ? -6 : 6;
        anchor = n.x > 560 ? "end" : "start";
      } else if (n.type === "ixp") {
        dx = -10;
        dy = 3;
        anchor = "end";
      } else if (n.x < 300) {
        dx = 0;
        dy = -12;
        anchor = "start";
      } else {
        dx = 8;
        dy = -10;
        anchor = "start";
      }

      return `
        <g>
          ${n.type === "room" ? `<circle class="map-pulse active" cx="${n.x}" cy="${n.y}" r="10"/>` : ""}
          ${n.type === "dc" ? `<circle class="map-pulse heat active" cx="${n.x}" cy="${n.y}" r="10"/>` : ""}
          <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="2"/>
          <text x="${n.x + dx}" y="${n.y + dy}" text-anchor="${anchor}" class="map-label">${n.label}</text>
        </g>`;
    }).join("");

    // Calcolo impatto gCO2e (ADEME/ISPRA: base peso + rete * 2.2x + mix DC/overhead)
    const mb = ROOM_CONTENT_MB[state.roomContent] || 2.0;
    const netMult = state.roomNetwork;
    // Fattore base ADEME per trasferimento + storage breve: ~0.9 gCO2e/Mo su Wi-Fi + ~0.04 g base per transazione
    const baseCloudG = (mb * 0.9 + 0.04) * netMult;
    const avgDcFactor = isLocal ? 0.02 : (snd.dcFactor + rcv.dcFactor) / 2;
    const avgOverhead = isLocal ? 1 : Math.max(snd.overhead, rcv.overhead);
    const co2G = isLocal
      ? (mb * 0.015 + 0.005)
      : baseCloudG * avgDcFactor * avgOverhead * (isUsa ? 1.15 : 1.0);

    // Benchmark peggiore (USA + video/foto su stessa rete) per calcolare il risparmio
    const usaRefG = (mb * 0.9 + 0.04) * netMult * 1.3 * 1.25 * 1.15;
    const savePct = isLocal
      ? Math.max(98, Math.min(99.9, 100 - (co2G / usaRefG) * 100))
      : Math.max(0, Math.round((1 - co2G / usaRefG) * 100));

    // Output metriche
    $("room-real-sub").textContent = t("roomRealSub", { city: city.name });
    $("room-digital-val").textContent = `${fmtNum(totalKm)} km`;
    if (isLocal) {
      $("room-digital-sub").textContent = t("roomDigitalZeroSub");
      $("room-hops-val").textContent = `1 hop • 0 DC`;
      $("room-hops-sub").textContent = t("roomHopsLocalSub");
    } else {
      const mult = fmtNum(Math.round((totalKm * 1000) / 2));
      $("room-digital-sub").textContent = t("roomDigitalSub", { mult: `${mult}×` });
      $("room-hops-val").textContent = t("roomHopsVal", { hops, dcs });
      $("room-hops-sub").textContent = t("roomHopsSub", { ixp: city.ixp });
    }

    $("room-co2-val").textContent = `${fmtNum(co2G, co2G < 0.1 ? 3 : 2)} gCO₂e`;
    $("room-co2-sub").textContent = isUsa
      ? t("roomCo2ExtraUsa")
      : t("roomCo2SaveLocal", { pct: fmtNum(savePct, isLocal ? 1 : 0) });

    const fmtDist = (meters) => (meters < 1000
      ? `${fmtNum(meters, meters < 10 ? 1 : 0)} m`
      : `${fmtNum(meters / 1000, meters < 10000 ? 1 : 0)} km`);

    const carMeters = (co2G / ADEME.carGPerKm) * 1000;
    const tgvMeters = (co2G / ADEME.tgvGPerKm) * 1000;
    $("room-co2-equiv").textContent = t("roomCo2Equiv", {
      car: fmtDist(carMeters),
      tgv: fmtDist(tgvMeters)
    });

    $("room-steps").textContent = steps.map((s) => s.label).join("  →  ");

    const pedKey = isLocal ? "roomPedagogyLocal" : isUsa ? "roomPedagogyUsa" : "roomPedagogyEu";
    $("room-pedagogy").textContent = t(pedKey, {
      city: city.name,
      ixp: city.ixp,
      km: fmtNum(totalKm)
    });

    const heatBoxEl = $("room-heat-box");
    const heatValEl = $("room-heat-val");
    const heatSubEl = $("room-heat-sub");
    if (heatBoxEl && heatValEl && heatSubEl) {
      if (isLocal) {
        heatBoxEl.className = "metric-box highlight";
        heatValEl.textContent = t("roomHeatLocalVal");
        heatSubEl.textContent = t("roomHeatLocalSub");
      } else {
        heatBoxEl.className = "metric-box heat-active";
        heatValEl.textContent = "+2,07 °C";
        heatSubEl.textContent = t("roomHeatDcSub");
      }
    }
    
    updateShareBar();
  }

  function bindHeatEvents() {
    document.querySelectorAll(".heat-tabs .pill").forEach((btn) => {
      const activate = () => {
        state.heatZone = btn.dataset.zone;
        renderHeat();
      };
      btn.addEventListener("click", activate);
      btn.addEventListener("mouseenter", activate);
    });
  }

  function renderHeat() {
    if (!$("heat-svg")) return;
    const z = state.heatZone || "0";
    const keyMap = { "0": "0", "4.5": "45", "7": "7", "10": "10" };
    const k = keyMap[z] || "0";

    document.querySelectorAll(".heat-tabs .pill").forEach((btn) => {
      const act = btn.dataset.zone === z;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });

    document.querySelectorAll("#heat-svg .heat-ring").forEach((ring) => {
      ring.classList.toggle("active", ring.dataset.zone === z);
    });

    $("heat-panel-badge").textContent = t(`heatZ${k}Badge`);
    $("heat-panel-title").textContent = t(`heatZ${k}Title`);
    $("heat-panel-desc").textContent = t(`heatZ${k}Desc`);
  }

  function switchTab(tabId, updateHash = true) {
    const valid = ["home", "observatory", "simulator", "room", "heat"].includes(tabId) ? tabId : "home";
    if ($("home")) $("home").hidden = valid !== "home";
    $("observatory").hidden = valid !== "observatory";
    $("simulator").hidden = valid !== "simulator";
    if ($("room")) $("room").hidden = valid !== "room";
    if ($("heat")) $("heat").hidden = valid !== "heat";

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isAct = btn.dataset.tab === valid;
      btn.classList.toggle("active", isAct);
      if (isAct) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    if (updateHash && window.location.hash !== `#${valid}`) {
      history.replaceState(null, "", `#${valid}`);
    }

    state.activeTab = valid;
    if (valid !== "home") window.scrollTo(0, 0);
    updateShareBar();
  }

  function getSharePayload() {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const tab = state.activeTab || "observatory";
    const url = `${baseUrl}#${tab}`;
    let text = "";

    if (tab === "home") {
      text = t("shareMsgHome");
    } else if (tab === "observatory") {
      const site = state.sites.find((s) => s.id === state.selectedSiteId);
      if (site) {
        const targetCo2 = Math.min(site.gco2e_per_visit, BASELINE.co2PerVisit);
        const savedTon = (Math.max(0, site.gco2e_per_visit - targetCo2) * state.scaleTraffic) / 1e6;
        text = t("shareMsgObs", {
          site: site.name,
          grade: site.grade,
          co2: fmtNum(site.gco2e_per_visit, 2),
          saved: fmtNum(savedTon, 1)
        });
      } else {
        text = t("shareMsgObsGeneric");
      }
    } else if (tab === "simulator") {
      const n = state.participants;
      const audioG = 6.7 * n;
      const barG = (ADEME.espressoG + state.transport) * n;
      const p = PROFILES[state.profile] || PROFILES.medio;
      const profLabels = state.lang === "fr"
        ? { sobrio: "Sobre", medio: "Moyen", intensivo: "Intensif" }
        : state.lang === "en"
        ? { sobrio: "Frugal", medio: "Average", intensivo: "Intensive" }
        : { sobrio: "Sobrio", medio: "Medio", intensivo: "Intensivo" };

      text = t("shareMsgSim", {
        audio: fmtNum(audioG, 0),
        n,
        bar: fmtNum(barG, 0),
        profile: profLabels[state.profile] || state.profile,
        tot: fmtNum(p.total, 0)
      });
    } else {
      const city = resolveRoomCity(state.roomCityId);
      const snd = ROOM_PROVIDERS[state.roomSender] || ROOM_PROVIDERS.libero;
      const rcv = ROOM_PROVIDERS[state.roomReceiver] || ROOM_PROVIDERS.gmail;
      const sndLabel = snd.local ? t("roomOptLocal") : snd.name;
      const rcvLabel = rcv.local ? t("roomOptLocal") : rcv.name;
      const km = ($("room-digital-val")?.textContent || "0 km").replace(" km", "");
      const co2 = ($("room-co2-val")?.textContent || "0 gCO₂e").replace(" gCO₂e", "");
      text = t("shareMsgRoom", {
        city: city.name,
        sender: sndLabel,
        receiver: rcvLabel,
        km,
        co2
      });
    }

    return { url, text };
  }

  function updateShareBar() {
    if (!$("share-menu")) return;
    const { url, text } = getSharePayload();
    const encUrl = encodeURIComponent(url);
    const encText = encodeURIComponent(text);
    const encFull = encodeURIComponent(`${text} ${url}`);

    $("share-mail").href = `mailto:?subject=${encodeURIComponent(t("shareMailSubject"))}&body=${encodeURIComponent(`${text}\n${url}`)}`;
    $("share-linkedin").href = `https://www.linkedin.com/feed/?shareActive=true&text=${encFull}`;
    $("share-x").href = `https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}`;
    $("share-whatsapp").href = `https://wa.me/?text=${encFull}`;
    $("share-telegram").href = `https://t.me/share/url?url=${encUrl}&text=${encText}`;
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function mountAllSections() {
    if (!simInitialized) {
      simInitialized = true;
      mountTemplate("simulator", "tpl-simulator");
      bindSimulatorEvents();
    }
    if (!roomInitialized) {
      roomInitialized = true;
      mountTemplate("room", "tpl-room");
      bindRoomEvents();
      populateRoomSelects();
    }
    if (!heatInitialized) {
      heatInitialized = true;
      mountTemplate("heat", "tpl-heat");
      bindHeatEvents();
    }
  }

  function openDrawer(type) {
    state.activeDrawer = type;
    const isSources = type === "sources";
    $("drawer-title").textContent = t(isSources ? "drawerSourcesTitle" : "drawerLegalTitle");
    $("drawer-body").innerHTML = t(isSources ? "drawerSourcesHtml" : "drawerLegalHtml");
    $("drawer-backdrop").hidden = false;
    $("app-drawer").hidden = false;
    $("btn-drawer-close").focus();
  }

  function closeDrawer() {
    state.activeDrawer = null;
    $("drawer-backdrop").hidden = true;
    $("app-drawer").hidden = true;
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        savePrefs();
        applyI18n();
      });
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    window.addEventListener("hashchange", () => switchTab(window.location.hash.replace("#", "")));

    document.querySelectorAll(".pill-group").forEach((group) => {
      const type = group.dataset.filter;
      group.querySelectorAll(".pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          group.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          if (type === "country") state.filterCountry = pill.dataset.val;
          if (type === "category") state.filterCategory = pill.dataset.val;
          applyFilters();
        });
      });
    });

    $("scale-site").addEventListener("change", (e) => {
      state.selectedSiteId = e.target.value;
      const site = state.sites.find((s) => s.id === state.selectedSiteId);
      if (site) {
        state.scaleTraffic = site.annual_visits;
        $("scale-traffic").value = Math.min(500000000, Math.max(100000, site.annual_visits));
      }
      renderScale();
    });

    $("scale-traffic").addEventListener("input", (e) => {
      state.scaleTraffic = Number(e.target.value);
      renderScale();
    });

    $("sites-tbody").addEventListener("click", (e) => {
      const btn = e.target.closest(".site-select-btn");
      if (!btn) return;
      const site = state.sites.find((s) => s.id === btn.dataset.id);
      if (!site) return;

      state.selectedSiteId = site.id;
      $("scale-site").value = site.id;
      state.scaleTraffic = site.annual_visits;
      $("scale-traffic").value = Math.min(500000000, Math.max(100000, site.annual_visits));
      renderScale();

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      $("scale-card")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    });

    $("btn-export-json").addEventListener("click", () => {
      downloadFile(JSON.stringify(state.filtered, null, 2), "green-byte-export.json", "application/json");
    });

    $("btn-export-csv").addEventListener("click", () => {
      const headers = ["id", "name", "url", "country", "category", "page_weight_kb", "requests", "dom_nodes", "ecoindex", "grade", "gco2e_per_visit", "annual_visits"];
      const lines = [headers.join(",")].concat(
        state.filtered.map((s) => headers.map((h) => `"${String(s[h]).replace(/"/g, '""')}"`).join(","))
      );
      downloadFile(lines.join("\n"), "green-byte-export.csv", "text/csv;charset=utf-8");
    });

    $("btn-drawer-sources").addEventListener("click", () => openDrawer("sources"));
    $("btn-drawer-legal").addEventListener("click", () => openDrawer("legal"));
    $("btn-drawer-close").addEventListener("click", closeDrawer);
    $("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeDrawer) closeDrawer();
    });

    const shareBtn = $("btn-share-toggle");
    const shareMenu = $("share-menu");

    const closeShareMenu = () => {
      shareMenu.hidden = true;
      shareBtn.setAttribute("aria-expanded", "false");
    };

    shareBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = shareMenu.hidden;
      shareMenu.hidden = !willOpen;
      shareBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!shareMenu.hidden && !e.target.closest(".share-wrap")) {
        closeShareMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !shareMenu.hidden) closeShareMenu();
    });

    document.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => switchTab(el.dataset.go));
    });

    $("btn-share-copy").addEventListener("click", async () => {
      const { url, text } = getSharePayload();
      const btn = $("btn-share-copy");
      const label = btn.querySelector("span");
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        btn.classList.add("copied");
        label.textContent = t("shareCopied");
        setTimeout(() => {
          btn.classList.remove("copied");
          label.textContent = t("shareCopy");
          closeShareMenu();
        }, 1200);
      } catch (_) { /* ignore */ }
    });

  }

  async function init() {
    loadPrefs();
    mountAllSections();
    bindEvents();
    applyI18n();

    const initialHash = window.location.hash.replace("#", "");
    switchTab(initialHash, Boolean(initialHash));
    if (["home", "observatory", "simulator", "room", "heat"].includes(initialHash)) {
      window.scrollTo(0, 0);
      requestAnimationFrame(() => window.scrollTo(0, 0));
    }

    try {
      const res = await fetch("data/institutions.json");
      const data = await res.json();
      state.sites = data.sites || [];
      state.filtered = [...state.sites];
      populateScaleSelect();
      renderTable();
      renderScale();
    } catch (err) {
      console.error("Dataset load error:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
