const express = require("express");
const router = express.Router();
const Parcel = require("../../models/cozyDelivery/Parcel");

// 1. Naya Parcel Book karna (Customer side)
router.post("/book", async (req, res) => {
  try {
    const {
      pickerId,
      pickerShopName,
      customerName,
      customerPhone,
      customerAddress,
      platform,
      trackingId,
      deliveryPreference,
      cozyNote,
    } = req.body;

    if (!pickerId || !customerName || !customerPhone) {
      return res
        .status(400)
        .json({ success: false, message: "Picker, naam aur mobile number zaroori hai." });
    }

    const fee = deliveryPreference === "self_pickup" ? 15 : 25;
    const handoverOtp = String(Math.floor(1000 + Math.random() * 9000));
    const parcelCode = `CZY-${Math.floor(10000 + Math.random() * 90000)}`;

    const newParcel = new Parcel({
      parcelCode,
      pickerId,
      pickerShopName,
      customerName,
      customerPhone,
      customerAddress: customerAddress || "",
      platform: platform || "Amazon",
      trackingId: trackingId || "",
      deliveryPreference: deliveryPreference || "self_pickup",
      cozyNote: cozyNote || "",
      handoverOtp,
      fee,
    });

    const savedParcel = await newParcel.save();
    res.status(201).json({
      success: true,
      message: "Parcel booked successfully!",
      parcel: savedParcel,
    });
  } catch (error) {
    console.error("Book Parcel Error:", error);
    res.status(500).json({ success: false, message: "Parcel book karne mein server error aaya." });
  }
});

// 2. Customer ke saare parcels fetch karna (Phone number se)
router.get("/customer/:phone", async (req, res) => {
  try {
    const parcels = await Parcel.find({ customerPhone: req.params.phone }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, parcels });
  } catch (error) {
    res.status(500).json({ success: false, message: "Parcels fetch nahi ho paye." });
  }
});

// 3. Mood / Preference ya Status live update karna
router.patch("/:id/update", async (req, res) => {
  try {
    const { deliveryPreference, cozyNote, status } = req.body;
    const updateFields = {};

    if (deliveryPreference) {
      updateFields.deliveryPreference = deliveryPreference;
      updateFields.fee = deliveryPreference === "self_pickup" ? 15 : 25;
    }
    if (cozyNote !== undefined) updateFields.cozyNote = cozyNote;
    if (status) updateFields.status = status;

    const updated = await Parcel.findByIdAndUpdate(req.params.id, updateFields, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Parcel nahi mila." });
    }

    res.status(200).json({ success: true, parcel: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Update fail ho gaya." });
  }
});

module.exports = router;