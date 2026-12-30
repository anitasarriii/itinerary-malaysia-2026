/* =========================================================
   Trip Malaysia 2026–2027 — Clean Table-First Full-CRUD UI
   Top Illustrated Interactive Map + Crisp Tables
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    VISITED: "mytrip2026_visited_v1",
    BOOKINGS: "mytrip2026_bookings_v1",
    THEME: "mytrip2026_theme_v1",
    EDIT_PIN: "mytrip2026_edit_pin_v1",
    OFFLINE_AUTH: "mytrip2026_offline_auth_v1"
  };

  const ALL_MODALS = [
    "gmapsKeyModal",
    "tripMetaModal",
    "dayModal",
    "stopModal",
    "hotelModal",
    "bookingModal",
    "warningModal",
    "backupModal",
    "expenseModal"
  ];

  const state = {
    data: null,
    authenticated: false,
    username: null,
    clockTimer: null,
    online: false,
    dbEngine: "offline",
    activeSection: "itinerary",
    activeDayId: "day-1",
    todayISO: null,
    filter: "all",
    expenseDayFilter: "all",
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
    mapExpanded: false,
    activeStopId: null,
    routeMap: null
  };

  const el = {
    loginScreen: document.getElementById("loginScreen"),
    loginForm: document.getElementById("loginForm"),
    loginUsername: document.getElementById("loginUsername"),
    loginPassword: document.getElementById("loginPassword"),
    loginError: document.getElementById("loginError"),
    loginSubmitBtn: document.getElementById("loginSubmitBtn"),
    appHeader: document.getElementById("appHeader"),
    appMain: document.getElementById("appMain"),
    appBottomNav: document.getElementById("appBottomNav"),
    btnLogout: document.getElementById("btnLogout"),
    brandHome: document.getElementById("brandHome"),
    brandTitle: document.getElementById("brandTitle"),
    headerSub: document.getElementById("headerSub"),
    syncDot: document.getElementById("syncDot"),
    mytClock: document.getElementById("mytClock"),
    clockChip: document.getElementById("clockChip"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    dayBarWrap: document.getElementById("dayBarWrap"),
    dayTabs: document.getElementById("dayTabs"),
    itinerarySection: document.getElementById("itinerarySection"),
    summarySection: document.getElementById("summarySection"),
    expensesSection: document.getElementById("expensesSection"),
    dayStrip: document.getElementById("dayStrip"),
    mapFrame: document.getElementById("mapFrame"),
    mapStage: document.getElementById("map"),
    mapModeBadge: document.getElementById("mapModeBadge"),
    mapStatusText: document.getElementById("mapStatusText"),
    mapFitGroup: document.getElementById("mapFitGroup"),
    mapStopStrip: document.getElementById("mapStopStrip"),
    btnFitAll: document.getElementById("btnFitAll"),
    btnFitCity: document.getElementById("btnFitCity"),
    btnExpandMap: document.getElementById("btnExpandMap"),
    btnOpenGmapsKey: document.getElementById("btnOpenGmapsKey"),
    gmapsKeyForm: document.getElementById("gmapsKeyForm"),
    btnClearGmapsKey: document.getElementById("btnClearGmapsKey"),
    mapGmapsLinks: document.getElementById("mapGmapsLinks"),
    dayNotesBox: document.getElementById("dayNotesBox"),
    filterPills: document.getElementById("filterPills"),
    btnOpenAddStop: document.getElementById("btnOpenAddStop"),
    timelineList: document.getElementById("timelineList"),
    tripMetaForm: document.getElementById("tripMetaForm"),
    dayForm: document.getElementById("dayForm"),
    btnDeleteDayInModal: document.getElementById("btnDeleteDayInModal"),
    stopForm: document.getElementById("stopForm"),
    btnDeleteStopInModal: document.getElementById("btnDeleteStopInModal"),
    btnGeoSearch: document.getElementById("btnGeoSearch"),
    geoResults: document.getElementById("geoResults"),
    hotelForm: document.getElementById("hotelForm"),
    btnHotelGeoSearch: document.getElementById("btnHotelGeoSearch"),
    hotelGeoResults: document.getElementById("hotelGeoResults"),
    bookingForm: document.getElementById("bookingForm"),
    warningForm: document.getElementById("warningForm"),
    backupForm: document.getElementById("backupForm"),
    expenseForm: document.getElementById("expenseForm"),
    toast: document.getElementById("toast")
  };

  /* -------------------- Utilities -------------------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function escapeHTML(str) {
    if (!str && str !== 0) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hexToSoft(hex) {
    const clean = String(hex || "").trim();
    const m = clean.match(/^#([0-9a-f]{6})$/i);
    if (!m) return "#E0F2FE";
    const r = parseInt(m[1].slice(0, 2), 16);
    const g = parseInt(m[1].slice(2, 4), 16);
    const b = parseInt(m[1].slice(4, 6), 16);
    const mix = (c) => Math.round(c + (255 - c) * 0.88);
    return `#${[mix(r), mix(g), mix(b)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  }

  function formatIDR(num) {
    return "Rp" + Math.round(Number(num || 0)).toLocaleString("id-ID");
  }

  function formatMYR(num) {
    return "RM" + Number(num || 0).toLocaleString("id-ID", { maximumFractionDigits: 2 });
  }

  function isValidCoord(lat, lng) {
    const la = Number(lat);
    const ln = Number(lng);
    return Number.isFinite(la) && Number.isFinite(ln) && la >= -90 && la <= 90 && ln >= -180 && ln <= 180 && !(la === 0 && ln === 0);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getMalaysiaDateParts() {
    const now = new Date();
    const dateISO = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kuala_Lumpur",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now);
    const timeMYT = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Kuala_Lumpur",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
      .format(now)
      .replace(".", ":");
    const timeWIB = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
      .format(now)
      .replace(".", ":");
    return { dateISO, timeMYT, timeWIB };
  }

  function getDayById(id) {
    if (!state.data || !state.data.days.length) return null;
    return state.data.days.find((d) => d.id === id) || state.data.days[0];
  }

  function getTotalStops() {
    return state.data ? state.data.days.reduce((s, d) => s + d.stops.length, 0) : 0;
  }

  function getVisitedCount(dayObj) {
    if (!state.data) return 0;
    if (dayObj) return dayObj.stops.filter((s) => Boolean(s.visited)).length;
    return state.data.days.reduce((acc, d) => acc + d.stops.filter((s) => Boolean(s.visited)).length, 0);
  }

  function buildPlaceMapsURL(stop) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.mapsQuery || stop.placeName)}`;
  }

  function buildDirMapsURL(fromStop, toStop, transportType) {
    const modeMap = { walk: "walking", train: "transit", bus: "transit", ferry: "transit", cablecar: "transit", drive: "driving" };
    const mode = modeMap[transportType] || "driving";
    return `https://www.google.com/maps/dir/?api=1&origin=${fromStop.lat},${fromStop.lng}&destination=${toStop.lat},${toStop.lng}&travelmode=${mode}`;
  }

  function buildMultiStopMapsURL(waypoints) {
    if (!waypoints || waypoints.length < 2) return "#";
    const origin = encodeURIComponent(waypoints[0]);
    const destination = encodeURIComponent(waypoints[waypoints.length - 1]);
    const mids = waypoints.slice(1, -1).map(encodeURIComponent).join("%7C");
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${mids ? `&waypoints=${mids}` : ""}&travelmode=driving`;
  }

  function buildSmartGmapsRoutes(day) {
    const validStops = (day.stops || []).filter((s) => isValidCoord(s.lat, s.lng));
    if (validStops.length < 2) return [];

    const segments = [];
    let current = [validStops[0]];
    for (let i = 0; i < validStops.length - 1; i++) {
      const a = validStops[i];
      const b = validStops[i + 1];
      const tType = (a.transportToNext && a.transportToNext.type) || "drive";
      const dist = haversineKm(a.lat, a.lng, b.lat, b.lng);
      const shouldSplit = tType === "ferry" || (tType === "train" && dist > 60) || dist > 140;
      if (shouldSplit) {
        if (current.length >= 2) segments.push(current);
        current = [b];
      } else {
        current.push(b);
      }
    }
    if (current.length >= 2) segments.push(current);

    const routes = [];
    segments.forEach((seg, segIdx) => {
      const coords = seg.map((s) => `${Number(s.lat).toFixed(5)},${Number(s.lng).toFixed(5)}`);
      const areaHint = seg[0].area || `Bagian ${segIdx + 1}`;
      for (let start = 0; start < coords.length - 1; start += 9) {
        const chunk = coords.slice(start, start + 10);
        if (chunk.length < 2) continue;
        const label =
          segments.length === 1 && start === 0 && coords.length <= 10
            ? `Buka Rute Hari ${day.dayNumber} di Google Maps`
            : `Rute ${areaHint} (${seg[start].seq}–${seg[Math.min(seg.length - 1, start + chunk.length - 1)].seq})`;
        routes.push({ label, waypoints: chunk });
      }
    });
    return routes;
  }

  function buildFoodMapsURL(stop) {
    const q = (stop.food && stop.food.searchQuery) || `halal food near ${stop.placeName}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2400);
  }

  /* -------------------- API Client & Auth Gate -------------------- */
  function showLoginGate(message = "") {
    state.authenticated = false;
    state.username = null;
    if (el.appHeader) el.appHeader.classList.add("hidden");
    if (el.appMain) el.appMain.classList.add("hidden");
    if (el.appBottomNav) el.appBottomNav.classList.add("hidden");
    if (el.loginScreen) el.loginScreen.classList.remove("hidden");
    if (el.loginError) {
      if (message) {
        el.loginError.textContent = message;
        el.loginError.classList.remove("hidden");
      } else {
        el.loginError.textContent = "";
        el.loginError.classList.add("hidden");
      }
    }
    if (el.loginUsername) setTimeout(() => el.loginUsername.focus(), 50);
  }

  function showAppShell() {
    if (el.loginScreen) el.loginScreen.classList.add("hidden");
    if (el.appHeader) el.appHeader.classList.remove("hidden");
    if (el.appMain) el.appMain.classList.remove("hidden");
    if (el.appBottomNav) el.appBottomNav.classList.remove("hidden");
  }

  async function apiFetch(url, options = {}) {
    const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
    const savedPin = localStorage.getItem(STORAGE_KEYS.EDIT_PIN);
    if (savedPin) headers["x-edit-pin"] = savedPin;

    const res = await fetch(url, Object.assign({ credentials: "same-origin" }, options, { headers }));
    const data = await res.json().catch(() => ({}));

    if (res.status === 401) {
      if (data && data.requireLogin) {
        showLoginGate("Sesi login berakhir. Silakan masuk kembali.");
        throw new Error(data.error || "Silakan login terlebih dahulu.");
      }
      const pin = window.prompt("Masukkan PIN Edit:");
      if (pin) {
        localStorage.setItem(STORAGE_KEYS.EDIT_PIN, pin.trim());
        headers["x-edit-pin"] = pin.trim();
        const retry = await fetch(url, Object.assign({ credentials: "same-origin" }, options, { headers }));
        const retryData = await retry.json().catch(() => ({}));
        if (!retry.ok) throw new Error(retryData.error || "PIN salah.");
        return retryData;
      }
      throw new Error("PIN dibatalkan.");
    }
    if (!res.ok) throw new Error(data.error || `Gagal (${res.status})`);
    return data;
  }

  function buildOfflineFallbackData() {
    const base = JSON.parse(JSON.stringify(window.TRIP_DATA));
    const localVisited = loadJSON(STORAGE_KEYS.VISITED, {});
    const localBookings = loadJSON(STORAGE_KEYS.BOOKINGS, {});
    base.settings = { myrToIdr: 3600 };
    base.days.forEach((d) =>
      d.stops.forEach((s) => {
        s.visited = Boolean(localVisited[s.id]);
        s.userNote = "";
        s.isCustom = false;
      })
    );
    base.bookings.forEach((b) => {
      b.done = Boolean(localBookings[b.id]);
      b.bookingRef = "";
    });
    base.hotels.forEach((h) => (h.bookingCode = ""));
    base.warnings.forEach((w, i) => {
      if (!w.id) w.id = `warn-${i + 1}`;
    });
    base.backupPlaces.forEach((bp, i) => {
      if (!bp.id) bp.id = `bp-${i + 1}`;
    });
    base.expenses = [
      { id: "exp-1", dayNumber: 1, category: "Transport", item: "Tiket Ferry Batam → Stulang Laut", frequency: 1, unit: "tiket", unitPrice: 600000, currency: "IDR", notes: "Catatan Excel" },
      { id: "exp-2", dayNumber: 1, category: "Transport", item: "Grab di Johor", frequency: 1, unit: "paket", unitPrice: 200000, currency: "IDR", notes: "Catatan Excel" },
      { id: "exp-3", dayNumber: 1, category: "Hotel", item: "Grand Medini (Malam 1)", frequency: 1, unit: "malam", unitPrice: 600000, currency: "IDR", notes: "Catatan Excel" },
      { id: "exp-4", dayNumber: 2, category: "Transport", item: "Bus Mayang Sari Johor → KL", frequency: 1, unit: "orang", unitPrice: 210000, currency: "IDR", notes: "Catatan Excel" },
      { id: "exp-6", dayNumber: 5, category: "Hotel", item: "Grand Medini (Malam 2)", frequency: 1, unit: "malam", unitPrice: 600000, currency: "IDR", notes: "Catatan Excel" }
    ];
    return base;
  }

  function applyTripMetaToHeader() {
    if (!state.data || !state.data.meta) return;
    const title = state.data.meta.title || "Trip Malaysia";
    const dateRange = state.data.meta.dateRange || "";
    if (el.brandTitle) el.brandTitle.textContent = title;
    document.title = dateRange ? `${title} • ${dateRange}` : title;
  }

  async function loadTripData() {
    try {
      const payload = await apiFetch("/api/trip");
      state.data = payload;
      state.online = true;
      state.dbEngine = (payload.meta && payload.meta.dbEngine) || "sqlite";
      el.syncDot.className = "sync-dot online";
      el.syncDot.title = `Tersinkron ke Database (${state.dbEngine.toUpperCase()})`;
    } catch {
      state.data = buildOfflineFallbackData();
      state.online = false;
      state.dbEngine = "offline";
      el.syncDot.className = "sync-dot offline";
      el.syncDot.title = "Mode Offline (simpan lokal)";
    }
    applyTripMetaToHeader();
  }

  /* -------------------- Theme & Clock -------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    el.themeIcon.textContent = theme === "dark" ? "Terang" : "Gelap";
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0B1120" : "#0284C7");
    if (state.routeMap) state.routeMap.setTheme(theme);
  }

  function updateClock() {
    const { dateISO, timeMYT, timeWIB } = getMalaysiaDateParts();
    state.todayISO = dateISO;
    el.mytClock.textContent = timeMYT;
    el.clockChip.title = `Malaysia: ${timeMYT} MYT • Batam/WIB: ${timeWIB} WIB`;

    if (!state.data) return;
    const done = getVisitedCount();
    const total = getTotalStops();
    el.headerSub.textContent = `${done}/${total} selesai • WIB ${timeWIB}`;
  }

  /* -------------------- Section & Day Navigation -------------------- */
  function switchSection(section) {
    state.activeSection = section;

    document.querySelectorAll("[data-section]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-section") === section);
    });

    el.itinerarySection.classList.toggle("hidden", section !== "itinerary");
    el.summarySection.classList.toggle("hidden", section !== "summary");
    el.expensesSection.classList.toggle("hidden", section !== "expenses");
    el.dayBarWrap.classList.toggle("hidden", section !== "itinerary");

    if (section === "itinerary") {
      renderDayTabs();
      const day = getDayById(state.activeDayId);
      if (day) {
        state.activeDayId = day.id;
        renderDayView(day);
      }
    } else if (section === "summary") {
      renderSummaryView();
    } else if (section === "expenses") {
      renderExpensesView();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderDayTabs() {
    const { dateISO } = getMalaysiaDateParts();
    const tabsHTML = state.data.days
      .map((day) => {
        const active = day.id === state.activeDayId;
        const isToday = day.dateISO === dateISO;
        return `
          <button type="button" role="tab" aria-selected="${active}"
            class="day-pill ${active ? "active" : ""}"
            data-day-id="${day.id}" style="--day-c:${day.color}">
            <span class="dot"></span>
            H${day.dayNumber}
            <small>${escapeHTML(day.shortDate.replace(/^[^,]+,\s*/, ""))}</small>
            ${isToday ? '<span class="today-dot">HARI INI</span>' : ""}
          </button>
        `;
      })
      .join("");

    el.dayTabs.innerHTML = `${tabsHTML}<button type="button" class="day-pill add-day-pill" id="btnAddDayTab" title="Tambah Hari Baru">+ Hari</button>`;

    const activeBtn = el.dayTabs.querySelector(".day-pill.active");
    if (activeBtn) activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  function selectDay(dayId) {
    state.activeDayId = dayId;
    state.filter = "all";
    state.activeStopId = null;
    renderDayTabs();
    const day = getDayById(dayId);
    if (day) renderDayView(day);
  }

  /* -------------------- Google Maps Controller -------------------- */
  function getConfiguredGmapsKey() {
    return String(
      (state.data && state.data.settings && state.data.settings.googleMapsApiKey) ||
        localStorage.getItem("mytrip2026_gmaps_key") ||
        ""
    ).trim();
  }

  function initRouteMapIfNeeded() {
    if (state.routeMap || !el.mapStage || typeof window.GoogleRouteMap === "undefined") return;
    state.routeMap = new window.GoogleRouteMap(el.mapStage, {
      onSelectStop: (stopId) => {
        state.activeStopId = stopId;
        highlightTableRow(stopId, false);
        updateMapStopStripActive(stopId);
      },
      onEditStop: (stopId) => {
        const day = getDayById(state.activeDayId);
        const stop = day && day.stops.find((s) => s.id === stopId);
        if (stop) openStopModal(stop, day);
      },
      onStatusChange: (info) => {
        if (!info) return;
        const isApi = info.mode === "api";
        if (el.mapModeBadge) {
          el.mapModeBadge.textContent = isApi ? "Google Maps API" : "Google Maps";
          el.mapModeBadge.classList.toggle("is-api", isApi);
        }
        if (el.mapStatusText) {
          el.mapStatusText.textContent = info.error || info.summary || "";
        }
        if (info.error) showToast(info.error);
      }
    });
  }

  function renderMapStopStrip(day) {
    if (!el.mapStopStrip) return;
    const validStops = (day.stops || []).filter((s) => isValidCoord(s.lat, s.lng));
    if (!validStops.length) {
      el.mapStopStrip.classList.add("hidden");
      el.mapStopStrip.innerHTML = "";
      return;
    }
    el.mapStopStrip.classList.remove("hidden");
    const activeId = state.activeStopId && validStops.some((s) => s.id === state.activeStopId) ? state.activeStopId : null;

    const routeChip =
      validStops.length >= 2
        ? `<button type="button" class="map-stop-chip ${!activeId ? "active" : ""}" data-map-chip="__route__" style="--day-c:${day.color}">Rute Hari ${day.dayNumber}</button>`
        : "";

    el.mapStopStrip.innerHTML =
      routeChip +
      validStops
        .map(
          (s) => `
      <button type="button" class="map-stop-chip ${s.id === activeId ? "active" : ""}"
        data-map-chip="${s.id}" style="--day-c:${day.color}">
        <span class="chip-num">${s.seq}</span>
        <span>${escapeHTML(s.placeName)}</span>
      </button>
    `
        )
        .join("");
  }

  function updateMapStopStripActive(stopId) {
    if (!el.mapStopStrip) return;
    el.mapStopStrip.querySelectorAll("[data-map-chip]").forEach((btn) => {
      const isAct = btn.getAttribute("data-map-chip") === stopId;
      btn.classList.toggle("active", isAct);
      if (isAct) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  }

  function renderMapForDay(day) {
    initRouteMapIfNeeded();
    if (!state.routeMap) return;

    state.routeMap.setApiKey(getConfiguredGmapsKey());
    state.routeMap.setTheme(state.theme);

    const validFocus = (day.cityFocusIndices || []).map((i) => day.stops[i]).filter((s) => s && isValidCoord(s.lat, s.lng));
    if (validFocus.length >= 2) {
      el.btnFitCity.classList.remove("hidden");
    } else {
      el.btnFitCity.classList.add("hidden");
    }
    el.btnFitAll.classList.add("active");
    el.btnFitCity.classList.remove("active");

    renderMapStopStrip(day);
    state.routeMap.renderDay(day, state.activeStopId);
  }

  function highlightTableRow(stopId, shouldScroll) {
    el.timelineList.querySelectorAll("tr[data-row-stop]").forEach((tr) => {
      tr.classList.toggle("is-highlighted", tr.getAttribute("data-row-stop") === stopId);
    });
    if (shouldScroll) {
      const row = el.timelineList.querySelector(`tr[data-row-stop="${stopId}"]`);
      if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function focusStopOnMap(stopId) {
    state.activeStopId = stopId;
    highlightTableRow(stopId, false);
    updateMapStopStripActive(stopId);
    if (state.routeMap) state.routeMap.focusStop(stopId);
    el.mapFrame.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* -------------------- Itinerary Day View (Clean Table) -------------------- */
  function renderDayView(day) {
    const done = getVisitedCount(day);
    const total = day.stops.length;

    el.dayStrip.innerHTML = `
      <div class="day-strip-left">
        <h2>${escapeHTML(day.title)}</h2>
        <div class="day-strip-sub">${escapeHTML(day.fullDate)}${day.subtitle ? ` • ${escapeHTML(day.subtitle)}` : ""}</div>
      </div>
      <div class="day-strip-actions">
        <div class="day-prog-pill">
          <span class="prog-mini-ring" style="background:${day.color}"></span>
          ${done}/${total} selesai
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="btnEditCurrentDay">Edit Hari</button>
      </div>
    `;

    document.getElementById("btnEditCurrentDay").addEventListener("click", () => openDayModal(day));

    const routes = buildSmartGmapsRoutes(day);
    if (routes.length) {
      el.mapGmapsLinks.innerHTML = routes
        .map(
          (r) => `
        <a class="btn btn-primary btn-sm" href="${buildMultiStopMapsURL(r.waypoints)}" target="_blank" rel="noopener noreferrer">
          ${escapeHTML(r.label)} ↗
        </a>
      `
        )
        .join("");
    } else if (day.stops.length === 1 && isValidCoord(day.stops[0].lat, day.stops[0].lng)) {
      el.mapGmapsLinks.innerHTML = `<a class="btn btn-primary btn-sm" href="${buildPlaceMapsURL(day.stops[0])}" target="_blank" rel="noopener noreferrer">Buka ${escapeHTML(day.stops[0].placeName)} di Google Maps ↗</a>`;
    } else {
      el.mapGmapsLinks.innerHTML = `<span style="font-size:0.82rem;color:var(--text-3)">Tambahkan minimal 2 tempat untuk link rute Google Maps.</span>`;
    }

    if (day.notes && day.notes.length) {
      el.dayNotesBox.classList.remove("hidden");
      el.dayNotesBox.removeAttribute("open");
      el.dayNotesBox.innerHTML = `
        <summary>
          <span>Catatan Penting Hari ${day.dayNumber} (${day.notes.length})</span>
          <small style="opacity:0.72">Lihat</small>
        </summary>
        <ul>${day.notes.map((n) => `<li>${escapeHTML(n)}</li>`).join("")}</ul>
      `;
    } else {
      el.dayNotesBox.classList.add("hidden");
    }

    el.filterPills.querySelectorAll(".f-chip").forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-filter") === state.filter);
    });

    renderScheduleTable(day);
    renderMapForDay(day);
  }

  function renderScheduleTable(day) {
    const stops = day.stops.filter((s) => {
      if (state.filter === "priority") return s.labels.includes("priority");
      if (state.filter === "viral") return s.labels.includes("viral");
      if (state.filter === "unvisited") return !s.visited;
      return true;
    });

    if (!stops.length) {
      el.timelineList.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px">${day.stops.length ? "Tidak ada tempat untuk filter ini." : "Belum ada jadwal di hari ini."}</p>
          ${
            day.stops.length
              ? `<button type="button" class="btn btn-ghost btn-sm" id="btnResetFilter">Tampilkan Semua</button>`
              : `<button type="button" class="btn btn-primary btn-sm" id="btnEmptyAddStop">+ Tambah Tempat Pertama</button>`
          }
        </div>
      `;
      const btnReset = document.getElementById("btnResetFilter");
      if (btnReset) {
        btnReset.addEventListener("click", () => {
          state.filter = "all";
          renderDayView(day);
        });
      }
      const btnEmptyAdd = document.getElementById("btnEmptyAddStop");
      if (btnEmptyAdd) {
        btnEmptyAdd.addEventListener("click", () => openStopModal(null, day));
      }
      return;
    }

    const rowsHTML = stops
      .map((stop) => {
        const visited = Boolean(stop.visited);
        const fullIdx = day.stops.findIndex((x) => x.id === stop.id);
        const nextStop = fullIdx >= 0 && fullIdx < day.stops.length - 1 ? day.stops[fullIdx + 1] : null;
        const tr = stop.transportToNext;

        const tags = [];
        if (stop.labels.includes("priority")) tags.push('<span class="tag priority">Prioritas</span>');
        if (stop.labels.includes("viral")) tags.push('<span class="tag viral">Viral</span>');
        if (stop.labels.includes("check")) tags.push('<span class="tag check">Cek lagi</span>');
        if (stop.isCustom) tags.push('<span class="tag custom">Tambahan</span>');

        const transportCell =
          tr && nextStop
            ? `
              <div class="td-tr-main">${escapeHTML(tr.mode)}${tr.duration ? ` · ${escapeHTML(tr.duration)}` : ""}</div>
              <div class="td-tr-sub">${escapeHTML(tr.cost)}${tr.detail ? `${tr.cost ? " — " : ""}${escapeHTML(tr.detail)}` : ""}</div>
              <a style="display:inline-block;margin-top:3px;font-size:0.76rem;font-weight:700;color:var(--accent);text-decoration:none"
                 href="${buildDirMapsURL(stop, nextStop, tr.type)}" target="_blank" rel="noopener noreferrer">Rute Maps ↗</a>
            `
            : `<span style="color:var(--text-3);font-size:0.8rem">—</span>`;

        return `
          <tr data-row-stop="${stop.id}"
              class="${visited ? "is-visited" : ""} ${stop.category === "warning" ? "is-warning" : ""} ${state.activeStopId === stop.id ? "is-highlighted" : ""}"
              style="--day-c:${day.color};cursor:pointer">
            <td class="td-center td-tight" data-no-row-click>
              <input type="checkbox" class="row-check" data-toggle-visit="${stop.id}" ${visited ? "checked" : ""} aria-label="Tandai selesai" />
            </td>
            <td class="td-center td-tight">
              <span class="seq-badge">${stop.seq}</span>
            </td>
            <td class="td-time-col">
              <div class="td-time">${escapeHTML(stop.time)}</div>
              ${stop.duration ? `<div class="td-dur">${escapeHTML(stop.duration)}</div>` : ""}
              ${stop.deadline ? `<div class="td-deadline">Batas: ${escapeHTML(stop.deadline)}</div>` : ""}
            </td>
            <td class="td-main-col">
              <div class="td-title-row">
                <span class="td-title">${escapeHTML(stop.title)}</span>
                ${tags.join("")}
              </div>
              <div class="td-sub">${escapeHTML(stop.placeName)}${stop.area ? ` · ${escapeHTML(stop.area)}` : ""}</div>
              ${stop.description ? `<div class="td-note">${escapeHTML(stop.description)}</div>` : ""}
              ${stop.notes ? `<div class="td-note td-info">Info: ${escapeHTML(stop.notes)}</div>` : ""}
              ${stop.userNote ? `<div class="td-user-note">Catatan: ${escapeHTML(stop.userNote)}</div>` : ""}
              ${stop.food && stop.food.tip ? `<div class="td-food-note">Makan: ${escapeHTML(stop.food.tip)}</div>` : ""}
            </td>
            <td class="td-transport ${tr && nextStop ? "" : "td-empty-mobile"}" data-no-row-click>${transportCell}</td>
            <td class="td-act-col" data-no-row-click>
              <div class="td-actions-stack">
                <div class="td-actions-row">
                  <a class="act-btn maps" href="${buildPlaceMapsURL(stop)}" target="_blank" rel="noopener noreferrer" title="Buka Google Maps">Maps</a>
                  <a class="act-btn food" href="${buildFoodMapsURL(stop)}" target="_blank" rel="noopener noreferrer" title="Cari Makan Sekitar">Makan</a>
                </div>
                <div class="td-actions-row">
                  <button type="button" class="act-btn" data-edit-stop="${stop.id}" title="Edit">Edit</button>
                  <button type="button" class="act-btn danger" data-delete-stop="${stop.id}" title="Hapus">Hapus</button>
                  ${fullIdx > 0 ? `<button type="button" class="act-btn act-sq" data-move-stop="${stop.id}" data-move-dir="up" title="Naikkan urutan">↑</button>` : ""}
                  ${fullIdx < day.stops.length - 1 ? `<button type="button" class="act-btn act-sq" data-move-stop="${stop.id}" data-move-dir="down" title="Turunkan urutan">↓</button>` : ""}
                </div>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    el.timelineList.innerHTML = `
      <div class="table-wrap">
        <table class="clean-table schedule-table">
          <colgroup>
            <col class="col-check" />
            <col class="col-no" />
            <col class="col-time" />
            <col class="col-main" />
            <col class="col-tr" />
            <col class="col-act" />
          </colgroup>
          <thead>
            <tr>
              <th class="td-center td-tight">✓</th>
              <th class="td-center td-tight">No</th>
              <th>Jam (MYT)</th>
              <th>Lokasi & Kegiatan</th>
              <th>Transportasi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>${rowsHTML}</tbody>
        </table>
      </div>
    `;

    // Clicking a row focuses that location on the top map
    el.timelineList.querySelectorAll("tr[data-row-stop]").forEach((tr) => {
      tr.addEventListener("click", (e) => {
        if (e.target.closest("[data-no-row-click]")) return;
        focusStopOnMap(tr.getAttribute("data-row-stop"));
      });
    });

    el.timelineList.querySelectorAll("[data-toggle-visit]").forEach((cb) =>
      cb.addEventListener("change", () => toggleVisited(cb.getAttribute("data-toggle-visit"), day))
    );
    el.timelineList.querySelectorAll("[data-move-stop]").forEach((b) =>
      b.addEventListener("click", () => moveStop(b.getAttribute("data-move-stop"), b.getAttribute("data-move-dir"), day))
    );
    el.timelineList.querySelectorAll("[data-edit-stop]").forEach((b) =>
      b.addEventListener("click", () => {
        const s = day.stops.find((x) => x.id === b.getAttribute("data-edit-stop"));
        if (s) openStopModal(s, day);
      })
    );
    el.timelineList.querySelectorAll("[data-delete-stop]").forEach((b) =>
      b.addEventListener("click", () => deleteStop(b.getAttribute("data-delete-stop"), day))
    );
  }

  async function toggleVisited(stopId, day) {
    const stop = day.stops.find((s) => s.id === stopId);
    if (!stop) return;
    const next = !stop.visited;
    stop.visited = next;

    try {
      if (state.online) {
        await apiFetch(`/api/stops/${encodeURIComponent(stopId)}/visited`, {
          method: "PATCH",
          body: JSON.stringify({ visited: next })
        });
      } else {
        const local = loadJSON(STORAGE_KEYS.VISITED, {});
        if (next) local[stopId] = true;
        else delete local[stopId];
        saveJSON(STORAGE_KEYS.VISITED, local);
      }
      updateClock();
      renderDayView(day);
      showToast(next ? "Ditandai selesai" : "Tanda selesai dibatalkan");
    } catch (err) {
      stop.visited = !next;
      showToast(`Gagal: ${err.message}`);
    }
  }

  async function moveStop(stopId, direction, day) {
    try {
      if (state.online) {
        await apiFetch(`/api/stops/${encodeURIComponent(stopId)}/move`, {
          method: "POST",
          body: JSON.stringify({ direction })
        });
        await loadTripData();
      } else {
        const idx = day.stops.findIndex((s) => s.id === stopId);
        const target = direction === "up" ? idx - 1 : idx + 1;
        if (idx >= 0 && target >= 0 && target < day.stops.length) {
          const tmp = day.stops[idx];
          day.stops[idx] = day.stops[target];
          day.stops[target] = tmp;
          day.stops.forEach((s, i) => (s.seq = i + 1));
        }
      }
      renderDayView(getDayById(day.id));
      showToast(direction === "up" ? "Urutan dinaikkan" : "Urutan diturunkan");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  async function deleteStop(stopId, day) {
    const stop = day.stops.find((s) => s.id === stopId);
    const label = stop ? `"${stop.title}"` : "destinasi ini";
    if (!window.confirm(`Hapus ${label} dari jadwal?`)) return;
    try {
      if (state.online) {
        await apiFetch(`/api/stops/${encodeURIComponent(stopId)}`, { method: "DELETE" });
        await loadTripData();
      } else {
        day.stops = day.stops.filter((s) => s.id !== stopId);
        day.stops.forEach((s, i) => (s.seq = i + 1));
      }
      if (state.activeStopId === stopId) state.activeStopId = null;
      closeModal("stopModal");
      renderDayView(getDayById(day.id));
      updateClock();
      showToast("Destinasi dihapus");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  /* -------------------- Summary View (Clean Tables + Full CRUD) -------------------- */
  function renderSummaryView() {
    const doneStops = getVisitedCount();
    const totalStops = getTotalStops();
    const doneBk = state.data.bookings.filter((b) => b.done).length;
    const totalBk = state.data.bookings.length;
    const metaTitle = (state.data.meta && state.data.meta.title) || "Trip Malaysia";
    const metaDates = (state.data.meta && state.data.meta.dateRange) || "";

    const sevLabels = { danger: "Kritis", warning: "Peringatan", priority: "Prioritas", info: "Info" };

    const warningsRows = state.data.warnings.length
      ? state.data.warnings
          .map(
            (w) => `
        <tr>
          <td class="td-nowrap td-badge-cell" data-label="Tingkat">
            <span class="tag ${escapeHTML(w.severity)}">${escapeHTML(sevLabels[w.severity] || w.severity)}</span>
          </td>
          <td class="td-primary-cell">
            <div class="td-title">${escapeHTML(w.title)}</div>
            ${w.body ? `<div class="td-note">${escapeHTML(w.body)}</div>` : ""}
          </td>
          <td class="td-nowrap td-action-cell">
            <div class="td-actions">
              <button type="button" class="act-btn" data-edit-warning="${w.id}">Edit</button>
              <button type="button" class="act-btn danger" data-del-warning="${w.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
          )
          .join("")
      : `<tr><td colspan="3" class="empty-state">Belum ada peringatan.</td></tr>`;

    const hotelsRows = state.data.hotels.length
      ? state.data.hotels
          .map(
            (h) => `
        <tr>
          <td class="td-primary-cell">
            <div class="td-title">${escapeHTML(h.name)}</div>
            <div class="td-sub">${escapeHTML(h.dates)}${h.nights ? ` (${escapeHTML(h.nights)})` : ""}</div>
            ${h.priceNote ? `<div class="td-note">${escapeHTML(h.priceNote)}</div>` : ""}
          </td>
          <td data-label="Alamat & Catatan">
            ${h.address ? `<div class="td-note" style="margin-top:0">${escapeHTML(h.address)}</div>` : ""}
            ${h.notes ? `<div class="td-note" style="color:var(--text-3)">${escapeHTML(h.notes)}</div>` : ""}
          </td>
          <td data-label="Kode Booking">
            <div class="ref-row">
              <input type="text" class="ref-input" data-hotel-code="${h.id}" value="${escapeHTML(h.bookingCode || "")}" placeholder="Kode booking..." />
              <button type="button" class="btn btn-ghost btn-xs" data-save-hotel="${h.id}">Simpan</button>
            </div>
          </td>
          <td class="td-nowrap td-action-cell">
            <div class="td-actions">
              <a class="act-btn maps" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapsQuery || h.name)}" target="_blank" rel="noopener noreferrer">Maps</a>
              <button type="button" class="act-btn" data-edit-hotel="${h.id}">Edit</button>
              <button type="button" class="act-btn danger" data-del-hotel="${h.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
          )
          .join("")
      : `<tr><td colspan="4" class="empty-state">Belum ada hotel.</td></tr>`;

    const bookingsRows = state.data.bookings.length
      ? state.data.bookings
          .map(
            (b) => `
        <tr class="${b.done ? "is-visited" : ""}">
          <td class="td-center td-check-cell">
            <input type="checkbox" class="row-check bk-check" data-booking-id="${b.id}" ${b.done ? "checked" : ""} />
          </td>
          <td class="td-primary-cell">
            <div class="td-title-row">
              <span class="td-title">${escapeHTML(b.title)}</span>
              ${b.priority ? `<span class="tag ${b.priority === "PRIORITAS" ? "priority" : "custom"}">${escapeHTML(b.priority)}</span>` : ""}
              ${b.checkAgain ? '<span class="tag check">Cek lagi</span>' : ""}
            </div>
            ${b.detail ? `<div class="td-note">${escapeHTML(b.detail)}</div>` : ""}
          </td>
          <td class="td-nowrap" data-label="Jadwal & Estimasi">
            <div style="font-weight:700;font-size:0.84rem">${escapeHTML(b.when)}</div>
            ${b.estimate ? `<div class="td-sub">${escapeHTML(b.estimate)}</div>` : ""}
          </td>
          <td data-label="Referensi / E-Tiket">
            <div class="ref-row">
              <input type="text" class="ref-input" data-booking-ref="${b.id}" value="${escapeHTML(b.bookingRef || "")}" placeholder="Kode e-tiket..." />
              <button type="button" class="btn btn-ghost btn-xs" data-save-ref="${b.id}">Simpan</button>
            </div>
          </td>
          <td class="td-nowrap td-action-cell">
            <div class="td-actions">
              <button type="button" class="act-btn" data-edit-booking="${b.id}">Edit</button>
              <button type="button" class="act-btn danger" data-del-booking="${b.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
          )
          .join("")
      : `<tr><td colspan="5" class="empty-state">Belum ada checklist tiket.</td></tr>`;

    const backupsRows = state.data.backupPlaces.length
      ? state.data.backupPlaces
          .map(
            (bp) => `
        <tr>
          <td class="td-title td-primary-cell">${escapeHTML(bp.name)}</td>
          <td class="td-nowrap" data-label="Area" style="color:var(--text-2)">${escapeHTML(bp.area)}</td>
          <td data-label="Catatan" style="color:var(--text-2)">${escapeHTML(bp.note || "—")}</td>
          <td class="td-nowrap td-action-cell">
            <div class="td-actions">
              <a class="act-btn maps" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bp.query || bp.name)}" target="_blank" rel="noopener noreferrer">Maps</a>
              <button type="button" class="act-btn" data-edit-backup="${bp.id}">Edit</button>
              <button type="button" class="act-btn danger" data-del-backup="${bp.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
          )
          .join("")
      : `<tr><td colspan="4" class="empty-state">Belum ada tempat cadangan.</td></tr>`;

    el.summarySection.innerHTML = `
      <div class="page-head">
        <div>
          <h2>${escapeHTML(metaTitle)}</h2>
          <p>${escapeHTML(metaDates)} • Database: ${escapeHTML(state.dbEngine.toUpperCase())}</p>
        </div>
        <div class="page-head-actions">
          <button type="button" class="btn btn-soft btn-sm" id="btnEditTripMeta">Edit Info Trip</button>
          <a href="/api/export" class="btn btn-ghost btn-sm" download="itinerary-malaysia-backup.json">Backup JSON</a>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${doneStops}/${totalStops}</div>
          <div class="kpi-lbl">Tempat Dikunjungi (${state.data.days.length} hari)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val">${doneBk}/${totalBk}</div>
          <div class="kpi-lbl">Tiket & Persiapan Beres</div>
        </div>
      </div>

      <div class="block-section">
        <div class="block-head">
          <h3 class="block-title">Peringatan Penting</h3>
          <button type="button" class="add-mini-btn" id="btnAddWarning">+ Tambah</button>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table mobile-stack-table">
              <thead>
                <tr><th>Tingkat</th><th>Peringatan & Keterangan</th><th>Aksi</th></tr>
              </thead>
              <tbody>${warningsRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="block-section">
        <div class="block-head">
          <h3 class="block-title">Hotel Menginap</h3>
          <button type="button" class="add-mini-btn" id="btnAddHotel">+ Tambah</button>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table mobile-stack-table">
              <thead>
                <tr><th>Hotel & Tanggal</th><th>Alamat & Catatan</th><th>Kode Booking</th><th>Aksi</th></tr>
              </thead>
              <tbody>${hotelsRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="block-section">
        <div class="block-head">
          <h3 class="block-title">Checklist Tiket & Persiapan</h3>
          <button type="button" class="add-mini-btn" id="btnAddBooking">+ Tambah</button>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table mobile-stack-table mobile-check-table">
              <thead>
                <tr><th class="td-center">✓</th><th>Tiket & Detail</th><th>Jadwal & Estimasi</th><th>Referensi</th><th>Aksi</th></tr>
              </thead>
              <tbody>${bookingsRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="block-section">
        <div class="block-head">
          <h3 class="block-title">Tempat Cadangan (${state.data.backupPlaces.length})</h3>
          <button type="button" class="add-mini-btn" id="btnAddBackup">+ Tambah</button>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table mobile-stack-table">
              <thead>
                <tr><th>Nama Tempat</th><th>Area</th><th>Catatan</th><th>Aksi</th></tr>
              </thead>
              <tbody>${backupsRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:center;padding-top:4px">
        <button type="button" class="btn btn-danger-ghost btn-sm" id="btnResetVisited">Reset Semua Tanda Kunjungan</button>
      </div>
    `;

    document.getElementById("btnEditTripMeta").addEventListener("click", openTripMetaModal);
    document.getElementById("btnAddWarning").addEventListener("click", () => openWarningModal(null));
    document.getElementById("btnAddHotel").addEventListener("click", () => openHotelModal(null));
    document.getElementById("btnAddBooking").addEventListener("click", () => openBookingModal(null));
    document.getElementById("btnAddBackup").addEventListener("click", () => openBackupModal(null));

    el.summarySection.querySelectorAll("[data-edit-warning]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = state.data.warnings.find((x) => x.id === btn.getAttribute("data-edit-warning"));
        if (w) openWarningModal(w);
      });
    });
    el.summarySection.querySelectorAll("[data-del-warning]").forEach((btn) => {
      btn.addEventListener("click", () => deleteWarning(btn.getAttribute("data-del-warning")));
    });

    el.summarySection.querySelectorAll("[data-edit-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = state.data.hotels.find((x) => x.id === btn.getAttribute("data-edit-hotel"));
        if (h) openHotelModal(h);
      });
    });
    el.summarySection.querySelectorAll("[data-del-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => deleteHotel(btn.getAttribute("data-del-hotel")));
    });

    el.summarySection.querySelectorAll("[data-edit-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = state.data.bookings.find((x) => x.id === btn.getAttribute("data-edit-booking"));
        if (b) openBookingModal(b);
      });
    });
    el.summarySection.querySelectorAll("[data-del-booking]").forEach((btn) => {
      btn.addEventListener("click", () => deleteBooking(btn.getAttribute("data-del-booking")));
    });

    el.summarySection.querySelectorAll("[data-edit-backup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bp = state.data.backupPlaces.find((x) => x.id === btn.getAttribute("data-edit-backup"));
        if (bp) openBackupModal(bp);
      });
    });
    el.summarySection.querySelectorAll("[data-del-backup]").forEach((btn) => {
      btn.addEventListener("click", () => deleteBackup(btn.getAttribute("data-del-backup")));
    });

    el.summarySection.querySelectorAll(".bk-check").forEach((cb) => {
      cb.addEventListener("change", async () => {
        const id = cb.getAttribute("data-booking-id");
        const b = state.data.bookings.find((x) => x.id === id);
        if (!b) return;
        b.done = cb.checked;
        try {
          if (state.online) {
            await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ done: b.done }) });
          } else {
            const loc = loadJSON(STORAGE_KEYS.BOOKINGS, {});
            loc[id] = b.done;
            saveJSON(STORAGE_KEYS.BOOKINGS, loc);
          }
          renderSummaryView();
          showToast(b.done ? "Tersimpan" : "Dibatalkan");
        } catch (err) {
          b.done = !b.done;
          showToast(`Gagal: ${err.message}`);
        }
      });
    });

    el.summarySection.querySelectorAll("[data-save-ref]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-save-ref");
        const inp = el.summarySection.querySelector(`[data-booking-ref="${id}"]`);
        const bookingRef = inp ? inp.value.trim() : "";
        const b = state.data.bookings.find((x) => x.id === id);
        if (!b) return;
        try {
          if (state.online) {
            await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ bookingRef }) });
          }
          b.bookingRef = bookingRef;
          showToast("Kode tiket disimpan");
        } catch (err) {
          showToast(`Gagal: ${err.message}`);
        }
      });
    });

    el.summarySection.querySelectorAll("[data-save-hotel]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-save-hotel");
        const inp = el.summarySection.querySelector(`[data-hotel-code="${id}"]`);
        const bookingCode = inp ? inp.value.trim() : "";
        const h = state.data.hotels.find((x) => x.id === id);
        if (!h) return;
        try {
          if (state.online) {
            await apiFetch(`/api/hotels/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ bookingCode }) });
          }
          h.bookingCode = bookingCode;
          showToast("Kode hotel disimpan");
        } catch (err) {
          showToast(`Gagal: ${err.message}`);
        }
      });
    });

    document.getElementById("btnResetVisited").addEventListener("click", async () => {
      if (!window.confirm("Reset semua checklist kunjungan?")) return;
      try {
        if (state.online) await apiFetch("/api/reset-visited", { method: "POST" });
        else saveJSON(STORAGE_KEYS.VISITED, {});
        state.data.days.forEach((d) => d.stops.forEach((s) => (s.visited = false)));
        updateClock();
        renderSummaryView();
        showToast("Checklist direset");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });
  }

  /* -------------------- Expenses View (Clean Tables + Full CRUD) -------------------- */
  function expenseToIDR(exp, rate) {
    const raw = Number(exp.frequency || 1) * Number(exp.unitPrice || 0);
    return exp.currency === "MYR" ? raw * rate : raw;
  }

  function renderExpensesView() {
    const rate = Number((state.data.settings && state.data.settings.myrToIdr) || 3600);
    const expenses = state.data.expenses || [];
    const cats = ["Tiket wisata", "Transport", "Makan", "Hotel", "Lain-lain"];

    const dayNumsSet = new Set(state.data.days.map((d) => Number(d.dayNumber)));
    expenses.forEach((e) => dayNumsSet.add(Number(e.dayNumber)));
    const dayNums = Array.from(dayNumsSet).sort((a, b) => a - b);

    const grandIDR = expenses.reduce((s, e) => s + expenseToIDR(e, rate), 0);
    const grandMYR = rate > 0 ? grandIDR / rate : 0;

    const catTotals = {};
    cats.forEach((c) => (catTotals[c] = 0));

    const recapRows = dayNums
      .map((dayNum) => {
        const dayExps = expenses.filter((e) => Number(e.dayNumber) === dayNum);
        let daySum = 0;
        const cells = cats
          .map((cat) => {
            const v = dayExps.filter((e) => e.category === cat).reduce((s, e) => s + expenseToIDR(e, rate), 0);
            catTotals[cat] += v;
            daySum += v;
            return `<td class="td-right">${v ? formatIDR(v) : "–"}</td>`;
          })
          .join("");
        return `<tr><td class="td-nowrap"><strong>Hari ${dayNum}</strong></td>${cells}<td class="td-right"><strong>${formatIDR(daySum)}</strong></td></tr>`;
      })
      .join("");

    const filtered =
      state.expenseDayFilter === "all"
        ? expenses
        : expenses.filter((e) => String(e.dayNumber) === String(state.expenseDayFilter));

    const filteredSumIDR = filtered.reduce((s, e) => s + expenseToIDR(e, rate), 0);

    const expRowsHTML = filtered.length
      ? filtered
          .map((e) => {
            const idr = expenseToIDR(e, rate);
            const unitTxt = e.currency === "MYR" ? formatMYR(e.unitPrice) : formatIDR(e.unitPrice);
            return `
              <tr>
                <td class="td-nowrap td-exp-day" data-label="Hari"><strong>H${e.dayNumber}</strong></td>
                <td class="td-nowrap td-exp-cat" data-label="Kategori"><span class="tag custom">${escapeHTML(e.category)}</span></td>
                <td class="td-primary-cell">
                  <div class="td-title">${escapeHTML(e.item)}</div>
                  ${e.notes ? `<div class="td-sub">${escapeHTML(e.notes)}</div>` : ""}
                </td>
                <td class="td-nowrap" data-label="Jumlah">${e.frequency} ${escapeHTML(e.unit)}</td>
                <td class="td-right td-time" data-label="Harga Satuan">${unitTxt}</td>
                <td class="td-right td-exp-sub" data-label="Subtotal">
                  <div class="exp-amt">${formatIDR(idr)}</div>
                  <div class="exp-sub">≈ ${formatMYR(idr / rate)}</div>
                </td>
                <td class="td-nowrap td-action-cell">
                  <div class="td-actions">
                    <button type="button" class="act-btn" data-edit-exp="${e.id}">Edit</button>
                    <button type="button" class="act-btn danger" data-del-exp="${e.id}">Hapus</button>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="7" class="empty-state">Belum ada biaya di hari ini.</td></tr>`;

    el.expensesSection.innerHTML = `
      <div class="page-head">
        <div>
          <h2>Biaya Perjalanan</h2>
          <p>Tersimpan di database • Mendukung Rupiah & Ringgit</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenAddExpense">+ Tambah Biaya</button>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${formatIDR(grandIDR)}</div>
          <div class="kpi-lbl">Total Tercatat (IDR)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val">≈ ${formatMYR(grandMYR)}</div>
          <div class="kpi-lbl">Estimasi dalam Ringgit</div>
        </div>
      </div>

      <div class="list-toolbar" style="margin-bottom:12px">
        <div class="rate-pill">
          <span>1 RM = Rp</span>
          <input type="number" id="inputMyrRate" value="${rate}" min="1000" max="20000" step="50" />
          <button type="button" class="btn btn-soft btn-xs" id="btnSaveRate">Simpan</button>
        </div>

        <div class="filter-strip" id="expDayChips">
          <button type="button" class="f-chip ${state.expenseDayFilter === "all" ? "active" : ""}" data-exp-day="all">Semua</button>
          ${dayNums
            .map((n) => `<button type="button" class="f-chip ${String(state.expenseDayFilter) === String(n) ? "active" : ""}" data-exp-day="${n}">H${n}</button>`)
            .join("")}
        </div>
      </div>

      <div class="block-section">
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table mobile-stack-table mobile-exp-table">
              <thead>
                <tr>
                  <th>Hari</th>
                  <th>Kategori</th>
                  <th>Item & Catatan</th>
                  <th>Qty</th>
                  <th class="td-right">Harga Satuan</th>
                  <th class="td-right">Subtotal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>${expRowsHTML}</tbody>
              ${
                filtered.length
                  ? `<tfoot><tr class="tfoot-summary-row"><td colspan="5">TOTAL ${state.expenseDayFilter === "all" ? "SEMUA HARI" : `HARI ${state.expenseDayFilter}`}</td><td class="td-right">${formatIDR(filteredSumIDR)}</td><td></td></tr></tfoot>`
                  : ""
              }
            </table>
          </div>
        </div>
      </div>

      <div class="block-section">
        <div class="block-head">
          <h3 class="block-title">Rekap Biaya per Hari & Kategori</h3>
        </div>
        <div class="table-card">
          <div class="table-wrap">
            <table class="clean-table recap-matrix-table">
              <thead>
                <tr><th>Hari</th>${cats.map((c) => `<th class="td-right">${escapeHTML(c)}</th>`).join("")}<th class="td-right">Total</th></tr>
              </thead>
              <tbody>${recapRows}</tbody>
              <tfoot>
                <tr><td>TOTAL</td>${cats.map((c) => `<td class="td-right">${formatIDR(catTotals[c])}</td>`).join("")}<td class="td-right">${formatIDR(grandIDR)}</td></tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnOpenAddExpense").addEventListener("click", () => openExpenseModal(null));

    document.getElementById("btnSaveRate").addEventListener("click", async () => {
      const val = Number(document.getElementById("inputMyrRate").value);
      if (!Number.isFinite(val) || val < 1000) return showToast("Kurs tidak valid.");
      try {
        if (state.online) await apiFetch("/api/settings", { method: "PATCH", body: JSON.stringify({ myrToIdr: val }) });
        state.data.settings.myrToIdr = Math.round(val);
        renderExpensesView();
        showToast("Kurs disimpan");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    document.getElementById("expDayChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exp-day]");
      if (!btn) return;
      state.expenseDayFilter = btn.getAttribute("data-exp-day");
      renderExpensesView();
    });

    el.expensesSection.querySelectorAll("[data-edit-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exp = state.data.expenses.find((x) => x.id === btn.getAttribute("data-edit-exp"));
        if (exp) openExpenseModal(exp);
      });
    });

    el.expensesSection.querySelectorAll("[data-del-exp]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-exp");
        if (!window.confirm("Hapus catatan biaya ini?")) return;
        try {
          if (state.online) await apiFetch(`/api/expenses/${encodeURIComponent(id)}`, { method: "DELETE" });
          state.data.expenses = state.data.expenses.filter((x) => x.id !== id);
          renderExpensesView();
          showToast("Biaya dihapus");
        } catch (err) {
          showToast(`Gagal: ${err.message}`);
        }
      });
    });
  }

  /* -------------------- Modals Openers & Delete Helpers -------------------- */
  function openModal(id) {
    const node = document.getElementById(id);
    if (!node) return;
    node.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const node = document.getElementById(id);
    if (!node) return;
    node.classList.add("hidden");
    const anyOpen = ALL_MODALS.some((mId) => {
      const m = document.getElementById(mId);
      return m && !m.classList.contains("hidden");
    });
    if (!anyOpen) document.body.style.overflow = "";
  }

  function openTripMetaModal() {
    document.getElementById("metaTripTitle").value = (state.data.meta && state.data.meta.title) || "";
    document.getElementById("metaDateRange").value = (state.data.meta && state.data.meta.dateRange) || "";
    openModal("tripMetaModal");
  }

  function openDayModal(day) {
    el.dayForm.reset();
    if (day) {
      document.getElementById("dayModalTitle").textContent = `Edit Hari ${day.dayNumber}`;
      document.getElementById("dayEditNumber").value = String(day.dayNumber);
      document.getElementById("dayEmoji").value = day.emoji || "";
      document.getElementById("dayColor").value = day.color || "#0284C7";
      document.getElementById("dayTitleInput").value = day.title || "";
      document.getElementById("daySubtitleInput").value = day.subtitle || "";
      document.getElementById("dayDateISO").value = day.dateISO || "";
      document.getElementById("dayShortDate").value = day.shortDate || "";
      document.getElementById("dayFullDate").value = day.fullDate || "";
      document.getElementById("dayNotesInput").value = (day.notes || []).join("\n");
      document.getElementById("daySubmitBtn").textContent = "Simpan Perubahan";
      el.btnDeleteDayInModal.classList.toggle("hidden", state.data.days.length <= 1);
    } else {
      const nextNum = Math.max(0, ...state.data.days.map((d) => Number(d.dayNumber))) + 1;
      document.getElementById("dayModalTitle").textContent = `Tambah Hari ${nextNum}`;
      document.getElementById("dayEditNumber").value = "";
      document.getElementById("dayEmoji").value = "";
      document.getElementById("dayColor").value = "#0284C7";
      document.getElementById("dayTitleInput").value = `Hari ${nextNum}: `;
      document.getElementById("daySubtitleInput").value = "";
      document.getElementById("dayDateISO").value = "";
      document.getElementById("dayShortDate").value = `Hari ${nextNum}`;
      document.getElementById("dayFullDate").value = "";
      document.getElementById("dayNotesInput").value = "";
      document.getElementById("daySubmitBtn").textContent = "Tambah Hari";
      el.btnDeleteDayInModal.classList.add("hidden");
    }
    openModal("dayModal");
  }

  function openStopModal(stop, currentDay) {
    el.stopForm.reset();
    el.geoResults.classList.add("hidden");
    const daySel = document.getElementById("stopDayNumber");
    daySel.innerHTML = state.data.days
      .map((d) => `<option value="${d.dayNumber}">Hari ${d.dayNumber} (${escapeHTML(d.shortDate)})</option>`)
      .join("");

    if (stop) {
      document.getElementById("stopModalTitle").textContent = `Edit Tempat #${stop.seq}`;
      document.getElementById("stopEditId").value = stop.id;
      daySel.value = String(stop.dayNumber || (currentDay && currentDay.dayNumber) || 1);
      document.getElementById("stopIcon").value = stop.icon || "";
      document.getElementById("stopTitle").value = stop.title || "";
      document.getElementById("stopPlaceName").value = stop.placeName || "";
      document.getElementById("stopArea").value = stop.area || "";
      document.getElementById("stopTime").value = stop.time || "";
      document.getElementById("stopDuration").value = stop.duration || "";
      document.getElementById("stopCategory").value = stop.category || "attraction";
      document.getElementById("stopDeadline").value = stop.deadline || "";
      document.getElementById("stopLblPriority").checked = stop.labels.includes("priority");
      document.getElementById("stopLblViral").checked = stop.labels.includes("viral");
      document.getElementById("stopLblCheck").checked = stop.labels.includes("check");
      document.getElementById("stopLat").value = stop.lat;
      document.getElementById("stopLng").value = stop.lng;
      document.getElementById("stopDescription").value = stop.description || "";
      document.getElementById("stopNotes").value = stop.notes || "";
      document.getElementById("stopUserNote").value = stop.userNote || "";
      document.getElementById("stopFoodTip").value = (stop.food && stop.food.tip) || "";
      const tr = stop.transportToNext || {};
      document.getElementById("stopTrMode").value = tr.mode || "";
      document.getElementById("stopTrType").value = tr.type || "drive";
      document.getElementById("stopTrDuration").value = tr.duration || "";
      document.getElementById("stopTrCost").value = tr.cost || "";
      document.getElementById("stopTrDetail").value = tr.detail || "";
      document.getElementById("stopSubmitBtn").textContent = "Simpan Perubahan";
      el.btnDeleteStopInModal.classList.remove("hidden");
    } else {
      const d = currentDay || getDayById(state.activeDayId);
      document.getElementById("stopModalTitle").textContent = `Tambah Tempat ke Hari ${d ? d.dayNumber : 1}`;
      document.getElementById("stopEditId").value = "";
      daySel.value = String(d ? d.dayNumber : 1);
      document.getElementById("stopIcon").value = "";
      document.getElementById("stopCategory").value = "attraction";
      document.getElementById("stopTrType").value = "drive";
      document.getElementById("stopSubmitBtn").textContent = "Tambah ke Peta";
      el.btnDeleteStopInModal.classList.add("hidden");
    }
    openModal("stopModal");
  }

  function openHotelModal(hotel) {
    el.hotelForm.reset();
    el.hotelGeoResults.classList.add("hidden");
    if (hotel) {
      document.getElementById("hotelModalTitle").textContent = "Edit Hotel";
      document.getElementById("hotelEditId").value = hotel.id;
      document.getElementById("hotelName").value = hotel.name || "";
      document.getElementById("hotelDates").value = hotel.dates || "";
      document.getElementById("hotelNights").value = hotel.nights || "";
      document.getElementById("hotelAddress").value = hotel.address || "";
      document.getElementById("hotelLat").value = hotel.lat || "";
      document.getElementById("hotelLng").value = hotel.lng || "";
      document.getElementById("hotelPriceNote").value = hotel.priceNote || "";
      document.getElementById("hotelNotes").value = hotel.notes || "";
      document.getElementById("hotelBookingCode").value = hotel.bookingCode || "";
    } else {
      document.getElementById("hotelModalTitle").textContent = "Tambah Hotel";
      document.getElementById("hotelEditId").value = "";
    }
    openModal("hotelModal");
  }

  async function deleteHotel(id) {
    if (!window.confirm("Hapus hotel ini?")) return;
    try {
      if (state.online) await apiFetch(`/api/hotels/${encodeURIComponent(id)}`, { method: "DELETE" });
      state.data.hotels = state.data.hotels.filter((h) => h.id !== id);
      renderSummaryView();
      showToast("Hotel dihapus");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  function openBookingModal(booking) {
    el.bookingForm.reset();
    if (booking) {
      document.getElementById("bookingModalTitle").textContent = "Edit Tiket / Persiapan";
      document.getElementById("bookingEditId").value = booking.id;
      document.getElementById("bookingTitle").value = booking.title || "";
      document.getElementById("bookingWhen").value = booking.when || "";
      document.getElementById("bookingPriority").value = booking.priority || "WAJIB";
      document.getElementById("bookingEstimate").value = booking.estimate || "";
      document.getElementById("bookingDetail").value = booking.detail || "";
      document.getElementById("bookingRefInput").value = booking.bookingRef || "";
      document.getElementById("bookingCheckAgain").checked = Boolean(booking.checkAgain);
    } else {
      document.getElementById("bookingModalTitle").textContent = "Tambah Tiket / Persiapan";
      document.getElementById("bookingEditId").value = "";
      document.getElementById("bookingPriority").value = "WAJIB";
    }
    openModal("bookingModal");
  }

  async function deleteBooking(id) {
    if (!window.confirm("Hapus item checklist tiket ini?")) return;
    try {
      if (state.online) await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: "DELETE" });
      state.data.bookings = state.data.bookings.filter((b) => b.id !== id);
      renderSummaryView();
      showToast("Item tiket dihapus");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  function openWarningModal(warn) {
    el.warningForm.reset();
    if (warn) {
      document.getElementById("warningModalTitle").textContent = "Edit Peringatan";
      document.getElementById("warningEditId").value = warn.id;
      document.getElementById("warningIcon").value = warn.icon || "";
      document.getElementById("warningSeverity").value = warn.severity || "warning";
      document.getElementById("warningTitle").value = warn.title || "";
      document.getElementById("warningBody").value = warn.body || "";
    } else {
      document.getElementById("warningModalTitle").textContent = "Tambah Peringatan";
      document.getElementById("warningEditId").value = "";
      document.getElementById("warningIcon").value = "";
      document.getElementById("warningSeverity").value = "warning";
    }
    openModal("warningModal");
  }

  async function deleteWarning(id) {
    if (!window.confirm("Hapus peringatan ini?")) return;
    try {
      if (state.online) await apiFetch(`/api/warnings/${encodeURIComponent(id)}`, { method: "DELETE" });
      state.data.warnings = state.data.warnings.filter((w) => w.id !== id);
      renderSummaryView();
      showToast("Peringatan dihapus");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  function openBackupModal(bp) {
    el.backupForm.reset();
    if (bp) {
      document.getElementById("backupModalTitle").textContent = "Edit Tempat Cadangan";
      document.getElementById("backupEditId").value = bp.id;
      document.getElementById("backupName").value = bp.name || "";
      document.getElementById("backupArea").value = bp.area || "";
      document.getElementById("backupNote").value = bp.note || "";
      document.getElementById("backupQuery").value = bp.query || "";
    } else {
      document.getElementById("backupModalTitle").textContent = "Tambah Tempat Cadangan";
      document.getElementById("backupEditId").value = "";
    }
    openModal("backupModal");
  }

  async function deleteBackup(id) {
    if (!window.confirm("Hapus tempat cadangan ini?")) return;
    try {
      if (state.online) await apiFetch(`/api/backup-places/${encodeURIComponent(id)}`, { method: "DELETE" });
      state.data.backupPlaces = state.data.backupPlaces.filter((bp) => bp.id !== id);
      renderSummaryView();
      showToast("Tempat cadangan dihapus");
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    }
  }

  function openExpenseModal(exp) {
    const sel = document.getElementById("expDay");
    sel.innerHTML = state.data.days
      .map((d) => `<option value="${d.dayNumber}">Hari ${d.dayNumber} (${escapeHTML(d.shortDate)})</option>`)
      .join("");
    el.expenseForm.reset();

    if (exp) {
      document.getElementById("expenseModalTitle").textContent = "Edit Biaya";
      document.getElementById("expEditId").value = exp.id;
      if (!Array.from(sel.options).some((o) => Number(o.value) === Number(exp.dayNumber))) {
        sel.insertAdjacentHTML("beforeend", `<option value="${exp.dayNumber}">Hari ${exp.dayNumber}</option>`);
      }
      sel.value = String(exp.dayNumber);
      document.getElementById("expCategory").value = exp.category || "Lain-lain";
      document.getElementById("expItem").value = exp.item || "";
      document.getElementById("expPrice").value = exp.unitPrice;
      document.getElementById("expCurrency").value = exp.currency || "IDR";
      document.getElementById("expFreq").value = exp.frequency || 1;
      document.getElementById("expUnit").value = exp.unit || "kali";
      document.getElementById("expNotes").value = exp.notes || "";
      document.getElementById("expSubmitBtn").textContent = "Simpan Perubahan";
    } else {
      document.getElementById("expenseModalTitle").textContent = "Tambah Biaya";
      document.getElementById("expEditId").value = "";
      document.getElementById("expFreq").value = 1;
      document.getElementById("expUnit").value = "orang";
      document.getElementById("expSubmitBtn").textContent = "Simpan Biaya";
    }
    openModal("expenseModal");
  }

  /* -------------------- Geocode Search Helper -------------------- */
  async function runGeocodeSearch(queryInputId, btnNode, listNode, onPick) {
    const q = document.getElementById(queryInputId).value.trim();
    if (q.length < 2) return showToast("Ketik minimal 2 huruf.");
    const prevText = btnNode.textContent;
    btnNode.textContent = "...";
    try {
      const res = await apiFetch(`/api/geocode?q=${encodeURIComponent(q)}`);
      const items = res.results || [];
      listNode.classList.remove("hidden");
      if (!items.length) {
        listNode.innerHTML = `<div style="font-size:0.78rem;color:var(--text-3)">Tidak ketemu. Tambahkan nama kota (KL / Johor / Ipoh).</div>`;
      } else {
        listNode.innerHTML = items
          .map((it, idx) => `<button type="button" class="geo-item" data-g="${idx}">${escapeHTML(it.displayName)}</button>`)
          .join("");
        listNode.querySelectorAll("[data-g]").forEach((b) =>
          b.addEventListener("click", () => {
            onPick(items[Number(b.getAttribute("data-g"))]);
            listNode.classList.add("hidden");
            showToast("Lokasi terisi");
          })
        );
      }
    } catch (err) {
      showToast(`Gagal: ${err.message}`);
    } finally {
      btnNode.textContent = prevText;
    }
  }

  /* -------------------- Global Event Binding -------------------- */
  function bindEvents() {
    el.loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = el.loginUsername.value.trim();
      const password = el.loginPassword.value;
      el.loginError.classList.add("hidden");
      el.loginSubmitBtn.disabled = true;
      el.loginSubmitBtn.textContent = "Memeriksa...";

      try {
        let ok = false;
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data.error || "Username atau password salah.");
          }
          ok = true;
          state.username = data.username || username;
        } catch (netErr) {
          if (netErr && netErr.message === "Username atau password salah.") throw netErr;
          // Offline fallback check
          if (username === "aku" && password === "jalan") {
            ok = true;
            state.username = username;
            sessionStorage.setItem(STORAGE_KEYS.OFFLINE_AUTH, "1");
          } else {
            throw new Error("Username atau password salah.");
          }
        }

        if (ok) {
          el.loginPassword.value = "";
          await enterAuthenticatedApp();
        }
      } catch (err) {
        el.loginError.textContent = err.message || "Gagal login.";
        el.loginError.classList.remove("hidden");
      } finally {
        el.loginSubmitBtn.disabled = false;
        el.loginSubmitBtn.textContent = "Masuk";
      }
    });

    el.btnLogout.addEventListener("click", async () => {
      try {
        await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
      } catch {}
      sessionStorage.removeItem(STORAGE_KEYS.OFFLINE_AUTH);
      state.data = null;
      showLoginGate("");
      showToast("Anda telah keluar");
    });

    el.themeToggle.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    el.brandHome.addEventListener("click", () => switchSection("itinerary"));

    document.querySelectorAll("[data-section]").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.getAttribute("data-section")));
    });

    el.dayTabs.addEventListener("click", (e) => {
      if (e.target.closest("#btnAddDayTab")) {
        openDayModal(null);
        return;
      }
      const btn = e.target.closest("[data-day-id]");
      if (btn) selectDay(btn.getAttribute("data-day-id"));
    });

    el.btnFitAll.addEventListener("click", () => {
      state.activeStopId = null;
      updateMapStopStripActive("__route__");
      highlightTableRow(null, false);
      if (state.routeMap) state.routeMap.fitAll();
      el.btnFitAll.classList.add("active");
      el.btnFitCity.classList.remove("active");
    });

    el.btnFitCity.addEventListener("click", () => {
      state.activeStopId = null;
      updateMapStopStripActive("__route__");
      highlightTableRow(null, false);
      if (state.routeMap) state.routeMap.fitCity();
      el.btnFitCity.classList.add("active");
      el.btnFitAll.classList.remove("active");
    });

    el.mapStopStrip.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-map-chip]");
      if (!chip) return;
      const val = chip.getAttribute("data-map-chip");
      if (val === "__route__") {
        state.activeStopId = null;
        updateMapStopStripActive("__route__");
        highlightTableRow(null, false);
        if (state.routeMap) state.routeMap.showRoute();
        return;
      }
      focusStopOnMap(val);
    });

    el.btnExpandMap.addEventListener("click", () => {
      state.mapExpanded = !state.mapExpanded;
      el.mapFrame.classList.toggle("is-expanded", state.mapExpanded);
      el.btnExpandMap.textContent = state.mapExpanded ? "Ringkas" : "Luas";
      if (state.routeMap) state.routeMap.invalidateSize();
    });

    el.btnOpenGmapsKey.addEventListener("click", () => {
      document.getElementById("inputGmapsApiKey").value = getConfiguredGmapsKey();
      openModal("gmapsKeyModal");
    });

    el.gmapsKeyForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const keyVal = document.getElementById("inputGmapsApiKey").value.trim();
      try {
        if (state.online) {
          await apiFetch("/api/settings", { method: "PATCH", body: JSON.stringify({ googleMapsApiKey: keyVal }) });
        }
        if (keyVal) localStorage.setItem("mytrip2026_gmaps_key", keyVal);
        else localStorage.removeItem("mytrip2026_gmaps_key");
        if (!state.data.settings) state.data.settings = {};
        state.data.settings.googleMapsApiKey = keyVal;
        closeModal("gmapsKeyModal");
        const day = getDayById(state.activeDayId);
        if (day) renderMapForDay(day);
        showToast(keyVal ? "Google Maps API Key disimpan" : "API Key dihapus");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    el.btnClearGmapsKey.addEventListener("click", async () => {
      document.getElementById("inputGmapsApiKey").value = "";
      try {
        if (state.online) {
          await apiFetch("/api/settings", { method: "PATCH", body: JSON.stringify({ googleMapsApiKey: "" }) });
        }
        localStorage.removeItem("mytrip2026_gmaps_key");
        if (state.data && state.data.settings) state.data.settings.googleMapsApiKey = "";
        closeModal("gmapsKeyModal");
        const day = getDayById(state.activeDayId);
        if (day) renderMapForDay(day);
        showToast("API Key dihapus, kembali ke Google Maps standar");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    el.filterPills.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-filter]");
      if (!chip) return;
      state.filter = chip.getAttribute("data-filter");
      el.filterPills.querySelectorAll(".f-chip").forEach((c) => c.classList.toggle("active", c === chip));
      const day = getDayById(state.activeDayId);
      if (day) renderScheduleTable(day);
    });

    el.btnOpenAddStop.addEventListener("click", () => openStopModal(null, getDayById(state.activeDayId)));

    document.querySelectorAll("[data-close-modal]").forEach((node) => {
      node.addEventListener("click", () => closeModal(node.getAttribute("data-close-modal")));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") ALL_MODALS.forEach(closeModal);
    });

    /* --- Trip Meta Submit --- */
    el.tripMetaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        tripTitle: document.getElementById("metaTripTitle").value.trim(),
        dateRange: document.getElementById("metaDateRange").value.trim()
      };
      try {
        if (state.online) {
          await apiFetch("/api/settings", { method: "PATCH", body: JSON.stringify(payload) });
        }
        state.data.meta.title = payload.tripTitle;
        state.data.meta.dateRange = payload.dateRange;
        applyTripMetaToHeader();
        closeModal("tripMetaModal");
        if (state.activeSection === "summary") renderSummaryView();
        showToast("Info perjalanan disimpan");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Day Submit & Delete --- */
    el.dayForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editNumStr = document.getElementById("dayEditNumber").value.trim();
      const notes = document
        .getElementById("dayNotesInput")
        .value.split("\n")
        .map((x) => x.trim())
        .filter(Boolean);
      const color = document.getElementById("dayColor").value || "#0284C7";
      const payload = {
        emoji: document.getElementById("dayEmoji").value.trim() || "-",
        color,
        colorSoft: hexToSoft(color),
        title: document.getElementById("dayTitleInput").value.trim(),
        subtitle: document.getElementById("daySubtitleInput").value.trim(),
        dateISO: document.getElementById("dayDateISO").value.trim() || "2027-01-06",
        shortDate: document.getElementById("dayShortDate").value.trim() || "Baru",
        fullDate: document.getElementById("dayFullDate").value.trim() || document.getElementById("dayShortDate").value.trim(),
        notes
      };

      try {
        if (editNumStr) {
          const dayNum = Number(editNumStr);
          if (state.online) {
            await apiFetch(`/api/days/${dayNum}`, { method: "PATCH", body: JSON.stringify(payload) });
            await loadTripData();
          } else {
            const d = state.data.days.find((x) => x.dayNumber === dayNum);
            if (d) Object.assign(d, payload);
          }
          closeModal("dayModal");
          renderDayTabs();
          renderDayView(getDayById(`day-${dayNum}`));
          showToast("Hari diperbarui");
        } else {
          let newDayId = null;
          if (state.online) {
            const res = await apiFetch("/api/days", { method: "POST", body: JSON.stringify(payload) });
            newDayId = res.day.id;
            await loadTripData();
          } else {
            const nextNum = Math.max(0, ...state.data.days.map((d) => Number(d.dayNumber))) + 1;
            newDayId = `day-${nextNum}`;
            state.data.days.push(Object.assign({ dayNumber: nextNum, id: newDayId, cityFocusIndices: [], gmapsRoutes: [], stops: [] }, payload));
          }
          closeModal("dayModal");
          selectDay(newDayId);
          updateClock();
          showToast("Hari baru ditambahkan");
        }
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    el.btnDeleteDayInModal.addEventListener("click", async () => {
      const editNumStr = document.getElementById("dayEditNumber").value.trim();
      if (!editNumStr) return;
      const dayNum = Number(editNumStr);
      if (!window.confirm(`Hapus Hari ${dayNum} beserta semua tempat di dalamnya?`)) return;
      try {
        if (state.online) {
          await apiFetch(`/api/days/${dayNum}`, { method: "DELETE" });
          await loadTripData();
        } else {
          if (state.data.days.length <= 1) return showToast("Minimal harus tersisa 1 hari.");
          state.data.days = state.data.days.filter((d) => d.dayNumber !== dayNum);
        }
        closeModal("dayModal");
        const fallbackDay = state.data.days[0];
        if (fallbackDay) selectDay(fallbackDay.id);
        updateClock();
        showToast("Hari dihapus");
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Stop Geocode, Submit & Delete --- */
    el.btnGeoSearch.addEventListener("click", () =>
      runGeocodeSearch("stopGeoQuery", el.btnGeoSearch, el.geoResults, (picked) => {
        document.getElementById("stopLat").value = picked.lat.toFixed(5);
        document.getElementById("stopLng").value = picked.lng.toFixed(5);
        const firstName = picked.displayName.split(",")[0].trim();
        if (!document.getElementById("stopTitle").value) document.getElementById("stopTitle").value = firstName;
        if (!document.getElementById("stopPlaceName").value) document.getElementById("stopPlaceName").value = firstName;
        if (!document.getElementById("stopArea").value) {
          const p = picked.displayName.split(",").map((x) => x.trim());
          document.getElementById("stopArea").value = p.slice(1, 3).join(", ") || "Malaysia";
        }
      })
    );

    el.stopForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("stopEditId").value.trim();
      const dayNumber = Number(document.getElementById("stopDayNumber").value);
      const labels = [];
      if (document.getElementById("stopLblPriority").checked) labels.push("priority");
      if (document.getElementById("stopLblViral").checked) labels.push("viral");
      if (document.getElementById("stopLblCheck").checked) labels.push("check");

      const title = document.getElementById("stopTitle").value.trim();
      const placeName = document.getElementById("stopPlaceName").value.trim() || title;
      const foodTip = document.getElementById("stopFoodTip").value.trim();
      const trMode = document.getElementById("stopTrMode").value.trim();

      const payload = {
        dayNumber,
        icon: document.getElementById("stopIcon").value.trim() || "-",
        title,
        placeName,
        area: document.getElementById("stopArea").value.trim() || "Malaysia",
        time: document.getElementById("stopTime").value.trim(),
        duration: document.getElementById("stopDuration").value.trim(),
        category: document.getElementById("stopCategory").value,
        deadline: document.getElementById("stopDeadline").value.trim(),
        labels,
        lat: Number(document.getElementById("stopLat").value),
        lng: Number(document.getElementById("stopLng").value),
        description: document.getElementById("stopDescription").value.trim(),
        notes: document.getElementById("stopNotes").value.trim(),
        userNote: document.getElementById("stopUserNote").value.trim(),
        food: foodTip ? { tip: foodTip, searchQuery: `halal food near ${placeName} Malaysia` } : null,
        transportToNext: trMode
          ? {
              mode: trMode,
              type: document.getElementById("stopTrType").value || "drive",
              duration: document.getElementById("stopTrDuration").value.trim(),
              cost: document.getElementById("stopTrCost").value.trim(),
              detail: document.getElementById("stopTrDetail").value.trim()
            }
          : null
      };

      try {
        if (editId) {
          if (state.online) {
            await apiFetch(`/api/stops/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            await loadTripData();
          } else {
            let found = null;
            state.data.days.forEach((d) => {
              const idx = d.stops.findIndex((s) => s.id === editId);
              if (idx >= 0) {
                found = d.stops[idx];
                if (d.dayNumber !== dayNumber) {
                  d.stops.splice(idx, 1);
                  d.stops.forEach((s, i) => (s.seq = i + 1));
                }
              }
            });
            if (found) {
              Object.assign(found, payload);
              const target = state.data.days.find((d) => d.dayNumber === dayNumber);
              if (target && !target.stops.includes(found)) {
                found.seq = target.stops.length + 1;
                target.stops.push(found);
              }
            }
          }
          closeModal("stopModal");
          selectDay(`day-${dayNumber}`);
          updateClock();
          showToast("Tempat diperbarui");
        } else {
          if (state.online) {
            await apiFetch(`/api/days/${dayNumber}/stops`, { method: "POST", body: JSON.stringify(payload) });
            await loadTripData();
          } else {
            const target = state.data.days.find((d) => d.dayNumber === dayNumber);
            if (target) {
              target.stops.push(
                Object.assign(
                  { id: "local-" + Date.now(), seq: target.stops.length + 1, isCustom: true, visited: false, mapsQuery: `${placeName} ${payload.area}`, photoQuery: `${placeName} Malaysia` },
                  payload
                )
              );
            }
          }
          closeModal("stopModal");
          selectDay(`day-${dayNumber}`);
          updateClock();
          showToast("Ditambahkan ke peta & tabel");
        }
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    el.btnDeleteStopInModal.addEventListener("click", () => {
      const editId = document.getElementById("stopEditId").value.trim();
      const day = getDayById(state.activeDayId);
      if (editId && day) deleteStop(editId, day);
    });

    /* --- Hotel Geocode & Submit --- */
    el.btnHotelGeoSearch.addEventListener("click", () =>
      runGeocodeSearch("hotelGeoQuery", el.btnHotelGeoSearch, el.hotelGeoResults, (picked) => {
        document.getElementById("hotelLat").value = picked.lat.toFixed(5);
        document.getElementById("hotelLng").value = picked.lng.toFixed(5);
        if (!document.getElementById("hotelName").value) document.getElementById("hotelName").value = picked.displayName.split(",")[0].trim();
        if (!document.getElementById("hotelAddress").value) document.getElementById("hotelAddress").value = picked.displayName;
      })
    );

    el.hotelForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("hotelEditId").value.trim();
      const payload = {
        name: document.getElementById("hotelName").value.trim(),
        dates: document.getElementById("hotelDates").value.trim(),
        nights: document.getElementById("hotelNights").value.trim(),
        address: document.getElementById("hotelAddress").value.trim(),
        lat: Number(document.getElementById("hotelLat").value || 0),
        lng: Number(document.getElementById("hotelLng").value || 0),
        priceNote: document.getElementById("hotelPriceNote").value.trim(),
        notes: document.getElementById("hotelNotes").value.trim(),
        bookingCode: document.getElementById("hotelBookingCode").value.trim()
      };
      try {
        if (editId) {
          if (state.online) {
            const res = await apiFetch(`/api/hotels/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            const idx = state.data.hotels.findIndex((h) => h.id === editId);
            if (idx >= 0) state.data.hotels[idx] = res.hotel;
          } else {
            const h = state.data.hotels.find((x) => x.id === editId);
            if (h) Object.assign(h, payload);
          }
          showToast("Hotel diperbarui");
        } else {
          if (state.online) {
            const res = await apiFetch("/api/hotels", { method: "POST", body: JSON.stringify(payload) });
            state.data.hotels.push(res.hotel);
          } else {
            state.data.hotels.push(Object.assign({ id: "hotel-" + Date.now(), mapsQuery: `${payload.name} ${payload.address}` }, payload));
          }
          showToast("Hotel ditambahkan");
        }
        closeModal("hotelModal");
        renderSummaryView();
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Booking Submit --- */
    el.bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("bookingEditId").value.trim();
      const payload = {
        title: document.getElementById("bookingTitle").value.trim(),
        when: document.getElementById("bookingWhen").value.trim(),
        priority: document.getElementById("bookingPriority").value,
        estimate: document.getElementById("bookingEstimate").value.trim(),
        detail: document.getElementById("bookingDetail").value.trim(),
        bookingRef: document.getElementById("bookingRefInput").value.trim(),
        checkAgain: document.getElementById("bookingCheckAgain").checked
      };
      try {
        if (editId) {
          if (state.online) {
            const res = await apiFetch(`/api/bookings/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            const idx = state.data.bookings.findIndex((b) => b.id === editId);
            if (idx >= 0) state.data.bookings[idx] = res.booking;
          } else {
            const b = state.data.bookings.find((x) => x.id === editId);
            if (b) Object.assign(b, payload);
          }
          showToast("Checklist diperbarui");
        } else {
          if (state.online) {
            const res = await apiFetch("/api/bookings", { method: "POST", body: JSON.stringify(payload) });
            state.data.bookings.push(res.booking);
          } else {
            state.data.bookings.push(Object.assign({ id: "bk-" + Date.now(), done: false }, payload));
          }
          showToast("Checklist ditambahkan");
        }
        closeModal("bookingModal");
        renderSummaryView();
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Warning Submit --- */
    el.warningForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("warningEditId").value.trim();
      const payload = {
        icon: document.getElementById("warningIcon").value.trim() || "-",
        severity: document.getElementById("warningSeverity").value,
        title: document.getElementById("warningTitle").value.trim(),
        body: document.getElementById("warningBody").value.trim()
      };
      try {
        if (editId) {
          if (state.online) {
            const res = await apiFetch(`/api/warnings/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            const idx = state.data.warnings.findIndex((w) => w.id === editId);
            if (idx >= 0) state.data.warnings[idx] = res.warning;
          } else {
            const w = state.data.warnings.find((x) => x.id === editId);
            if (w) Object.assign(w, payload);
          }
          showToast("Peringatan diperbarui");
        } else {
          if (state.online) {
            const res = await apiFetch("/api/warnings", { method: "POST", body: JSON.stringify(payload) });
            state.data.warnings.push(res.warning);
          } else {
            state.data.warnings.push(Object.assign({ id: "warn-" + Date.now() }, payload));
          }
          showToast("Peringatan ditambahkan");
        }
        closeModal("warningModal");
        renderSummaryView();
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Backup Place Submit --- */
    el.backupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("backupEditId").value.trim();
      const name = document.getElementById("backupName").value.trim();
      const area = document.getElementById("backupArea").value.trim();
      const payload = {
        name,
        area,
        note: document.getElementById("backupNote").value.trim(),
        query: document.getElementById("backupQuery").value.trim() || `${name} ${area}`.trim()
      };
      try {
        if (editId) {
          if (state.online) {
            const res = await apiFetch(`/api/backup-places/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            const idx = state.data.backupPlaces.findIndex((bp) => bp.id === editId);
            if (idx >= 0) state.data.backupPlaces[idx] = res.backupPlace;
          } else {
            const bp = state.data.backupPlaces.find((x) => x.id === editId);
            if (bp) Object.assign(bp, payload);
          }
          showToast("Tempat cadangan diperbarui");
        } else {
          if (state.online) {
            const res = await apiFetch("/api/backup-places", { method: "POST", body: JSON.stringify(payload) });
            state.data.backupPlaces.push(res.backupPlace);
          } else {
            state.data.backupPlaces.push(Object.assign({ id: "bp-" + Date.now() }, payload));
          }
          showToast("Tempat cadangan ditambahkan");
        }
        closeModal("backupModal");
        renderSummaryView();
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });

    /* --- Expense Submit (Add & Edit) --- */
    el.expenseForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("expEditId").value.trim();
      const payload = {
        dayNumber: Number(document.getElementById("expDay").value),
        category: document.getElementById("expCategory").value,
        item: document.getElementById("expItem").value.trim(),
        unitPrice: Number(document.getElementById("expPrice").value),
        currency: document.getElementById("expCurrency").value,
        frequency: Number(document.getElementById("expFreq").value) || 1,
        unit: document.getElementById("expUnit").value.trim() || "kali",
        notes: document.getElementById("expNotes").value.trim()
      };
      try {
        if (editId) {
          if (state.online) {
            const res = await apiFetch(`/api/expenses/${encodeURIComponent(editId)}`, { method: "PATCH", body: JSON.stringify(payload) });
            const idx = state.data.expenses.findIndex((x) => x.id === editId);
            if (idx >= 0) state.data.expenses[idx] = res.expense;
          } else {
            const exp = state.data.expenses.find((x) => x.id === editId);
            if (exp) Object.assign(exp, payload);
          }
          showToast("Biaya diperbarui");
        } else {
          if (state.online) {
            const res = await apiFetch("/api/expenses", { method: "POST", body: JSON.stringify(payload) });
            state.data.expenses.push(res.expense);
          } else {
            state.data.expenses.push(Object.assign({ id: "local-" + Date.now() }, payload));
          }
          showToast("Biaya disimpan");
        }
        closeModal("expenseModal");
        renderExpensesView();
      } catch (err) {
        showToast(`Gagal: ${err.message}`);
      }
    });
  }

  /* -------------------- Init & Auth Bootstrap -------------------- */
  async function enterAuthenticatedApp() {
    state.authenticated = true;
    showAppShell();
    await loadTripData();

    const { dateISO } = getMalaysiaDateParts();
    const match = state.data.days.find((d) => d.dateISO === dateISO);
    state.activeDayId = match ? match.id : (state.data.days[0] && state.data.days[0].id) || "day-1";

    updateClock();
    if (!state.clockTimer) {
      state.clockTimer = setInterval(updateClock, 30000);
    }
    switchSection("itinerary");
  }

  async function init() {
    applyTheme(state.theme);
    bindEvents();

    try {
      const res = await fetch("/api/auth/me", { credentials: "same-origin" });
      if (res.ok) {
        const me = await res.json();
        if (me && me.authenticated) {
          state.username = me.username;
          await enterAuthenticatedApp();
          return;
        }
        showLoginGate("");
        return;
      }
    } catch {
      if (sessionStorage.getItem(STORAGE_KEYS.OFFLINE_AUTH) === "1") {
        await enterAuthenticatedApp();
        return;
      }
    }
    showLoginGate("");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
