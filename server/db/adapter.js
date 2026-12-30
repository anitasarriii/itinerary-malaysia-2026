// Unified Database Adapter:
// - Otomatis memakai PostgreSQL jika process.env.DATABASE_URL diisi (Render / Railway / Neon / Supabase)
// - Otomatis memakai SQLite file (sql.js, zero native deps) untuk lokal / Docker / Render Disk

const fs = require("fs");
const path = require("path");

let dbEngine = null; // "postgres" | "sqlite"
let pgPool = null;
let sqlDb = null;
let sqliteFilePath = null;
let saveTimer = null;

function convertPgPlaceholdersToSqlite(sql, params = []) {
  const orderedParams = [];
  const convertedSql = sql.replace(/\$(\d+)/g, (_, idxStr) => {
    const idx = parseInt(idxStr, 10) - 1;
    const val = params[idx];
    if (typeof val === "boolean") {
      orderedParams.push(val ? 1 : 0);
    } else if (val === undefined) {
      orderedParams.push(null);
    } else {
      orderedParams.push(val);
    }
    return "?";
  });
  return { convertedSql, orderedParams };
}

function flushSqliteToDisk() {
  if (dbEngine !== "sqlite" || !sqlDb || !sqliteFilePath) return;
  const dir = path.dirname(sqliteFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const data = sqlDb.export();
  const tmpPath = `${sqliteFilePath}.tmp`;
  fs.writeFileSync(tmpPath, Buffer.from(data));
  fs.renameSync(tmpPath, sqliteFilePath);
}

function scheduleSqliteSave() {
  if (dbEngine !== "sqlite") return;
  if (process.env.VERCEL) {
    try {
      flushSqliteToDisk();
    } catch (err) {
      console.error("[DB] Gagal menyimpan file SQLite:", err);
    }
    return;
  }
  if (saveTimer) clearTimeout(saveTimer);
  // Simpan cepat dalam 50ms agar operasi beruntun tetap efisien namun aman
  saveTimer = setTimeout(() => {
    try {
      flushSqliteToDisk();
    } catch (err) {
      console.error("[DB] Gagal menyimpan file SQLite:", err);
    }
  }, 50);
}

async function initDB() {
  if (dbEngine) return { engine: dbEngine };

  const databaseUrl = (process.env.DATABASE_URL || "").trim();

  if (databaseUrl) {
    const { Pool } = require("pg");
    const useSSL =
      process.env.PGSSLMODE !== "disable" &&
      !databaseUrl.includes("localhost") &&
      !databaseUrl.includes("127.0.0.1");

    pgPool = new Pool({
      connectionString: databaseUrl,
      ssl: useSSL ? { rejectUnauthorized: false } : false
    });

    await pgPool.query("SELECT 1");
    dbEngine = "postgres";
    console.log("[DB] Terhubung ke PostgreSQL (DATABASE_URL)");
    return { engine: dbEngine };
  }

  // Fallback: SQLite via sql.js (WASM)
  const initSqlJs = require("sql.js");
  const sqlJsDir = path.dirname(require.resolve("sql.js"));
  const SQL = await initSqlJs({
    locateFile: (file) => path.join(sqlJsDir, file)
  });

  const defaultSqlitePath = process.env.VERCEL
    ? "/tmp/itinerary.sqlite"
    : "./data/itinerary.sqlite";
  sqliteFilePath = path.resolve(
    process.cwd(),
    process.env.SQLITE_PATH || defaultSqlitePath
  );

  if (fs.existsSync(sqliteFilePath)) {
    const fileBuffer = fs.readFileSync(sqliteFilePath);
    sqlDb = new SQL.Database(fileBuffer);
    console.log(`[DB] Memuat database SQLite dari ${sqliteFilePath}`);
  } else {
    sqlDb = new SQL.Database();
    console.log(`[DB] Membuat database SQLite baru di ${sqliteFilePath}`);
  }

  dbEngine = "sqlite";
  return { engine: dbEngine };
}

async function exec(sql) {
  if (dbEngine === "postgres") {
    await pgPool.query(sql);
    return;
  }
  sqlDb.exec(sql);
  flushSqliteToDisk();
}

async function all(sql, params = []) {
  if (dbEngine === "postgres") {
    const res = await pgPool.query(sql, params);
    return res.rows;
  }
  const { convertedSql, orderedParams } = convertPgPlaceholdersToSqlite(sql, params);
  const stmt = sqlDb.prepare(convertedSql);
  stmt.bind(orderedParams);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

async function get(sql, params = []) {
  const rows = await all(sql, params);
  return rows[0] || null;
}

async function run(sql, params = []) {
  if (dbEngine === "postgres") {
    const res = await pgPool.query(sql, params);
    return { rowCount: res.rowCount, rows: res.rows };
  }
  const { convertedSql, orderedParams } = convertPgPlaceholdersToSqlite(sql, params);
  sqlDb.run(convertedSql, orderedParams);
  scheduleSqliteSave();
  return { rowCount: sqlDb.getRowsModified(), rows: [] };
}

function getEngine() {
  return dbEngine;
}

async function closeDB() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (dbEngine === "sqlite" && sqlDb) {
    flushSqliteToDisk();
    sqlDb.close();
    sqlDb = null;
  } else if (dbEngine === "postgres" && pgPool) {
    await pgPool.end();
    pgPool = null;
  }
  dbEngine = null;
}

module.exports = {
  initDB,
  exec,
  all,
  get,
  run,
  getEngine,
  flushSqliteToDisk,
  closeDB
};
