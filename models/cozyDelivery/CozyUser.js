const mongoose = require("mongoose");
const cozyDb = require("../../config/cozyDb");

const cozyUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, default: "" },
    firebaseUid: { type: String, default: "" },
    role: { type: String, enum: ["customer", "picker"], default: "customer" },
    pickerId: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = cozyDb.model("CozyUser", cozyUserSchema);