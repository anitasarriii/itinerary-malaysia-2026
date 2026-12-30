// Seed otomatis database dari data awal (RUNDOWN NEW + Biaya Lengkap per Hari)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function loadInitialTripData() {
  // Baca data.js yang sudah terverifikasi koordinatnya (dari public/fallback-data.js atau root data.js)
  const candidates = [
    path.resolve(__dirname, "../../public/fallback-data.js"),
    path.resolve(__dirname, "../../data.js")
  ];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) {
    throw new Error("File data awal itinerary tidak ditemukan.");
  }
  const code = fs.readFileSync(filePath, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window.TRIP_DATA;
}

// Data biaya awal sesuai sheet Excel "Biaya Lengkap per Hari" & "Jadwal Pemesanan"
const INITIAL_EXPENSES = [
  {
    id: "exp-1",
    day_number: 1,
    category: "Transport",
    item: "Tiket Ferry Batam → Stulang Laut (otw)",
    frequency: 1,
    unit: "tiket",
    unit_price: 600000,
    currency: "IDR",
    notes: "Dari catatan Excel (mulai ±RM60–77 — cek lagi harga resmi)"
  },
  {
    id: "exp-2",
    day_number: 1,
    category: "Transport",
    item: "Estimasi Grab di Johor (Hari 1)",
    frequency: 1,
    unit: "paket",
    unit_price: 200000,
    currency: "IDR",
    notes: "Dari catatan Excel"
  },
  {
    id: "exp-3",
    day_number: 1,
    category: "Hotel",
    item: "Hotel Grand Medini (Malam 1 — 31 Des)",
    frequency: 1,
    unit: "malam",
    unit_price: 600000,
    currency: "IDR",
    notes: "Catatan Excel: Rp600.000/malam"
  },
  {
    id: "exp-4",
    day_number: 2,
    category: "Transport",
    item: "Bus Mayang Sari Johor → KL (08.00)",
    frequency: 1,
    unit: "orang",
    unit_price: 210000,
    currency: "IDR",
    notes: "Catatan Excel: Rp210.000/orang (ubah frekuensi sesuai jumlah orang)"
  },
  {
    id: "exp-5",
    day_number: 2,
    category: "Hotel",
    item: "Meridin Sovo Apartments by STAY (1–2 Jan, 1 malam)",
    frequency: 1,
    unit: "malam",
    unit_price: 0,
    currency: "IDR",
    notes: "Meridin Sovo Couple Room 4 W Co-Living By STAY • Telp: +60177930388"
  },
  {
    id: "exp-7",
    day_number: 3,
    category: "Hotel",
    item: "The Riv @ Riveria City by Guestonic (2–4 Jan, 2 malam)",
    frequency: 1,
    unit: "paket",
    unit_price: 0,
    currency: "IDR",
    notes: "Check-in 2 Jan, Check-out 4 Jan (2 malam) — isi total harga booking"
  },
  {
    id: "exp-6",
    day_number: 5,
    category: "Hotel",
    item: "Hotel Grand Medini (Malam 2 — 4 Jan)",
    frequency: 1,
    unit: "malam",
    unit_price: 600000,
    currency: "IDR",
    notes: "Catatan Excel: Rp600.000/malam"
  }
];

async function seedIfEmpty(db, forceReset = false) {
  const existing = await db.get("SELECT COUNT(*) AS cnt FROM days");
  const count = existing ? Number(existing.cnt || 0) : 0;

  if (count > 0 && !forceReset) {
    return { seeded: false, count };
  }

  if (forceReset) {
    await db.run("DELETE FROM stops");
    await db.run("DELETE FROM days");
    await db.run("DELETE FROM hotels");
    await db.run("DELETE FROM bookings");
    await db.run("DELETE FROM warnings");
    await db.run("DELETE FROM backup_places");
    await db.run("DELETE FROM expenses");
    await db.run("DELETE FROM settings");
  }

  const data = loadInitialTripData();
  const nowISO = new Date().toISOString();

  // 1. Settings
  const defaultSettings = [
    ["myr_to_idr", "3600"],
    ["trip_title", data.meta.title],
    ["date_range", data.meta.dateRange]
  ];
  for (const [k, v] of defaultSettings) {
    await db.run(
      "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
      [k, v]
    );
  }

  // 2. Days & Stops
  for (const day of data.days) {
    await db.run(
      `INSERT INTO days (
        day_number, id, date_iso, short_date, full_date, title, subtitle,
        color, color_soft, emoji, city_focus_indices, city_focus_label, gmaps_routes, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        day.dayNumber,
        day.id,
        day.dateISO,
        day.shortDate,
        day.fullDate,
        day.title,
        day.subtitle,
        day.color,
        day.colorSoft,
        day.emoji,
        JSON.stringify(day.cityFocusIndices || []),
        day.cityFocusLabel || "",
        JSON.stringify(day.gmapsRoutes || []),
        JSON.stringify(day.notes || [])
      ]
    );

    for (const stop of day.stops) {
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
          stop.id,
          day.dayNumber,
          stop.seq,
          stop.time,
          stop.duration || "",
          stop.deadline || "",
          stop.title,
          stop.placeName,
          stop.area || "",
          stop.lat,
          stop.lng,
          JSON.stringify(stop.labels || []),
          stop.category || "attraction",
          stop.icon || "📍",
          stop.description || "",
          stop.notes || "",
          "",
          stop.food ? JSON.stringify(stop.food) : null,
          stop.mapsQuery || stop.placeName,
          stop.photoQuery || stop.placeName,
          stop.wikiTitle || null,
          stop.commonsQuery || null,
          stop.transportToNext ? JSON.stringify(stop.transportToNext) : null,
          0,
          null,
          0,
          nowISO
        ]
      );
    }
  }

  // 3. Hotels
  for (let i = 0; i < data.hotels.length; i++) {
    const h = data.hotels[i];
    await db.run(
      `INSERT INTO hotels (
        id, name, dates, nights, address, lat, lng, price_note, notes, maps_query, photo_query, booking_code, sort_order
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [
        h.id,
        h.name,
        h.dates,
        h.nights,
        h.address,
        h.lat,
        h.lng,
        h.priceNote || "",
        h.notes || "",
        h.mapsQuery || "",
        h.photoQuery || "",
        "",
        i + 1
      ]
    );
  }

  // 4. Bookings
  for (let i = 0; i < data.bookings.length; i++) {
    const b = data.bookings[i];
    await db.run(
      `INSERT INTO bookings (
        id, title, when_text, priority, estimate, detail, check_again, done, booking_ref, sort_order
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        b.id,
        b.title,
        b.when,
        b.priority,
        b.estimate || "",
        b.detail || "",
        b.checkAgain ? 1 : 0,
        0,
        "",
        i + 1
      ]
    );
  }

  // 5. Warnings
  for (let i = 0; i < data.warnings.length; i++) {
    const w = data.warnings[i];
    await db.run(
      `INSERT INTO warnings (id, icon, severity, title, body, sort_order) VALUES ($1,$2,$3,$4,$5,$6)`,
      [`warn-${i + 1}`, w.icon, w.severity, w.title, w.body, i + 1]
    );
  }

  // 6. Backup Places
  for (let i = 0; i < data.backupPlaces.length; i++) {
    const bp = data.backupPlaces[i];
    await db.run(
      `INSERT INTO backup_places (id, name, area, note, query, sort_order) VALUES ($1,$2,$3,$4,$5,$6)`,
      [`bp-${i + 1}`, bp.name, bp.area, bp.note || "", bp.query || "", i + 1]
    );
  }

  // 7. Initial Expenses
  for (const exp of INITIAL_EXPENSES) {
    await db.run(
      `INSERT INTO expenses (
        id, day_number, category, item, frequency, unit, unit_price, currency, notes, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        exp.id,
        exp.day_number,
        exp.category,
        exp.item,
        exp.frequency,
        exp.unit,
        exp.unit_price,
        exp.currency,
        exp.notes,
        nowISO
      ]
    );
  }

  db.flushSqliteToDisk();
  console.log("[DB] Seed awal selesai: 6 hari, 46 destinasi, 2 hotel, 10 pesanan, 6 biaya awal.");
  return { seeded: true, count: data.days.length };
}

module.exports = { seedIfEmpty };
