"use client";

import PasswordGenerator from "../components/PasswordGen";
import VaultPanel from "../components/VaultPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔑 Rubie Password Manager</h1>
        <PasswordGenerator />
        <VaultPanel />
      </div>
    </main>
  );
}
