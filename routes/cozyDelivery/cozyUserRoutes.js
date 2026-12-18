const express = require("express");
const router = express.Router();
const CozyUser = require("../../models/cozyDelivery/CozyUser");

// 1. Check Phone (OTP se pehle)
router.post("/check-phone", async (req, res) => {
  try {
    const { phone } = req.body;
    const user = await CozyUser.findOne({ phone });
    res.json({ success: true, exists: !!user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. Signup / Sync User (Google ya Phone OTP)
router.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, firebaseUid } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await CozyUser.findOneAndUpdate(
      { email: email.toLowerCase() },
      {
        $setOnInsert: {
          name: name || "CozyDrop User",
          email: email.toLowerCase(),
          phone: phone || "",
          firebaseUid: firebaseUid || "",
        },
      },
      { upsert: true, returnDocument: "after" }
    );

    res.status(200).json({
      success: true,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3. Login User
router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await CozyUser.findOne({ email: email?.toLowerCase() });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found in CozyDrop DB" });
    }

    res.status(200).json({
      success: true,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      pickerId: user.pickerId,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;