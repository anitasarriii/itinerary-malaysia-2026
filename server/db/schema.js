// Skema tabel relasional (kompatibel penuh untuk PostgreSQL & SQLite)

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,

  `CREATE TABLE IF NOT EXISTS days (
    day_number INTEGER PRIMARY KEY,
    id TEXT NOT NULL UNIQUE,
    date_iso TEXT NOT NULL,
    short_date TEXT NOT NULL,
    full_date TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    color TEXT NOT NULL,
    color_soft TEXT NOT NULL,
    emoji TEXT NOT NULL,
    city_focus_indices TEXT NOT NULL DEFAULT '[]',
    city_focus_label TEXT NOT NULL DEFAULT '',
    gmaps_routes TEXT NOT NULL DEFAULT '[]',
    notes TEXT NOT NULL DEFAULT '[]'
  )`,

  `CREATE TABLE IF NOT EXISTS stops (
    id TEXT PRIMARY KEY,
    day_number INTEGER NOT NULL,
    seq INTEGER NOT NULL,
    time TEXT NOT NULL,
    duration TEXT NOT NULL DEFAULT '',
    deadline TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    place_name TEXT NOT NULL,
    area TEXT NOT NULL DEFAULT '',
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    labels TEXT NOT NULL DEFAULT '[]',
    category TEXT NOT NULL DEFAULT 'attraction',
    icon TEXT NOT NULL DEFAULT '📍',
    description TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    user_note TEXT NOT NULL DEFAULT '',
    food TEXT,
    maps_query TEXT NOT NULL DEFAULT '',
    photo_query TEXT NOT NULL DEFAULT '',
    wiki_title TEXT,
    commons_query TEXT,
    transport_to_next TEXT,
    visited INTEGER NOT NULL DEFAULT 0,
    visited_at TEXT,
    is_custom INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT
  )`,

  `CREATE TABLE IF NOT EXISTS hotels (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    dates TEXT NOT NULL,
    nights TEXT NOT NULL,
    address TEXT NOT NULL,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    price_note TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    maps_query TEXT NOT NULL DEFAULT '',
    photo_query TEXT NOT NULL DEFAULT '',
    booking_code TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    when_text TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'WAJIB',
    estimate TEXT NOT NULL DEFAULT '',
    detail TEXT NOT NULL DEFAULT '',
    check_again INTEGER NOT NULL DEFAULT 0,
    done INTEGER NOT NULL DEFAULT 0,
    booking_ref TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS warnings (
    id TEXT PRIMARY KEY,
    icon TEXT NOT NULL,
    severity TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS backup_places (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    area TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    query TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    day_number INTEGER NOT NULL,
    category TEXT NOT NULL,
    item TEXT NOT NULL,
    frequency REAL NOT NULL DEFAULT 1,
    unit TEXT NOT NULL DEFAULT 'kali',
    unit_price REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'IDR',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT
  )`
];

async function applySchema(db) {
  for (const stmt of SCHEMA_STATEMENTS) {
    await db.exec(stmt);
  }
}

module.exports = { applySchema };
