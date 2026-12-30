const crypto = require("crypto");
const db = require("./db/adapter");

const COOKIE_NAME = "itinerary_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari

let cachedSecret = null;

function getCredentials() {
  return {
    username: (process.env.AUTH_USER || "aku").trim(),
    password: (process.env.AUTH_PASS || "jalan").trim()
  };
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function getSessionSecret() {
  if (cachedSecret) return cachedSecret;
  const envSecret = (process.env.SESSION_SECRET || "").trim();
  if (envSecret) {
    cachedSecret = envSecret;
    return cachedSecret;
  }
  if (process.env.VERCEL && !(process.env.DATABASE_URL || "").trim()) {
    const creds = getCredentials();
    cachedSecret = crypto
      .createHash("sha256")
      .update(`itinerary-malaysia-vercel:${creds.username}:${creds.password}:${process.env.VERCEL_PROJECT_ID || "default"}`)
      .digest("hex");
    return cachedSecret;
  }
  const row = await db.get("SELECT value FROM settings WHERE key = $1", ["session_secret"]);
  if (row && row.value) {
    cachedSecret = row.value;
    return cachedSecret;
  }
  const generated = crypto.randomBytes(32).toString("hex");
  await db.run(
    "INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
    ["session_secret", generated]
  );
  cachedSecret = generated;
  return cachedSecret;
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  raw.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx <= 0) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  });
  return out;
}

async function createSessionToken(username) {
  const secret = await getSessionSecret();
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + SESSION_TTL_MS }),
    "utf8"
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

async function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const secret = await getSessionSecret();
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  if (!safeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || !data.u || !data.exp || Date.now() > Number(data.exp)) return null;
    return { username: data.u, exp: Number(data.exp) };
  } catch {
    return null;
  }
}

async function getSessionFromRequest(req) {
  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  return verifySessionToken(token);
}

function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === "production";
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isProd) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clearSessionCookie(res) {
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

async function requireAuth(req, res, next) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return res.status(401).json({
        error: "Silakan login terlebih dahulu.",
        requireLogin: true
      });
    }
    req.user = session;
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getCredentials,
  safeEqual,
  createSessionToken,
  getSessionFromRequest,
  setSessionCookie,
  clearSessionCookie,
  requireAuth
};
