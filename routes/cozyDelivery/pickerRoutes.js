const express = require("express");
const router = express.Router();
const Picker = require("../../models/cozyDelivery/Picker");

// 1. Naya Picker Register karne ka route
router.post("/register", async (req, res) => {
  try {
    const { shopName, ownerName, phone, address, pincode, timings, lat, lng } = req.body;

    if (!shopName || !ownerName || !phone || !address || !pincode || !lat || !lng) {
      return res.status(400).json({ message: "Saari zaroori details aur GPS location bharo." });
    }

    const parsedLat = parseFloat(lat);
    const parsedLng = parseFloat(lng);

    const newPicker = new Picker({
      pickerId: `PKR-${Math.floor(1000 + Math.random() * 9000)}`,
      shopName,
      ownerName,
      phone,
      address,
      pincode,
      timings: timings || "9:00 AM - 10:00 PM",
      lat: parsedLat,
      lng: parsedLng,
      location: {
        type: "Point",
        coordinates: [parsedLng, parsedLat], // [lng, lat]
      },
    });

    const savedPicker = await newPicker.save();
    res.status(201).json({
      success: true,
      message: "Picker successfully registered!",
      picker: savedPicker,
    });
  } catch (error) {
    console.error("Register Picker Error:", error);
    res.status(500).json({ success: false, message: "Server error aaya hai.", error: error.message });
  }
});

// 2. Saare Pickers ya Nearby Pickers fetch karne ka route
router.get("/", async (req, res) => {
  try {
    const { lat, lng, radiusKm } = req.query;

    // Agar user ne location bheji hai, toh MongoDB $near se sorted nearby pickers lao
    if (lat && lng) {
      const parsedLat = parseFloat(lat);
      const parsedLng = parseFloat(lng);
      const maxDistanceMeters =
        radiusKm && radiusKm !== "all" ? parseFloat(radiusKm) * 1000 : 50000; // default 50km

      const nearbyPickers = await Picker.find({
        location: {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [parsedLng, parsedLat],
            },
            $maxDistance: maxDistanceMeters,
          },
        },
      });

      return res.status(200).json({ success: true, pickers: nearbyPickers });
    }

    // Agar location nahi bheji, toh saare registered pickers lao (newest first)
    const allPickers = await Picker.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, pickers: allPickers });
  } catch (error) {
    console.error("Fetch Pickers Error:", error);
    res.status(500).json({ success: false, message: "Pickers load karne mein error aaya." });
  }
});

module.exports = router;