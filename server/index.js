require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");

const db = require("./db/adapter");
const { applySchema } = require("./db/schema");
const { seedIfEmpty } = require("./db/seed");
const apiRouter = require("./routes/api");

const PORT = parseInt(process.env.PORT || "3000", 10);
const PUBLIC_DIR = path.resolve(__dirname, "../public");

async function createServer() {
  await db.initDB();
  await applySchema(db);
  await seedIfEmpty(db, false);

  const app = express();
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
      referrerPolicy: { policy: "strict-origin-when-cross-origin" }
    })
  );
  app.use(compression());
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  // REST API
  app.use("/api", apiRouter);

  // Frontend static files
  app.use(
    express.static(PUBLIC_DIR, {
      maxAge: process.env.NODE_ENV === "production" ? "1h" : 0
    })
  );

  // Fallback SPA route
  app.get("*", (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, "index.html"));
  });

  // Global error handler
  app.use((err, req, res, next) => {
    console.error("[API ERROR]", err);
    res.status(500).json({
      error: "Terjadi kesalahan pada server.",
      detail: process.env.NODE_ENV === "development" ? err.message : undefined
    });
  });

  return app;
}

if (require.main === module) {
  createServer()
    .then((app) => {
      const server = app.listen(PORT, "0.0.0.0", () => {
        console.log(`\n🇲🇾 Itinerary Malaysia Full-Stack aktif di http://localhost:${PORT}`);
        console.log(`🗄️  Database engine : ${db.getEngine().toUpperCase()}`);
        console.log(`📡 REST API        : http://localhost:${PORT}/api/trip`);
        console.log(`💚 Health check    : http://localhost:${PORT}/api/health\n`);
      });

      const gracefulShutdown = async (signal) => {
        console.log(`\nMenerima ${signal}, menyimpan database & menutup server...`);
        server.close(async () => {
          await db.closeDB();
          process.exit(0);
        });
      };
      process.on("SIGINT", () => gracefulShutdown("SIGINT"));
      process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    })
    .catch((err) => {
      console.error("Gagal menjalankan server:", err);
      process.exit(1);
    });
}

module.exports = { createServer };
