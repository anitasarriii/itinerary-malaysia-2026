require("dotenv").config();
const db = require("./adapter");
const { applySchema } = require("./schema");
const { seedIfEmpty } = require("./seed");

(async () => {
  try {
    await db.initDB();
    await applySchema(db);
    const force = process.argv.includes("--force");
    const result = await seedIfEmpty(db, force);
    console.log("Seed CLI selesai:", result);
    await db.closeDB();
    process.exit(0);
  } catch (err) {
    console.error("Gagal seed database:", err);
    process.exit(1);
  }
})();
