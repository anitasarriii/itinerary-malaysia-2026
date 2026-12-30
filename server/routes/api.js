const express = require("express");
const crypto = require("crypto");
const db = require("../db/adapter");
const auth = require("../auth");

const router = express.Router();

function safeJsonParse(val, fallback) {
  if (val === null || val === undefined || val === "") return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function makeId(prefix) {
  return `${prefix}-${crypto.randomBytes(4).toString("hex")}`;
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

// Optional PIN protection if EDIT_PIN env var is set
function requireEditPin(req, res, next) {
  const configuredPin = (process.env.EDIT_PIN || "").trim();
  if (!configuredPin) return next();
  const provided = (req.headers["x-edit-pin"] || "").trim();
  if (provided !== configuredPin) {
    return res.status(401).json({ error: "PIN edit diperlukan atau tidak cocok." });
  }
  return next();
}

function formatDayRow(d, stops = []) {
  return {
    dayNumber: Number(d.day_number),
    id: d.id,
    dateISO: d.date_iso,
    shortDate: d.short_date,
    fullDate: d.full_date,
    title: d.title,
    subtitle: d.subtitle,
    color: d.color,
    colorSoft: d.color_soft,
    emoji: d.emoji,
    cityFocusIndices: safeJsonParse(d.city_focus_indices, []),
    cityFocusLabel: d.city_focus_label || "",
    gmapsRoutes: safeJsonParse(d.gmaps_routes, []),
    notes: safeJsonParse(d.notes, []),
    stops
  };
}

function formatStopRow(row) {
  return {
    id: row.id,
    dayNumber: Number(row.day_number),
    seq: Number(row.seq),
    time: row.time,
    duration: row.duration || "",
    deadline: row.deadline || "",
    title: row.title,
    placeName: row.place_name,
    area: row.area || "",
    lat: Number(row.lat),
    lng: Number(row.lng),
    labels: safeJsonParse(row.labels, []),
    category: row.category || "attraction",
    icon: row.icon || "📍",
    description: row.description || "",
    notes: row.notes || "",
    userNote: row.user_note || "",
    food: safeJsonParse(row.food, null),
    mapsQuery: row.maps_query || row.place_name,
    photoQuery: row.photo_query || row.place_name,
    wikiTitle: row.wiki_title || null,
    commonsQuery: row.commons_query || null,
    transportToNext: safeJsonParse(row.transport_to_next, null),
    visited: Boolean(Number(row.visited)),
    visitedAt: row.visited_at || null,
    isCustom: Boolean(Number(row.is_custom)),
    updatedAt: row.updated_at || null
  };
}

function formatHotelRow(h) {
  return {
    id: h.id,
    name: h.name,
    dates: h.dates,
    nights: h.nights,
    address: h.address,
    lat: Number(h.lat || 0),
    lng: Number(h.lng || 0),
    priceNote: h.price_note || "",
    notes: h.notes || "",
    mapsQuery: h.maps_query || h.name,
    photoQuery: h.photo_query || h.name,
    bookingCode: h.booking_code || ""
  };
}

function formatBookingRow(b) {
  return {
    id: b.id,
    title: b.title,
    when: b.when_text,
    priority: b.priority,
    estimate: b.estimate || "",
    detail: b.detail || "",
    checkAgain: Boolean(Number(b.check_again)),
    done: Boolean(Number(b.done)),
    bookingRef: b.booking_ref || ""
  };
}

function formatWarningRow(w) {
  return {
    id: w.id,
    icon: w.icon,
    severity: w.severity,
    title: w.title,
    body: w.body
  };
}

function formatBackupRow(bp) {
  return {
    id: bp.id,
    name: bp.name,
    area: bp.area,
    note: bp.note || "",
    query: bp.query || `${bp.name} ${bp.area}`.trim()
  };
}

function formatExpenseRow(row) {
  return {
    id: row.id,
    dayNumber: Number(row.day_number),
    category: row.category,
    item: row.item,
    frequency: Number(row.frequency || 1),
    unit: row.unit || "kali",
    unitPrice: Number(row.unit_price || 0),
    currency: row.currency || "IDR",
    notes: row.notes || "",
    createdAt: row.created_at || null
  };
}

async function resequenceDayStops(dayNumber) {
  const remaining = await db.all(
    "SELECT id FROM stops WHERE day_number = $1 ORDER BY seq ASC, updated_at ASC",
    [dayNumber]
  );
  for (let i = 0; i < remaining.length; i++) {
    await db.run("UPDATE stops SET seq = $1 WHERE id = $2", [i + 1, remaining[i].id]);
  }
  if (remaining.length > 0) {
    const lastId = remaining[remaining.length - 1].id;
    await db.run("UPDATE stops SET transport_to_next = NULL WHERE id = $1", [lastId]);
  }
}

async function buildFullTripPayload() {
  const [settingsRows, dayRows, stopRows, hotelRows, bookingRows, warningRows, backupRows, expenseRows] =
    await Promise.all([
      db.all("SELECT key, value FROM settings"),
      db.all("SELECT * FROM days ORDER BY day_number ASC"),
      db.all("SELECT * FROM stops ORDER BY day_number ASC, seq ASC"),
      db.all("SELECT * FROM hotels ORDER BY sort_order ASC, id ASC"),
      db.all("SELECT * FROM bookings ORDER BY sort_order ASC, id ASC"),
      db.all("SELECT * FROM warnings ORDER BY sort_order ASC, id ASC"),
      db.all("SELECT * FROM backup_places ORDER BY sort_order ASC, id ASC"),
      db.all("SELECT * FROM expenses ORDER BY day_number ASC, created_at ASC")
    ]);

  const settings = {};
  settingsRows.forEach((r) => {
    settings[r.key] = r.value;
  });

  const stopsByDay = {};
  stopRows.forEach((r) => {
    const dayNum = Number(r.day_number);
    if (!stopsByDay[dayNum]) stopsByDay[dayNum] = [];
    stopsByDay[dayNum].push(formatStopRow(r));
  });

  const days = dayRows.map((d) => formatDayRow(d, stopsByDay[Number(d.day_number)] || []));
  const hotels = hotelRows.map(formatHotelRow);
  const bookings = bookingRows.map(formatBookingRow);
  const warnings = warningRows.map(formatWarningRow);
  const backupPlaces = backupRows.map(formatBackupRow);
  const expenses = expenseRows.map(formatExpenseRow);

  return {
    meta: {
      title: settings.trip_title || "Trip Malaysia 2026–2027",
      dateRange: settings.date_range || "31 Desember 2026 – 5 Januari 2027",
      timezone: "Asia/Kuala_Lumpur",
      startDateISO: (days[0] && days[0].dateISO) || "2026-12-31",
      endDateISO: (days[days.length - 1] && days[days.length - 1].dateISO) || "2027-01-05",
      dbEngine: db.getEngine(),
      pinProtected: Boolean((process.env.EDIT_PIN || "").trim())
    },
    settings: {
      myrToIdr: Number(settings.myr_to_idr || 3600),
      googleMapsApiKey: (process.env.GOOGLE_MAPS_API_KEY || settings.google_maps_api_key || "").trim()
    },
    hotels,
    bookings,
    warnings,
    backupPlaces,
    days,
    expenses
  };
}

/* -------------------- Health & Auth (Public) -------------------- */
router.get("/health", async (req, res) => {
  try {
    const row = await db.get("SELECT COUNT(*) AS stops FROM stops");
    res.json({
      ok: true,
      service: "itinerary-malaysia-2026",
      database: db.getEngine(),
      stopsCount: Number((row && row.stops) || 0),
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

router.get("/auth/me", async (req, res, next) => {
  try {
    const session = await auth.getSessionFromRequest(req);
    if (!session) return res.json({ authenticated: false });
    res.json({ authenticated: true, username: session.username });
  } catch (err) {
    next(err);
  }
});

router.post("/auth/login", async (req, res, next) => {
  try {
    const body = req.body || {};
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const creds = auth.getCredentials();

    if (!auth.safeEqual(username, creds.username) || !auth.safeEqual(password, creds.password)) {
      return res.status(401).json({ error: "Username atau password salah." });
    }

    const token = await auth.createSessionToken(creds.username);
    auth.setSessionCookie(res, token);
    res.json({ ok: true, username: creds.username });
  } catch (err) {
    next(err);
  }
});

router.post("/auth/logout", (req, res) => {
  auth.clearSessionCookie(res);
  res.json({ ok: true });
});

// Semua endpoint di bawah ini wajib login
router.use(auth.requireAuth);

router.get("/trip", async (req, res, next) => {
  try {
    const payload = await buildFullTripPayload();
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

router.get("/export", async (req, res, next) => {
  try {
    const payload = await buildFullTripPayload();
    res.setHeader("Content-Disposition", 'attachment; filename="itinerary-malaysia-backup.json"');
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

/* -------------------- Geocoding & Road Routing Helpers -------------------- */
const routeCache = new Map();

router.get("/route", async (req, res) => {
  const profile = req.query.profile === "foot" ? "foot" : "driving";
  const coords = String(req.query.coords || "").trim();
  if (!/^-?\d+(\.\d+)?,-?\d+(\.\d+)?(;-?\d+(\.\d+)?,-?\d+(\.\d+)?)+$/.test(coords)) {
    return res.status(400).json({ fallback: true, error: "Format koordinat tidak valid." });
  }

  const cacheKey = `${profile}:${coords}`;
  if (routeCache.has(cacheKey)) {
    return res.json(routeCache.get(cacheKey));
  }

  try {
    const url = `https://router.project-osrm.org/route/v1/${profile}/${coords}?overview=full&geometries=geojson`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const response = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "ItineraryMalaysia2026/2.0 (personal travel planner)" }
    });
    clearTimeout(timer);

    if (!response.ok) {
      return res.json({ fallback: true });
    }
    const json = await response.json();
    const route = json.routes && json.routes[0];
    if (!route || !route.geometry || !Array.isArray(route.geometry.coordinates)) {
      return res.json({ fallback: true });
    }

    const payload = {
      fallback: false,
      coordinates: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distanceMeters: Number(route.distance || 0),
      durationSeconds: Number(route.duration || 0)
    };
    if (routeCache.size > 200) routeCache.clear();
    routeCache.set(cacheKey, payload);
    return res.json(payload);
  } catch {
    return res.json({ fallback: true });
  }
});

router.get("/geocode", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (q.length < 2) {
    return res.status(400).json({ error: "Kata kunci pencarian minimal 2 karakter." });
  }
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=my,id,sg&q=${encodeURIComponent(q)}`;
    const response = await fetch(url, {
      headers: {
        "User-Agent": "ItineraryMalaysia2026/2.0 (personal travel planner)",
        "Accept-Language": "id,en"
      }
    });
    if (!response.ok) {
      return res.status(502).json({ error: "Layanan pencarian peta sedang sibuk." });
    }
    const items = await response.json();
    const results = (items || []).map((it) => ({
      displayName: it.display_name,
      lat: Number(it.lat),
      lng: Number(it.lon)
    }));
    res.json({ results });
  } catch (err) {
    res.status(502).json({ error: "Tidak dapat terhubung ke layanan pencari koordinat." });
  }
});

/* -------------------- Days CRUD -------------------- */
router.post("/days", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const title = String(body.title || "").trim();
    if (!title) return res.status(400).json({ error: "Judul hari wajib diisi." });

    const maxRow = await db.get("SELECT MAX(day_number) AS max_day FROM days");
    const requestedNum = parseInt(body.dayNumber, 10);
    const dayNumber =
      Number.isFinite(requestedNum) && requestedNum >= 1
        ? requestedNum
        : Number((maxRow && maxRow.max_day) || 0) + 1;

    const existing = await db.get("SELECT day_number FROM days WHERE day_number = $1", [dayNumber]);
    if (existing) {
      return res.status(409).json({ error: `Hari ${dayNumber} sudah ada.` });
    }

    const id = `day-${dayNumber}`;
    const dateISO = String(body.dateISO || "2027-01-06").trim();
    const shortDate = String(body.shortDate || dateISO).trim();
    const fullDate = String(body.fullDate || shortDate).trim();
    const subtitle = String(body.subtitle || "").trim();
    const color = String(body.color || "#0284C7").trim();
    const colorSoft = String(body.colorSoft || hexToSoft(color)).trim();
    const emoji = String(body.emoji || "🗓️").trim() || "🗓️";
    const notes = Array.isArray(body.notes)
      ? body.notes.map((n) => String(n).trim()).filter(Boolean)
      : [];

    await db.run(
      `INSERT INTO days (
        day_number, id, date_iso, short_date, full_date, title, subtitle,
        color, color_soft, emoji, city_focus_indices, city_focus_label, gmaps_routes, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        dayNumber,
        id,
        dateISO,
        shortDate,
        fullDate,
        title,
        subtitle,
        color,
        colorSoft,
        emoji,
        "[]",
        "",
        "[]",
        JSON.stringify(notes)
      ]
    );

    const created = await db.get("SELECT * FROM days WHERE day_number = $1", [dayNumber]);
    res.status(201).json({ ok: true, day: formatDayRow(created, []) });
  } catch (err) {
    next(err);
  }
});

router.patch("/days/:dayNumber", requireEditPin, async (req, res, next) => {
  try {
    const dayNumber = parseInt(req.params.dayNumber, 10);
    const existing = await db.get("SELECT * FROM days WHERE day_number = $1", [dayNumber]);
    if (!existing) return res.status(404).json({ error: "Hari tidak ditemukan." });

    const body = req.body || {};
    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    if (!title) return res.status(400).json({ error: "Judul hari wajib diisi." });

    const subtitle = body.subtitle !== undefined ? String(body.subtitle).trim() : existing.subtitle;
    const dateISO = body.dateISO !== undefined ? String(body.dateISO).trim() : existing.date_iso;
    const shortDate = body.shortDate !== undefined ? String(body.shortDate).trim() : existing.short_date;
    const fullDate = body.fullDate !== undefined ? String(body.fullDate).trim() : existing.full_date;
    const color = body.color !== undefined ? String(body.color).trim() : existing.color;
    const colorSoft =
      body.colorSoft !== undefined
        ? String(body.colorSoft).trim()
        : body.color !== undefined
        ? hexToSoft(color)
        : existing.color_soft;
    const emoji = body.emoji !== undefined ? String(body.emoji).trim() || "🗓️" : existing.emoji;
    const notes = Array.isArray(body.notes)
      ? JSON.stringify(body.notes.map((n) => String(n).trim()).filter(Boolean))
      : existing.notes;
    const gmapsRoutes = Array.isArray(body.gmapsRoutes)
      ? JSON.stringify(body.gmapsRoutes)
      : existing.gmaps_routes;

    await db.run(
      `UPDATE days
       SET date_iso = $1, short_date = $2, full_date = $3, title = $4, subtitle = $5,
           color = $6, color_soft = $7, emoji = $8, notes = $9, gmaps_routes = $10
       WHERE day_number = $11`,
      [dateISO, shortDate, fullDate, title, subtitle, color, colorSoft, emoji, notes, gmapsRoutes, dayNumber]
    );

    const updated = await db.get("SELECT * FROM days WHERE day_number = $1", [dayNumber]);
    const stopRows = await db.all("SELECT * FROM stops WHERE day_number = $1 ORDER BY seq ASC", [dayNumber]);
    res.json({ ok: true, day: formatDayRow(updated, stopRows.map(formatStopRow)) });
  } catch (err) {
    next(err);
  }
});

router.delete("/days/:dayNumber", requireEditPin, async (req, res, next) => {
  try {
    const dayNumber = parseInt(req.params.dayNumber, 10);
    const existing = await db.get("SELECT day_number FROM days WHERE day_number = $1", [dayNumber]);
    if (!existing) return res.status(404).json({ error: "Hari tidak ditemukan." });

    const cntRow = await db.get("SELECT COUNT(*) AS cnt FROM days");
    if (Number((cntRow && cntRow.cnt) || 0) <= 1) {
      return res.status(400).json({ error: "Minimal harus tersisa 1 hari perjalanan." });
    }

    await db.run("DELETE FROM stops WHERE day_number = $1", [dayNumber]);
    await db.run("DELETE FROM days WHERE day_number = $1", [dayNumber]);
    res.json({ ok: true, deletedDayNumber: dayNumber });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Stops CRUD & Reorder -------------------- */
router.patch("/stops/:id/visited", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id, visited FROM stops WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Destinasi tidak ditemukan." });

    const nextVisited =
      typeof req.body.visited === "boolean" ? req.body.visited : !Boolean(Number(existing.visited));
    const nowISO = new Date().toISOString();

    await db.run(
      "UPDATE stops SET visited = $1, visited_at = $2, updated_at = $3 WHERE id = $4",
      [nextVisited ? 1 : 0, nextVisited ? nowISO : null, nowISO, id]
    );

    res.json({ ok: true, id, visited: nextVisited, visitedAt: nextVisited ? nowISO : null });
  } catch (err) {
    next(err);
  }
});

router.patch("/stops/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM stops WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Destinasi tidak ditemukan." });

    const body = req.body || {};
    const oldDayNumber = Number(existing.day_number);
    let nextDayNumber = oldDayNumber;
    let nextSeq = Number(existing.seq);

    if (body.dayNumber !== undefined && Number(body.dayNumber) !== oldDayNumber) {
      const targetDayNum = parseInt(body.dayNumber, 10);
      const targetDay = await db.get("SELECT day_number FROM days WHERE day_number = $1", [targetDayNum]);
      if (!targetDay) return res.status(404).json({ error: "Hari tujuan tidak ditemukan." });
      const maxRow = await db.get("SELECT MAX(seq) AS max_seq FROM stops WHERE day_number = $1", [targetDayNum]);
      nextDayNumber = targetDayNum;
      nextSeq = Number((maxRow && maxRow.max_seq) || 0) + 1;
    }

    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    if (!title) return res.status(400).json({ error: "Nama kegiatan/tempat wajib diisi." });

    const placeName =
      body.placeName !== undefined
        ? String(body.placeName).trim() || title
        : existing.place_name;
    const area = body.area !== undefined ? String(body.area).trim() : existing.area;
    const time = body.time !== undefined ? String(body.time).trim() : existing.time;
    const duration = body.duration !== undefined ? String(body.duration).trim() : existing.duration;
    const deadline = body.deadline !== undefined ? String(body.deadline).trim() : existing.deadline;
    const icon = body.icon !== undefined ? String(body.icon).trim() || "📍" : existing.icon;
    const category = body.category !== undefined ? String(body.category).trim() || "attraction" : existing.category;
    const description = body.description !== undefined ? String(body.description).trim() : existing.description;
    const notes = body.notes !== undefined ? String(body.notes).trim() : existing.notes;
    const userNote = body.userNote !== undefined ? String(body.userNote).trim() : existing.user_note;
    const labels = Array.isArray(body.labels) ? JSON.stringify(body.labels) : existing.labels;

    let lat = Number(existing.lat);
    let lng = Number(existing.lng);
    if (body.lat !== undefined && body.lng !== undefined) {
      const nLat = Number(body.lat);
      const nLng = Number(body.lng);
      if (!Number.isFinite(nLat) || !Number.isFinite(nLng) || nLat < -90 || nLat > 90 || nLng < -180 || nLng > 180) {
        return res.status(400).json({ error: "Koordinat latitude/longitude tidak valid." });
      }
      lat = nLat;
      lng = nLng;
    }

    let food = existing.food;
    if (body.food !== undefined) {
      if (body.food === null || (typeof body.food === "object" && !String(body.food.tip || "").trim() && !String(body.food.searchQuery || "").trim())) {
        food = null;
      } else if (typeof body.food === "object") {
        food = JSON.stringify({
          tip: String(body.food.tip || "").trim(),
          searchQuery: String(body.food.searchQuery || `halal food near ${placeName} Malaysia`).trim()
        });
      }
    }

    let transportToNext = existing.transport_to_next;
    if (body.transportToNext !== undefined) {
      if (body.transportToNext === null || !String(body.transportToNext.mode || "").trim()) {
        transportToNext = null;
      } else {
        transportToNext = JSON.stringify({
          mode: String(body.transportToNext.mode || "").trim(),
          type: String(body.transportToNext.type || "drive").trim(),
          duration: String(body.transportToNext.duration || "").trim(),
          cost: String(body.transportToNext.cost || "").trim(),
          detail: String(body.transportToNext.detail || "").trim()
        });
      }
    }

    const mapsQuery =
      body.mapsQuery !== undefined
        ? String(body.mapsQuery).trim() || `${placeName} ${area}`.trim()
        : body.placeName !== undefined
        ? `${placeName} ${area}`.trim()
        : existing.maps_query;
    const photoQuery =
      body.photoQuery !== undefined
        ? String(body.photoQuery).trim() || `${placeName} Malaysia`
        : existing.photo_query;

    const nowISO = new Date().toISOString();

    await db.run(
      `UPDATE stops
       SET day_number = $1, seq = $2, time = $3, duration = $4, deadline = $5,
           title = $6, place_name = $7, area = $8, lat = $9, lng = $10,
           labels = $11, category = $12, icon = $13, description = $14,
           notes = $15, user_note = $16, food = $17, maps_query = $18,
           photo_query = $19, transport_to_next = $20, updated_at = $21
       WHERE id = $22`,
      [
        nextDayNumber,
        nextSeq,
        time,
        duration,
        deadline,
        title,
        placeName,
        area,
        lat,
        lng,
        labels,
        category,
        icon,
        description,
        notes,
        userNote,
        food,
        mapsQuery,
        photoQuery,
        transportToNext,
        nowISO,
        id
      ]
    );

    if (nextDayNumber !== oldDayNumber) {
      await resequenceDayStops(oldDayNumber);
      await resequenceDayStops(nextDayNumber);
    }

    const updated = await db.get("SELECT * FROM stops WHERE id = $1", [id]);
    res.json({ ok: true, stop: formatStopRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.post("/stops/:id/move", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const direction = String((req.body && req.body.direction) || "").toLowerCase();
    if (direction !== "up" && direction !== "down") {
      return res.status(400).json({ error: "Arah pemindahan harus 'up' atau 'down'." });
    }

    const existing = await db.get("SELECT id, day_number, seq FROM stops WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Destinasi tidak ditemukan." });

    const stops = await db.all(
      "SELECT id, seq FROM stops WHERE day_number = $1 ORDER BY seq ASC",
      [existing.day_number]
    );
    const idx = stops.findIndex((s) => s.id === id);
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx < 0 || targetIdx < 0 || targetIdx >= stops.length) {
      return res.json({ ok: true, moved: false });
    }

    const a = stops[idx];
    const b = stops[targetIdx];
    await db.run("UPDATE stops SET seq = $1 WHERE id = $2", [b.seq, a.id]);
    await db.run("UPDATE stops SET seq = $1 WHERE id = $2", [a.seq, b.id]);

    res.json({ ok: true, moved: true });
  } catch (err) {
    next(err);
  }
});

router.post("/days/:dayNumber/stops", requireEditPin, async (req, res, next) => {
  try {
    const dayNumber = parseInt(req.params.dayNumber, 10);
    const day = await db.get("SELECT day_number FROM days WHERE day_number = $1", [dayNumber]);
    if (!day) return res.status(404).json({ error: "Hari tidak ditemukan." });

    const body = req.body || {};
    const title = String(body.title || "").trim();
    const placeName = String(body.placeName || title).trim();
    const time = String(body.time || "Fleksibel").trim();
    const lat = Number(body.lat);
    const lng = Number(body.lng);

    if (!title) return res.status(400).json({ error: "Nama kegiatan/tempat wajib diisi." });
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return res.status(400).json({ error: "Koordinat latitude/longitude tidak valid." });
    }

    const maxRow = await db.get("SELECT MAX(seq) AS max_seq FROM stops WHERE day_number = $1", [dayNumber]);
    const nextSeq = Number((maxRow && maxRow.max_seq) || 0) + 1;
    const id = makeId(`d${dayNumber}-c`);
    const nowISO = new Date().toISOString();

    const area = String(body.area || "Malaysia").trim();
    const labels = Array.isArray(body.labels) ? body.labels : [];
    const foodTip =
      body.food && typeof body.food === "object"
        ? String(body.food.tip || "").trim()
        : String(body.foodTip || "").trim();
    const foodObj = {
      tip: foodTip || `Cari restoran/kafe terdekat di sekitar ${placeName}.`,
      searchQuery:
        (body.food && body.food.searchQuery) || `halal food near ${placeName} Malaysia`
    };

    const transportToNext =
      body.transportToNext && String(body.transportToNext.mode || "").trim()
        ? JSON.stringify({
            mode: String(body.transportToNext.mode).trim(),
            type: String(body.transportToNext.type || "drive").trim(),
            duration: String(body.transportToNext.duration || "").trim(),
            cost: String(body.transportToNext.cost || "").trim(),
            detail: String(body.transportToNext.detail || "").trim()
          })
        : null;

    // Jika sebelumnya stop terakhir tidak punya transportToNext, tambahkan konektor default
    const prevStop = await db.get(
      "SELECT id, transport_to_next FROM stops WHERE day_number = $1 AND seq = $2",
      [dayNumber, nextSeq - 1]
    );
    if (prevStop && !prevStop.transport_to_next) {
      const defaultConn = {
        mode: String(body.transportMode || "Grab / Jalan Kaki").trim(),
        type: "drive",
        duration: "Cek estimasi di Maps",
        cost: "Cek tarif Grab",
        detail: `Menuju ${placeName}.`
      };
      await db.run("UPDATE stops SET transport_to_next = $1 WHERE id = $2", [
        JSON.stringify(defaultConn),
        prevStop.id
      ]);
    }

    await db.run(
      `INSERT INTO stops (
        id, day_number, seq, time, duration, deadline, title, place_name, area,
        lat, lng, labels, category, icon, description, notes, user_note, food,
        maps_query, photo_query, wiki_title, commons_query, transport_to_next,
        visited, visited_at, is_custom, updated_at
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26,$27
      )`,
      [
        id,
        dayNumber,
        nextSeq,
        time,
        String(body.duration || "±1 jam").trim(),
        String(body.deadline || "").trim(),
        title,
        placeName,
        area,
        lat,
        lng,
        JSON.stringify(labels),
        String(body.category || "attraction").trim(),
        String(body.icon || "📍").trim() || "📍",
        String(body.description || "Destinasi perjalanan.").trim(),
        String(body.notes || "").trim(),
        String(body.userNote || "").trim(),
        JSON.stringify(foodObj),
        String(body.mapsQuery || `${placeName} ${area}`).trim(),
        String(body.photoQuery || `${placeName} Malaysia`).trim(),
        null,
        `${placeName} Malaysia`,
        transportToNext,
        0,
        null,
        1,
        nowISO
      ]
    );

    const created = await db.get("SELECT * FROM stops WHERE id = $1", [id]);
    res.status(201).json({ ok: true, stop: formatStopRow(created) });
  } catch (err) {
    next(err);
  }
});

router.delete("/stops/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id, day_number FROM stops WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Destinasi tidak ditemukan." });

    await db.run("DELETE FROM stops WHERE id = $1", [id]);
    await resequenceDayStops(existing.day_number);

    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

router.post("/reset-visited", requireEditPin, async (req, res, next) => {
  try {
    await db.run("UPDATE stops SET visited = 0, visited_at = NULL");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Bookings CRUD -------------------- */
router.post("/bookings", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const title = String(body.title || "").trim();
    if (!title) return res.status(400).json({ error: "Nama tiket / persiapan wajib diisi." });

    const maxRow = await db.get("SELECT MAX(sort_order) AS max_ord FROM bookings");
    const nextOrd = Number((maxRow && maxRow.max_ord) || 0) + 1;
    const id = makeId("bk");

    await db.run(
      `INSERT INTO bookings (
        id, title, when_text, priority, estimate, detail, check_again, done, booking_ref, sort_order
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        id,
        title,
        String(body.when || "Sebelum berangkat").trim(),
        String(body.priority || "WAJIB").trim(),
        String(body.estimate || "").trim(),
        String(body.detail || "").trim(),
        body.checkAgain ? 1 : 0,
        body.done ? 1 : 0,
        String(body.bookingRef || "").trim(),
        nextOrd
      ]
    );

    const created = await db.get("SELECT * FROM bookings WHERE id = $1", [id]);
    res.status(201).json({ ok: true, booking: formatBookingRow(created) });
  } catch (err) {
    next(err);
  }
});

router.patch("/bookings/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM bookings WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Item pemesanan tidak ditemukan." });

    const body = req.body || {};
    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    if (!title) return res.status(400).json({ error: "Nama tiket / persiapan wajib diisi." });

    const whenText = body.when !== undefined ? String(body.when).trim() : existing.when_text;
    const priority = body.priority !== undefined ? String(body.priority).trim() : existing.priority;
    const estimate = body.estimate !== undefined ? String(body.estimate).trim() : existing.estimate;
    const detail = body.detail !== undefined ? String(body.detail).trim() : existing.detail;
    const checkAgain =
      typeof body.checkAgain === "boolean" ? (body.checkAgain ? 1 : 0) : Number(existing.check_again);
    const done =
      typeof body.done === "boolean" ? (body.done ? 1 : 0) : Number(existing.done);
    const bookingRef =
      body.bookingRef !== undefined ? String(body.bookingRef).trim() : existing.booking_ref;

    await db.run(
      `UPDATE bookings
       SET title = $1, when_text = $2, priority = $3, estimate = $4,
           detail = $5, check_again = $6, done = $7, booking_ref = $8
       WHERE id = $9`,
      [title, whenText, priority, estimate, detail, checkAgain, done, bookingRef, id]
    );

    const updated = await db.get("SELECT * FROM bookings WHERE id = $1", [id]);
    res.json({ ok: true, booking: formatBookingRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete("/bookings/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id FROM bookings WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Item pemesanan tidak ditemukan." });

    await db.run("DELETE FROM bookings WHERE id = $1", [id]);
    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Hotels CRUD -------------------- */
router.post("/hotels", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || "").trim();
    if (!name) return res.status(400).json({ error: "Nama hotel wajib diisi." });

    const maxRow = await db.get("SELECT MAX(sort_order) AS max_ord FROM hotels");
    const nextOrd = Number((maxRow && maxRow.max_ord) || 0) + 1;
    const id = makeId("hotel");
    const address = String(body.address || "").trim();
    const lat = Number.isFinite(Number(body.lat)) ? Number(body.lat) : 0;
    const lng = Number.isFinite(Number(body.lng)) ? Number(body.lng) : 0;

    await db.run(
      `INSERT INTO hotels (
        id, name, dates, nights, address, lat, lng, price_note, notes, maps_query, photo_query, booking_code, sort_order
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [
        id,
        name,
        String(body.dates || "").trim(),
        String(body.nights || "1 malam").trim(),
        address,
        lat,
        lng,
        String(body.priceNote || "").trim(),
        String(body.notes || "").trim(),
        String(body.mapsQuery || `${name} ${address}`).trim(),
        String(body.photoQuery || name).trim(),
        String(body.bookingCode || "").trim(),
        nextOrd
      ]
    );

    const created = await db.get("SELECT * FROM hotels WHERE id = $1", [id]);
    res.status(201).json({ ok: true, hotel: formatHotelRow(created) });
  } catch (err) {
    next(err);
  }
});

router.patch("/hotels/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM hotels WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Hotel tidak ditemukan." });

    const body = req.body || {};
    const name = body.name !== undefined ? String(body.name).trim() : existing.name;
    if (!name) return res.status(400).json({ error: "Nama hotel wajib diisi." });

    const dates = body.dates !== undefined ? String(body.dates).trim() : existing.dates;
    const nights = body.nights !== undefined ? String(body.nights).trim() : existing.nights;
    const address = body.address !== undefined ? String(body.address).trim() : existing.address;
    const lat = body.lat !== undefined && Number.isFinite(Number(body.lat)) ? Number(body.lat) : Number(existing.lat);
    const lng = body.lng !== undefined && Number.isFinite(Number(body.lng)) ? Number(body.lng) : Number(existing.lng);
    const priceNote = body.priceNote !== undefined ? String(body.priceNote).trim() : existing.price_note;
    const notes = body.notes !== undefined ? String(body.notes).trim() : existing.notes;
    const mapsQuery =
      body.mapsQuery !== undefined
        ? String(body.mapsQuery).trim() || `${name} ${address}`.trim()
        : body.name !== undefined || body.address !== undefined
        ? `${name} ${address}`.trim()
        : existing.maps_query;
    const bookingCode =
      body.bookingCode !== undefined ? String(body.bookingCode).trim() : existing.booking_code;

    await db.run(
      `UPDATE hotels
       SET name = $1, dates = $2, nights = $3, address = $4, lat = $5, lng = $6,
           price_note = $7, notes = $8, maps_query = $9, booking_code = $10
       WHERE id = $11`,
      [name, dates, nights, address, lat, lng, priceNote, notes, mapsQuery, bookingCode, id]
    );

    const updated = await db.get("SELECT * FROM hotels WHERE id = $1", [id]);
    res.json({ ok: true, hotel: formatHotelRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete("/hotels/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id FROM hotels WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Hotel tidak ditemukan." });

    await db.run("DELETE FROM hotels WHERE id = $1", [id]);
    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Warnings CRUD -------------------- */
router.post("/warnings", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const title = String(body.title || "").trim();
    const textBody = String(body.body || "").trim();
    if (!title) return res.status(400).json({ error: "Judul peringatan wajib diisi." });

    const maxRow = await db.get("SELECT MAX(sort_order) AS max_ord FROM warnings");
    const nextOrd = Number((maxRow && maxRow.max_ord) || 0) + 1;
    const id = makeId("warn");
    const allowedSev = ["danger", "warning", "priority", "info"];
    const severity = allowedSev.includes(body.severity) ? body.severity : "warning";
    const icon = String(body.icon || "⚠️").trim() || "⚠️";

    await db.run(
      "INSERT INTO warnings (id, icon, severity, title, body, sort_order) VALUES ($1,$2,$3,$4,$5,$6)",
      [id, icon, severity, title, textBody, nextOrd]
    );

    const created = await db.get("SELECT * FROM warnings WHERE id = $1", [id]);
    res.status(201).json({ ok: true, warning: formatWarningRow(created) });
  } catch (err) {
    next(err);
  }
});

router.patch("/warnings/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM warnings WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Peringatan tidak ditemukan." });

    const body = req.body || {};
    const title = body.title !== undefined ? String(body.title).trim() : existing.title;
    if (!title) return res.status(400).json({ error: "Judul peringatan wajib diisi." });

    const textBody = body.body !== undefined ? String(body.body).trim() : existing.body;
    const allowedSev = ["danger", "warning", "priority", "info"];
    const severity =
      body.severity !== undefined && allowedSev.includes(body.severity)
        ? body.severity
        : existing.severity;
    const icon = body.icon !== undefined ? String(body.icon).trim() || "⚠️" : existing.icon;

    await db.run(
      "UPDATE warnings SET icon = $1, severity = $2, title = $3, body = $4 WHERE id = $5",
      [icon, severity, title, textBody, id]
    );

    const updated = await db.get("SELECT * FROM warnings WHERE id = $1", [id]);
    res.json({ ok: true, warning: formatWarningRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete("/warnings/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id FROM warnings WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Peringatan tidak ditemukan." });

    await db.run("DELETE FROM warnings WHERE id = $1", [id]);
    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Backup Places CRUD -------------------- */
router.post("/backup-places", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || "").trim();
    if (!name) return res.status(400).json({ error: "Nama tempat cadangan wajib diisi." });

    const area = String(body.area || "Malaysia").trim();
    const note = String(body.note || "").trim();
    const query = String(body.query || `${name} ${area}`).trim();
    const maxRow = await db.get("SELECT MAX(sort_order) AS max_ord FROM backup_places");
    const nextOrd = Number((maxRow && maxRow.max_ord) || 0) + 1;
    const id = makeId("bp");

    await db.run(
      "INSERT INTO backup_places (id, name, area, note, query, sort_order) VALUES ($1,$2,$3,$4,$5,$6)",
      [id, name, area, note, query, nextOrd]
    );

    const created = await db.get("SELECT * FROM backup_places WHERE id = $1", [id]);
    res.status(201).json({ ok: true, backupPlace: formatBackupRow(created) });
  } catch (err) {
    next(err);
  }
});

router.patch("/backup-places/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM backup_places WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Tempat cadangan tidak ditemukan." });

    const body = req.body || {};
    const name = body.name !== undefined ? String(body.name).trim() : existing.name;
    if (!name) return res.status(400).json({ error: "Nama tempat cadangan wajib diisi." });

    const area = body.area !== undefined ? String(body.area).trim() : existing.area;
    const note = body.note !== undefined ? String(body.note).trim() : existing.note;
    const query =
      body.query !== undefined
        ? String(body.query).trim() || `${name} ${area}`.trim()
        : existing.query;

    await db.run(
      "UPDATE backup_places SET name = $1, area = $2, note = $3, query = $4 WHERE id = $5",
      [name, area, note, query, id]
    );

    const updated = await db.get("SELECT * FROM backup_places WHERE id = $1", [id]);
    res.json({ ok: true, backupPlace: formatBackupRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete("/backup-places/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id FROM backup_places WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Tempat cadangan tidak ditemukan." });

    await db.run("DELETE FROM backup_places WHERE id = $1", [id]);
    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Expenses Tracker (Biaya per Hari) -------------------- */
router.get("/expenses", async (req, res, next) => {
  try {
    const rows = await db.all("SELECT * FROM expenses ORDER BY day_number ASC, created_at ASC");
    res.json({ expenses: rows.map(formatExpenseRow) });
  } catch (err) {
    next(err);
  }
});

router.post("/expenses", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const dayNumber = Math.max(1, parseInt(body.dayNumber, 10) || 1);
    const category = String(body.category || "Lain-lain").trim();
    const item = String(body.item || "").trim();
    const frequency = Math.max(0.1, Number(body.frequency || 1));
    const unit = String(body.unit || "kali").trim();
    const unitPrice = Math.max(0, Number(body.unitPrice || 0));
    const currency = body.currency === "MYR" ? "MYR" : "IDR";
    const notes = String(body.notes || "").trim();

    if (!item) return res.status(400).json({ error: "Nama item biaya wajib diisi." });

    const id = makeId("exp");
    const nowISO = new Date().toISOString();

    await db.run(
      `INSERT INTO expenses (
        id, day_number, category, item, frequency, unit, unit_price, currency, notes, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [id, dayNumber, category, item, frequency, unit, unitPrice, currency, notes, nowISO]
    );

    const created = await db.get("SELECT * FROM expenses WHERE id = $1", [id]);
    res.status(201).json({ ok: true, expense: formatExpenseRow(created) });
  } catch (err) {
    next(err);
  }
});

router.patch("/expenses/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT * FROM expenses WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Item biaya tidak ditemukan." });

    const body = req.body || {};
    const dayNumber =
      body.dayNumber !== undefined
        ? Math.max(1, parseInt(body.dayNumber, 10) || 1)
        : Number(existing.day_number);
    const category = body.category !== undefined ? String(body.category).trim() : existing.category;
    const item = body.item !== undefined ? String(body.item).trim() : existing.item;
    if (!item) return res.status(400).json({ error: "Nama item biaya wajib diisi." });

    const frequency =
      body.frequency !== undefined ? Math.max(0.1, Number(body.frequency)) : Number(existing.frequency);
    const unit = body.unit !== undefined ? String(body.unit).trim() : existing.unit;
    const unitPrice =
      body.unitPrice !== undefined ? Math.max(0, Number(body.unitPrice)) : Number(existing.unit_price);
    const currency =
      body.currency !== undefined ? (body.currency === "MYR" ? "MYR" : "IDR") : existing.currency;
    const notes = body.notes !== undefined ? String(body.notes).trim() : existing.notes;

    await db.run(
      `UPDATE expenses
       SET day_number = $1, category = $2, item = $3, frequency = $4,
           unit = $5, unit_price = $6, currency = $7, notes = $8
       WHERE id = $9`,
      [dayNumber, category, item, frequency, unit, unitPrice, currency, notes, id]
    );

    const updated = await db.get("SELECT * FROM expenses WHERE id = $1", [id]);
    res.json({ ok: true, expense: formatExpenseRow(updated) });
  } catch (err) {
    next(err);
  }
});

router.delete("/expenses/:id", requireEditPin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.get("SELECT id FROM expenses WHERE id = $1", [id]);
    if (!existing) return res.status(404).json({ error: "Item biaya tidak ditemukan." });

    await db.run("DELETE FROM expenses WHERE id = $1", [id]);
    res.json({ ok: true, deletedId: id });
  } catch (err) {
    next(err);
  }
});

/* -------------------- Settings (Trip Meta & Kurs MYR -> IDR) -------------------- */
router.patch("/settings", requireEditPin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const result = { ok: true };

    if (body.myrToIdr !== undefined) {
      const myrToIdr = Number(body.myrToIdr);
      if (!Number.isFinite(myrToIdr) || myrToIdr < 1000 || myrToIdr > 20000) {
        return res.status(400).json({ error: "Kurs MYR ke IDR tidak valid (harus 1.000 – 20.000)." });
      }
      await db.run(
        "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
        ["myr_to_idr", String(Math.round(myrToIdr))]
      );
      result.myrToIdr = Math.round(myrToIdr);
    }

    if (body.tripTitle !== undefined) {
      const tripTitle = String(body.tripTitle).trim();
      if (!tripTitle) return res.status(400).json({ error: "Judul perjalanan tidak boleh kosong." });
      await db.run(
        "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
        ["trip_title", tripTitle]
      );
      result.tripTitle = tripTitle;
    }

    if (body.dateRange !== undefined) {
      const dateRange = String(body.dateRange).trim();
      await db.run(
        "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
        ["date_range", dateRange]
      );
      result.dateRange = dateRange;
    }

    if (body.googleMapsApiKey !== undefined) {
      const keyVal = String(body.googleMapsApiKey).trim();
      await db.run(
        "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
        ["google_maps_api_key", keyVal]
      );
      result.googleMapsApiKey = keyVal;
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
