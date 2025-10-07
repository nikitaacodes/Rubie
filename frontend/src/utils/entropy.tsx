// src/utils/entropy.tsx

export interface EntropyOptions {
  useUpper?: boolean;
  useLower?: boolean;
  useNumbers?: boolean;
  useSymbols?: boolean;
}

/**
 * Estimates the entropy (strength) of a password in bits.
 * Returns both numeric bits and a qualitative label.
 */
export function estimateEntropy(password: string = "", opts: EntropyOptions = {}) {
  let pool = 0;

  if (opts.useUpper) pool += 26;    // A–Z
  if (opts.useLower) pool += 26;    // a–z
  if (opts.useNumbers) pool += 10;  // 0–9
  if (opts.useSymbols) pool += 32;  // common symbols

  if (!pool) pool = 62; // fallback (A–Za–z0–9)

  const bits = password.length * Math.log2(pool || 1);

  let label: "Weak" | "Medium" | "Strong" | "Excellent" = "Weak";
  if (bits > 80) label = "Excellent";
  else if (bits > 60) label = "Strong";
  else if (bits > 40) label = "Medium";

  return { bits, label };
}
