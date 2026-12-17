const mongoose = require("mongoose");

const parcelSchema = new mongoose.Schema(
  {
    parcelCode: {
      type: String,
      unique: true,
      required: true,
    },
    pickerId: {
      type: String,
      required: true,
    },
    pickerShopName: {
      type: String,
      required: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerPhone: {
      type: String,
      required: true,
      trim: true,
    },
    customerAddress: {
      type: String,
      trim: true,
      default: "",
    },
    platform: {
      type: String,
      enum: ["Amazon", "Flipkart", "Myntra", "Meesho", "Other"],
      default: "Amazon",
    },
    trackingId: {
      type: String,
      trim: true,
      default: "",
    },
    // Asli Cozy Preference
    deliveryPreference: {
      type: String,
      enum: ["self_pickup", "send_now", "evening_slot"],
      default: "self_pickup",
    },
    cozyNote: {
      type: String,
      trim: true,
      default: "", // Ex: "Call mat karna, shaam ko bell bajana"
    },
    handoverOtp: {
      type: String,
      required: true,
    },
    fee: {
      type: Number,
      default: 15, // self_pickup: ₹15, home drop: ₹25
    },
    status: {
      type: String,
      enum: ["expected", "arrived_at_picker", "out_for_delivery", "delivered"],
      default: "expected",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Parcel", parcelSchema);