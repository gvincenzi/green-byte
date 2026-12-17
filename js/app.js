/* Green Byte — Logica Applicativa (Vanilla JS ES6+, Zero dipendenze) */
(() => {
  "use strict";

  const STORAGE_KEY = "greenbyte_prefs_v1";
  const BASELINE = { weightKb: 180, co2PerVisit: 1.20 };
  const ADEME = {
    carGPerKm: 200,         // Auto termica ~200 gCO2e/km
    flightKgRoundTrip: 340, // Volo Roma-Parigi A/R ~340 kgCO2e
    bottleG: 160,           // Bottiglia PET 1,5L ~160 gCO2e
    espressoG: 35,          // Tazzina espresso al bar ~35 gCO2e
    deviceKg: 80,            // Fabbricazione media smartphone/PC ~80 kgCO2e
    email5MoG: 35,          // Email con allegato 5 Mo (invio + ricezione + 1 anno server)
    socialPostG: 45,        // Post video 30s HD + transcodifica + ~100 view 4G/5G  
  };

  let state = {
    lang: "it",
    sites: [],
    filtered: [],
    selectedSiteId: "elysee-fr",
    scaleTraffic: 18500000,
    meetings: 5,
    participants: 3,
    transport: 30,
    streamHours: 1.5,
    streamQuality: 36,
    devices: 2,
    lifespan: 3,
    emails: 10,
    posts: 3,
    streamHours: 1.5,
    streamQuality: 37,
    streamNetwork: 1,
  };

  const $ = (id) => document.getElementById(id);

  // Carica preferenze da localStorage (nessun cookie)
  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        Object.assign(state, saved);
      }
    } catch (_) { /* ignore storage errors */ }
  }

  function savePrefs() {
    try {
      const toSave = {
        lang: state.lang,
        meetings: state.meetings,
        participants: state.participants,
        transport: state.transport,
        streamHours: state.streamHours,
        streamQuality: state.streamQuality,
        devices: state.devices,
        lifespan: state.lifespan
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (_) { /* ignore */ }
  }

  function t(key, vars = {}) {
    const dict = window.GB_I18N[state.lang] || window.GB_I18N.it;
    let str = dict[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, v);
    }
    return str;
  }

  function fmtNum(n, dec = 0) {
    const locale = state.lang === "fr" ? "fr-FR" : "it-IT";
    return Number(n).toLocaleString(locale, {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function fmtCompact(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".0", "") + "M";
    if (n >= 1e3) return Math.round(n / 1e3) + "k";
    return String(n);
  }

  function catLabel(cat) {
    const map = {
      parliaments: "catParliaments",
      public_services: "catServices",
      social: "catSocial",
      civic_tech: "catCivic"
    };
    return t(map[cat] || cat);
  }

  // Applica traduzioni statiche DOM
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderTable();
    renderScale();
    renderSimulator();
  }

  // Filtra e renderizza tabella snella (< 250 nodi DOM totali)
  function applyFilters() {
    const c = $("filter-country").value;
    const cat = $("filter-category").value;
    state.filtered = state.sites.filter((s) =>
      (c === "ALL" || s.country === c) && (cat === "ALL" || s.category === cat)
    );
    renderTable();
  }

  function renderTable() {
    const tbody = $("sites-tbody");
    if (!tbody) return;
    tbody.innerHTML = state.filtered.map((s) => `
      <tr>
        <td><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a></td>
        <td>${catLabel(s.category)}</td>
        <td class="num">${fmtNum(s.page_weight_kb)}</td>
        <td class="num">${s.requests} / ${s.dom_nodes}</td>
        <td class="center"><span class="badge grade-${s.grade}">${s.grade} (${s.ecoindex})</span></td>
        <td class="num">${fmtNum(s.gco2e_per_visit, 2)}</td>
        <td class="num">${fmtCompact(s.annual_visits)}</td>
      </tr>`).join("");
  }

  // Popola select Effetto Scala
  function populateScaleSelect() {
    const sel = $("scale-site");
    sel.innerHTML = state.sites.map((s) =>
      `<option value="${s.id}">${s.name} (${s.grade})</option>`
    ).join("");
    if (state.sites.length) {
      sel.value = state.selectedSiteId;
      const site = state.sites.find((s) => s.id === sel.value) || state.sites[0];
      state.selectedSiteId = site.id;
      state.scaleTraffic = site.annual_visits;
      $("scale-traffic").value = Math.min(500000000, Math.max(100000, site.annual_visits));
    }
  }

  // Calcolatore Effetto Scala (Attuale vs Classe A vs Risparmio)
  function renderScale() {
    const site = state.sites.find((s) => s.id === state.selectedSiteId);
    if (!site) return;

    const visits = state.scaleTraffic;
    $("scale-traffic-val").textContent = fmtCompact(visits);

    const src = state.lang === "fr" ? site.traffic_source_fr : site.traffic_source_it;
    $("scale-source").textContent = `${t("sourcePrefix")} ${src}`;

    // Dati attuali annuali
    const curTon = (site.gco2e_per_visit * visits) / 1e6;
    const curTb = (site.page_weight_kb * visits) / 1e9;
    $("scale-cur-co2").textContent = t("perYearTon", { t: fmtNum(curTon, 1) });
    $("scale-cur-data").textContent = t("perYearTb", { tb: fmtNum(curTb, 1) });
    $("scale-cur-visit").textContent = t("visitSpec", {
      kb: fmtNum(site.page_weight_kb),
      g: fmtNum(site.gco2e_per_visit, 2)
    });

    // Scenario Classe A: mai peggiore dello stato attuale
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

    // Equivalenze ADEME: Attuale vs Classe A
    const curG = site.gco2e_per_visit * visits;
    const optG = targetCo2 * visits;

    const curCar = curG / ADEME.carGPerKm;
    const optCar = optG / ADEME.carGPerKm;
    const curFlight = (curG / 1000) / ADEME.flightKgRoundTrip;
    const optFlight = (optG / 1000) / ADEME.flightKgRoundTrip;
    const curBottle = curG / ADEME.bottleG;
    const optBottle = optG / ADEME.bottleG;

    const gradeCls = `grade-text-${site.grade}`;
    [
      ["eq-car-cur", curCar],
      ["eq-flight-cur", curFlight],
      ["eq-bottle-cur", curBottle]
    ].forEach(([id, val]) => {
      const el = $(id);
      el.textContent = fmtNum(val, 0);
      el.className = gradeCls;
    });

    $("eq-car-opt").textContent = fmtNum(optCar, 0);
    $("eq-flight-opt").textContent = fmtNum(optFlight, 0);
    $("eq-bottle-opt").textContent = fmtNum(optBottle, 0);

    // Risparmio potenziale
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
    const savedTon = totalSavedG / 1e6;
    const savedTb = (deltaKb * visits) / 1e9;
    const pctCo2 = site.gco2e_per_visit > 0 ? Math.round((deltaCo2 / site.gco2e_per_visit) * 100) : 0;
    const pctData = site.page_weight_kb > 0 ? Math.round((deltaKb / site.page_weight_kb) * 100) : 0;

    $("scale-co2-saved").textContent = t("co2SavedVal", { t: fmtNum(savedTon, 1) });
    $("scale-data-saved").textContent = t("dataSavedVal", { tb: fmtNum(savedTb, 1) });
    $("scale-pct-saved").textContent = t("pctReduction", { co2: pctCo2, data: pctData });

    $("eq-car").textContent = fmtNum(totalSavedG / ADEME.carGPerKm, 0);
    $("eq-flight").textContent = fmtNum((totalSavedG / 1000) / ADEME.flightKgRoundTrip, 0);
    $("eq-bottle").textContent = fmtNum(totalSavedG / ADEME.bottleG, 0);
  }

  // Simulatore Cittadino & Effetto Caffè al Bar
  function renderSimulator() {
    const n = state.participants;
    const m = state.meetings;
    const tr = state.transport;

    $("val-meetings").textContent = m;
    $("val-participants").textContent = n;
    $("val-stream").textContent = state.streamHours;
    $("val-devices").textContent = state.devices;
    $("val-emails").textContent = state.emails;
    $("val-posts").textContent = state.posts;

    // Impronte per singola riunione (scalate su N partecipanti)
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

    // Messaggio pedagogico dinamico
    const pedKey = tr <= 30 ? "pedagogyLow" : "pedagogyCar";
    $("bar-pedagogy").textContent = t(pedKey, {
      n,
      m,
      bar: fmtNum(barG, 0),
      hd: fmtNum(hdG, 0),
      audio: fmtNum(audioG, 0),
      ratio: Math.round(barG / Math.max(audioG, 1))
    });

    // Totale annuo cittadino (kgCO2e/anno per singola voce)
    const annualMeetingsKg = (m * 52 * audioG) / 1000;
    const annualMailSocialKg = (52 * (state.emails * ADEME.email5MoG + state.posts * ADEME.socialPostG)) / 1000;
    const annualStreamKg = (state.streamHours * 365 * state.streamQuality * state.streamNetwork) / 1000;
    const annualDevicesKg = (state.devices * ADEME.deviceKg) / state.lifespan;

    const totalKg = annualMeetingsKg + annualMailSocialKg + annualStreamKg + annualDevicesKg;
    const totalG = totalKg * 1000;

    // Barre di ripartizione annua (CSS puro)
    const brkRows = [
      { label: t("brkMeetings"), val: annualMeetingsKg, cls: "bar-audio" },
      { label: t("brkMailSocial"), val: annualMailSocialKg, cls: "bar-video" },
      { label: t("brkStream"), val: annualStreamKg, cls: "bar-sd" },
      { label: t("brkDevices"), val: annualDevicesKg, cls: "bar-hd" }
    ];
    const maxBrk = Math.max(...brkRows.map((r) => r.val), 1);
    $("daily-breakdown").innerHTML = brkRows.map((r) => {
      const pct = Math.max(2, Math.round((r.val / maxBrk) * 100));
      return `
        <div class="bar-row">
          <span>${r.label}</span>
          <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${pct}%"></div></div>
          <strong class="num">${fmtNum(r.val, 1)} kg</strong>
        </div>`;
    }).join("");

    $("tot-kg").textContent = fmtNum(totalKg, 0);
    $("tot-car").textContent = fmtNum(totalG / ADEME.carGPerKm, 0);
    $("tot-flight").textContent = fmtNum(totalKg / ADEME.flightKgRoundTrip, 2);
    $("tot-bottle").textContent = fmtNum(totalG / ADEME.bottleG, 0);
  }

  // Export CSV / JSON
  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function switchTab(tabId) {
    const valid = tabId === "simulator" ? "simulator" : "observatory";
    $("observatory").hidden = valid !== "observatory";
    $("simulator").hidden = valid !== "simulator";

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isAct = btn.dataset.tab === valid;
      btn.classList.toggle("active", isAct);
      if (isAct) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    if (window.location.hash !== `#${valid}`) {
      history.replaceState(null, "", `#${valid}`);
    }

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    window.addEventListener("hashchange", () => {
      switchTab(window.location.hash.replace("#", ""));
    });
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        savePrefs();
        applyI18n();
      });
    });

    $("filter-country").addEventListener("change", applyFilters);
    $("filter-category").addEventListener("change", applyFilters);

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

    const simInputs = [
      ["in-meetings", "meetings"],
      ["in-participants", "participants"],
      ["in-transport", "transport"],
      ["in-emails", "emails"],
      ["in-posts", "posts"],
      ["in-stream", "streamHours"],
      ["in-quality", "streamQuality"],
      ["in-network", "streamNetwork"],
      ["in-devices", "devices"],
      ["in-lifespan", "lifespan"]
    ];

    simInputs.forEach(([id, key]) => {
      const el = $(id);
      if (!el) return;
      el.value = state[key];
      if (el.tagName === "SELECT" && el.selectedIndex === -1) {
        el.selectedIndex = 0;
        state[key] = Number(el.value);
      }
      el.addEventListener("input", (e) => {
        state[key] = Number(e.target.value);
        savePrefs();
        renderSimulator();
      });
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
  }

  async function init() {
    loadPrefs();
    bindEvents();
    try {
      const res = await fetch("data/institutions.json");
      const data = await res.json();
      state.sites = data.sites || [];
      state.filtered = [...state.sites];
      populateScaleSelect();
    } catch (err) {
      console.error("Dataset load error:", err);
    }
    applyI18n();
    switchTab(window.location.hash.replace("#", ""));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
