const mongoose = require("mongoose");

const pickerSchema = new mongoose.Schema(
  {
    pickerId: {
      type: String,
      unique: true,
      required: true,
    },
    shopName: {
      type: String,
      required: true,
      trim: true,
    },
    ownerName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    pincode: {
      type: String,
      required: true,
      trim: true,
    },
    timings: {
      type: String,
      default: "9:00 AM - 10:00 PM",
    },
    lat: {
      type: Number,
      required: true,
    },
    lng: {
      type: Number,
      required: true,
    },
    // MongoDB Geospatial Search ke liye
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude] — dhyan rakhna lng pehle aata hai
        required: true,
      },
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
    verified: {
      type: Boolean,
      default: true, // Baad mein admin approval ke liye false kar sakte ho
    },
  },
  { timestamps: true }
);

// Fast nearby search ke liye 2dsphere index
pickerSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Picker", pickerSchema);