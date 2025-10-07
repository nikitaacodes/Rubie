"use client";

import { useState, useEffect } from "react";
import { estimateEntropy } from "../utils/entropy";
import { encryptText } from "../utils/crypto";
import axios from "axios";

interface EntropyResult {
  bits: number;
  label: string;
}

interface VaultItem {
  title: string;
  username: string;
  password: string;
  url: string;
  notes: string;
}

export default function PasswordGenerator() {
  const [length, setLength] = useState<number>(16);
  const [useUpper, setUseUpper] = useState<boolean>(true);
  const [useLower, setUseLower] = useState<boolean>(true);
  const [useNumbers, setUseNumbers] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);
  const [excludeLookalikes, setExcludeLookalikes] = useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [autoClearMs] = useState<number>(15000);
  const [saving, setSaving] = useState<boolean>(false);

  function shuffle<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function randomChar(str: string): string {
    return str[Math.floor(Math.random() * str.length)];
  }

  function generate() {
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+[]{}|;:',.<>/?`~-=()";

    let pool = "";
    const required: string[] = [];

    if (useUpper) {
      pool += upperChars;
      required.push(randomChar(upperChars));
    }
    if (useLower) {
      pool += lowerChars;
      required.push(randomChar(lowerChars));
    }
    if (useNumbers) {
      pool += numberChars;
      required.push(randomChar(numberChars));
    }
    if (useSymbols) {
      pool += symbolChars;
      required.push(randomChar(symbolChars));
    }

    if (!pool) {
      setPassword("");
      return;
    }

    if (excludeLookalikes) {
      const bad = new Set("O0Il1S5");
      pool = pool
        .split("")
        .filter((c) => !bad.has(c))
        .join("");
      for (let i = 0; i < required.length; i++) {
        if (bad.has(required[i])) required[i] = randomChar(pool);
      }
    }

    const remaining = length - required.length;
    const out = [...required];
    for (let i = 0; i < remaining; i++) {
      out.push(pool[Math.floor(Math.random() * pool.length)]);
    }

    setPassword(shuffle(out).join(""));
  }

  async function copyAndAutoClear(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(async () => {
        try {
          await navigator.clipboard.writeText("");
        } catch {
          /* ignore */
        }
        setCopied(false);
      }, autoClearMs);
    } catch (err) {
      console.error("copy failed", err);
    }
  }

  async function saveToVault() {
    const masterPassword = window.prompt(
      "Temporary: enter your master password to encrypt this item (demo only)"
    );
    if (!masterPassword) return;

    setSaving(true);
    try {
      const payload: VaultItem = {
        title: "Example (saved from generator)",
        username: "",
        password,
        url: "",
        notes: "",
      };

      const encrypted = await encryptText(
        JSON.stringify(payload),
        masterPassword
      );

      await axios.post("http://localhost:5173/api/vault", encrypted);

      alert("Saved (encrypted) — backend must accept /api/vault");
    } catch (err) {
      console.error(err);
      alert("Save failed (check console)");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const entropy: EntropyResult = estimateEntropy(password, {
    useUpper,
    useLower,
    useNumbers,
    useSymbols,
  });

  return (
    <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Password</label>
        <div className="flex gap-2">
          <input
            readOnly
            value={password}
            className="flex-1 p-2 border rounded"
          />
          <button
            className="px-3 py-2 border rounded"
            onClick={() => copyAndAutoClear(password)}
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Entropy: {Math.round(entropy.bits)} bits — {entropy.label}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm">Length: {length}</label>
          <input
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block text-sm">Options</label>
          <div className="flex flex-col text-sm">
            <label>
              <input
                type="checkbox"
                checked={useUpper}
                onChange={() => setUseUpper(!useUpper)}
              />{" "}
              Include uppercase
            </label>
            <label>
              <input
                type="checkbox"
                checked={useLower}
                onChange={() => setUseLower(!useLower)}
              />{" "}
              Include lowercase
            </label>
            <label>
              <input
                type="checkbox"
                checked={useNumbers}
                onChange={() => setUseNumbers(!useNumbers)}
              />{" "}
              Include numbers
            </label>
            <label>
              <input
                type="checkbox"
                checked={useSymbols}
                onChange={() => setUseSymbols(!useSymbols)}
              />{" "}
              Include symbols
            </label>
            <label>
              <input
                type="checkbox"
                checked={excludeLookalikes}
                onChange={() => setExcludeLookalikes(!excludeLookalikes)}
              />{" "}
              Exclude look-alikes (O,0,I,l,1,S,5)
            </label>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          onClick={generate}
        >
          Generate
        </button>
        <button
          className="px-4 py-2 border rounded"
          onClick={() => copyAndAutoClear(password)}
        >
          Copy
        </button>
        <button
          className="px-4 py-2 border rounded"
          onClick={saveToVault}
          disabled={!password || saving}
        >
          {saving ? "Saving..." : "Save to vault (encrypt)"}
        </button>
      </div>
    </div>
  );
}
