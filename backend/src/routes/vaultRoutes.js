const express = require("express");
const router = express.Router();
const {
  saveVaultItem,
  getVaultItems,
  deleteVaultItem,
} = require("../controllers/vaultController");

router.post("/", saveVaultItem);
router.get("/", getVaultItems);
router.delete("/:id", deleteVaultItem);

module.exports = router;
