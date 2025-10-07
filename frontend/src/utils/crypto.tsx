// src/utils/crypto.tsx
// Utility functions for AES-GCM encryption & PBKDF2 key derivation using Web Crypto API

function bufToBase64(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}

function base64ToBuf(b64: string): ArrayBuffer {
  const s = atob(b64);
  const arr = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) arr[i] = s.charCodeAt(i);
  return arr.buffer;
}

export async function deriveKey(
  password: string,
  saltBase64: string
): Promise<CryptoKey> {
  const salt = base64ToBuf(saltBase64);
  const enc = new TextEncoder();

  const baseKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 200_000, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );

  return key;
}

export interface EncryptedData {
  cipher: string;
  iv: string;
  salt: string;
}

export async function encryptText(
  plaintext: string,
  password: string,
  saltBase64: string | null = null
): Promise<EncryptedData> {
  if (!saltBase64) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    saltBase64 = bufToBase64(salt.buffer);
  }

  const key = await deriveKey(password, saltBase64);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder();

  const cipherBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    enc.encode(plaintext)
  );

  return {
    cipher: bufToBase64(cipherBuffer),
    iv: bufToBase64(iv.buffer),
    salt: saltBase64,
  };
}

export async function decryptText(
  { cipher, iv, salt }: EncryptedData,
  password: string
): Promise<string> {
  const key = await deriveKey(password, salt);

  const plainBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBuf(iv) },
    key,
    base64ToBuf(cipher)
  );

  const dec = new TextDecoder();
  return dec.decode(plainBuffer);
}
