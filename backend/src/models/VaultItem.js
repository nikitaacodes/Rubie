const mongoose = require("mongoose");

const vaultItemSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // For later use with auth
    cipher: { type: String, required: true },
    iv: { type: String, required: true },
    salt: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VaultItem", vaultItemSchema);
