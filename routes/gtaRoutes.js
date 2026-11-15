// routes/gtaRoutes.js (Express Route)
const express = require('express');
const router = express.Router();
const GtaStats = require('../models/GtaStats');

// Secret key taaki koi fake requests na bhej sake (ise .env mein rakhein)
const API_SECRET_KEY = process.env.GTA_API_SECRET || "SUPER_SECRET_KEY_123"; 

router.post('/kills', async (req, res) => {
  try {
    // 1. Check API Key
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== API_SECRET_KEY) {
      return res.status(401).json({ message: "Unauthorized Request!" });
    }

    // 2. Get data from C# script
    const { playerId, killsToAdd } = req.body;

    if (!playerId || !killsToAdd) {
      return res.status(400).json({ message: "Missing data" });
    }

    // 3. Update in MongoDB (agar player nahi hai toh naya banayega)
    const updatedStats = await GtaStats.findOneAndUpdate(
      { playerId: playerId },
      { $inc: { totalKills: killsToAdd } }, // Kill count mein naye kills add karo
      { new: true, upsert: true } 
    );

    res.status(200).json({ success: true, totalKills: updatedStats.totalKills });

  } catch (error) {
    console.error("GTA API Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;