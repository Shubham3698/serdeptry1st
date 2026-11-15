// models/GtaStats.js (Mongoose Schema)
const mongoose = require('mongoose');

const gtaStatsSchema = new mongoose.Schema({
  playerId: { type: String, required: true, unique: true },
  totalKills: { type: Number, default: 0 }
});

module.exports = mongoose.model('GtaStats', gtaStatsSchema);