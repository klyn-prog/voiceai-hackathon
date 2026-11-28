// Small, dependency-free helpers for the parent PIN and for signed cookies.
// Kept free of Next.js imports so they can be unit tested directly.
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** Hash a password or PIN with scrypt and a random salt. Format: scrypt$<salt>$<hash> */
export function hashSecret(secret: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(secret, salt, 32);
  return `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}

export function verifySecret(secret: string, stored: string | null | undefined): boolean {
  if (!stored) return false;
  const [scheme, saltB64, hashB64] = stored.split("$");
  if (scheme !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64url");
  const actual = scryptSync(secret, Buffer.from(saltB64, "base64url"), expected.length);
  return timingSafeEqual(actual, expected);
}

export const hashPin = hashSecret;
export const verifyPin = verifySecret;
export const hashPassword = hashSecret;
export const verifyPassword = verifySecret;

/** A long random token for a login session. */
export function newSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

/** We store only this fingerprint of a session token, never the token itself. */
export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("base64url");
}

function hmac(secret: string, data: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

/** Signs a list of string parts. The result can be stored in a cookie. */
export function sign(secret: string, parts: string[]): string {
  const payload = parts.join(".");
  return `${payload}.${hmac(secret, payload)}`;
}

/** Returns the parts if the signature is valid, otherwise null. */
export function unsign(secret: string, value: string | undefined, partCount: number): string[] | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== partCount + 1) return null;
  const mac = parts.pop()!;
  const expected = hmac(secret, parts.join("."));
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return parts;
}

export function randomInviteCode(): string {
  // No 0/O/1/I so codes are easy to read out loud.
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(8);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}
