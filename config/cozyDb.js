const mongoose = require("mongoose");

// Agar .env mein COZY_MONGO_URI doge toh wo use hoga, warna same cluster mein 'cozydrop_db' naam ka alag DB ban jayega
const cozyDb = mongoose.createConnection(
  process.env.COZY_MONGO_URI || process.env.MONGO_URI,
  { dbName: "cozydrop_db" }
);

cozyDb.on("connected", () => {
  console.log("✅ Separate MongoDB Connected: cozydrop_db");
});

cozyDb.on("error", (err) => {
  console.error("❌ CozyDrop DB Connection Error:", err);
});

module.exports = cozyDb;