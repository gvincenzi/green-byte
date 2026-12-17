/* Green Byte — Logica Applicativa (Vanilla JS ES6+, Zero dipendenze) */
(() => {
  "use strict";

  const STORAGE_KEY = "greenbyte_prefs_v1";
  const BASELINE = { weightKb: 180, co2PerVisit: 1.20 };
  const ADEME = {
    carGPerKm: 200,
    flightKgRoundTrip: 340,
    bottleG: 160,
    espressoG: 35,
    email5MoG: 35,
    socialPostG: 45,
    deviceKg: 80
  };

  let state = {
    lang: "it",
    sites: [],
    filtered: [],
    filterCountry: "ALL",
    filterCategory: "ALL",
    selectedSiteId: "elysee-fr",
    scaleTraffic: 18500000,
    meetings: 5,
    participants: 3,
    transport: 30,
    emails: 10,
    posts: 3,
    streamHours: 1.5,
    streamQuality: 37,
    streamNetwork: 1,
    devices: 2,
    lifespan: 3,
    activeDrawer: null
  };

  const $ = (id) => document.getElementById(id);

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") Object.assign(state, saved);
    } catch (_) { /* ignore */ }
  }

  function savePrefs() {
    try {
      const toSave = {
        lang: state.lang,
        meetings: state.meetings,
        participants: state.participants,
        transport: state.transport,
        emails: state.emails,
        posts: state.posts,
        streamHours: state.streamHours,
        streamQuality: state.streamQuality,
        streamNetwork: state.streamNetwork,
        devices: state.devices,
        lifespan: state.lifespan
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
    const locale = state.lang === "fr" ? "fr-FR" : "it-IT";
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
    if (state.activeDrawer) openDrawer(state.activeDrawer);

    renderTable();
    renderScale();
    renderSimulator();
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
        <td><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a></td>
        <td>${catLabel(s.category)}</td>
        <td class="num">${fmtNum(s.page_weight_kb)}</td>
        <td class="num">${s.requests} / ${s.dom_nodes}</td>
        <td class="center"><span class="nutri nutri-${s.grade}" data-g="${s.grade}" title="EcoIndex ${s.ecoindex}/100" aria-label="EcoIndex ${s.grade} (${s.ecoindex}/100)"></span></td>
        <td class="num">${fmtNum(s.gco2e_per_visit, 2)}</td>
        <td class="num">${fmtCompact(s.annual_visits)}</td>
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
  }

  function renderSimulator() {
    const n = state.participants;
    const m = state.meetings;
    const tr = state.transport;

    $("val-meetings").textContent = m;
    $("val-participants").textContent = n;
    $("val-emails").textContent = state.emails;
    $("val-posts").textContent = state.posts;
    $("val-stream").textContent = state.streamHours;
    $("val-devices").textContent = state.devices;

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
      n, m,
      bar: fmtNum(barG, 0),
      hd: fmtNum(hdG, 0),
      audio: fmtNum(audioG, 0),
      ratio: Math.round(barG / Math.max(audioG, 1))
    });

    const annualMeetingsKg = (m * 52 * audioG) / 1000;
    const annualMailSocialKg = (52 * (state.emails * ADEME.email5MoG + state.posts * ADEME.socialPostG)) / 1000;
    const annualStreamKg = (state.streamHours * 365 * state.streamQuality * state.streamNetwork) / 1000;
    const annualDevicesKg = (state.devices * ADEME.deviceKg) / state.lifespan;

    const totalKg = annualMeetingsKg + annualMailSocialKg + annualStreamKg + annualDevicesKg;
    const totalG = totalKg * 1000;

    const brkRows = [
      { label: t("brkMeetings"), val: annualMeetingsKg, cls: "bar-audio" },
      { label: t("brkMailSocial"), val: annualMailSocialKg, cls: "bar-video" },
      { label: t("brkStream"), val: annualStreamKg, cls: "bar-sd" },
      { label: t("brkDevices"), val: annualDevicesKg, cls: "bar-hd" }
    ];
    const maxBrk = Math.max(...brkRows.map((r) => r.val), 1);

    $("daily-stacked").innerHTML = brkRows.map((r) => {
      const w = totalKg > 0 ? (r.val / totalKg) * 100 : 25;
      return `<div class="stacked-seg ${r.cls}" style="width:${w.toFixed(1)}%"></div>`;
    }).join("");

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

    if (window.location.hash !== `#${valid}`) history.replaceState(null, "", `#${valid}`);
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

    $("btn-drawer-sources").addEventListener("click", () => openDrawer("sources"));
    $("btn-drawer-legal").addEventListener("click", () => openDrawer("legal"));
    $("btn-drawer-close").addEventListener("click", closeDrawer);
    $("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeDrawer) closeDrawer();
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
