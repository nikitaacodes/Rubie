"use client";

import { useState, useEffect } from "react";
import { decryptText } from "../utils/crypto";

interface VaultItem {
  id: string;
  title: string;
  username: string;
  password: string;
  url: string;
  notes: string;
  encrypted?: boolean;
}

export default function VaultPanel() {
  const [vault, setVault] = useState<VaultItem[]>([]);
  const [filter, setFilter] = useState("");
  const [masterPassword, setMasterPassword] = useState("");
  const [decrypted, setDecrypted] = useState(false);

  // Temporary dummy data
  useEffect(() => {
    const demo = [
      {
        id: "1",
        title: "GitHub",
        username: "nikita123",
        password: "encrypted123",
        url: "https://github.com",
        notes: "Personal account",
      },
      {
        id: "2",
        title: "Gmail",
        username: "nikita.jadhav",
        password: "encrypted456",
        url: "https://mail.google.com",
        notes: "Work email",
      },
    ];
    setVault(demo);
  }, []);

  const filteredVault = vault.filter((item) =>
    item.title.toLowerCase().includes(filter.toLowerCase())
  );

  function handleDelete(id: string) {
    setVault((prev) => prev.filter((item) => item.id !== id));
  }

  function handleEdit(id: string, field: keyof VaultItem, value: string) {
    setVault((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  async function handleDecryptAll() {
    if (!masterPassword) return alert("Enter your master password first!");

    try {
      // This will later decrypt all encrypted vault items using decryptText()
      // For now, we’ll just simulate decryption
      const decryptedVault = vault.map((item) => ({
        ...item,
        password: "DecryptedExample123!",
        encrypted: false,
      }));
      setVault(decryptedVault);
      setDecrypted(true);
    } catch (err) {
      console.error(err);
      alert("Decryption failed");
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow mt-8">
      <h2 className="text-xl font-semibold mb-4">🔐 Vault</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search by title..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <input
          type="password"
          placeholder="Master password"
          value={masterPassword}
          onChange={(e) => setMasterPassword(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleDecryptAll}
        >
          {decrypted ? "Decrypted ✓" : "Decrypt"}
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Password</th>
            <th className="p-2 border">URL</th>
            <th className="p-2 border">Notes</th>
            <th className="p-2 border text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredVault.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-50">
              <td className="p-2 border">
                <input
                  value={item.title}
                  onChange={(e) => handleEdit(item.id, "title", e.target.value)}
                  className="border rounded p-1 w-full"
                />
              </td>
              <td className="p-2 border">
                <input
                  value={item.username}
                  onChange={(e) =>
                    handleEdit(item.id, "username", e.target.value)
                  }
                  className="border rounded p-1 w-full"
                />
              </td>
              <td className="p-2 border font-mono">
                {item.encrypted ? "••••••••" : item.password}
              </td>
              <td className="p-2 border">
                <input
                  value={item.url}
                  onChange={(e) => handleEdit(item.id, "url", e.target.value)}
                  className="border rounded p-1 w-full"
                />
              </td>
              <td className="p-2 border">
                <input
                  value={item.notes}
                  onChange={(e) => handleEdit(item.id, "notes", e.target.value)}
                  className="border rounded p-1 w-full"
                />
              </td>
              <td className="p-2 border text-center">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
