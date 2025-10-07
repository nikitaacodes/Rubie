const VaultItem = require("../models/VaultItem");

exports.saveVaultItem = async (req, res) => {
  try {
    const { cipher, iv, salt } = req.body;

    if (!cipher || !iv || !salt) {
      return res.status(400).json({ message: "Missing encryption fields" });
    }

    const item = new VaultItem({
      userId: "demoUser", // Replace with real user ID after auth
      cipher,
      iv,
      salt,
    });

    await item.save();
    res.status(201).json({ message: "Encrypted vault item saved", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getVaultItems = async (req, res) => {
  try {
    const items = await VaultItem.find({ userId: "demoUser" });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteVaultItem = async (req, res) => {
  try {
    const { id } = req.params;
    await VaultItem.findByIdAndDelete(id);
    res.json({ message: "Vault item deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
