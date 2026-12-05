// Application-level encryption for stored inquiries (AES-256-GCM). The database only ever holds ciphertext, so a
// leaked backup, a database console or a provider support session does not reveal customer details.
// Key: LEAD_ENCRYPTION_KEY = 32 random bytes, base64. Generate one with
//   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
// Losing the key makes stored inquiries unreadable; changing it makes older rows unreadable (they still expire).
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const VERSION = 1;

export function encryptionKey(): Buffer | null {
  const raw = process.env.LEAD_ENCRYPTION_KEY;
  if (!raw) return null;
  const key = Buffer.from(raw, "base64");
  return key.length === 32 ? key : null;
}

/** Encrypts `data` (JSON-serialisable). `aad` (the inquiry reference) ties the ciphertext to its row. */
export function seal(data: unknown, aad: string, key: Buffer): Buffer {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  c.setAAD(Buffer.from(aad));
  const body = Buffer.concat([c.update(JSON.stringify(data), "utf8"), c.final()]);
  return Buffer.concat([Buffer.from([VERSION]), iv, c.getAuthTag(), body]);
}

export function open<T = unknown>(blob: Buffer, aad: string, key: Buffer): T {
  if (blob[0] !== VERSION) throw new Error("unsupported payload version");
  const d = createDecipheriv("aes-256-gcm", key, blob.subarray(1, 13));
  d.setAAD(Buffer.from(aad));
  d.setAuthTag(blob.subarray(13, 29));
  return JSON.parse(Buffer.concat([d.update(blob.subarray(29)), d.final()]).toString("utf8")) as T;
}
