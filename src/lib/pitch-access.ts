// Server-only by construction: node:crypto cannot be bundled into client code.
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Shared access code for the pitch (PITCH_ACCESS_CODE, server-side env only).
 * The cookie stores a salted SHA-256 of the code, never the code itself.
 */
export const PITCH_COOKIE = "pitch_access";

export function accessCode(): string | undefined {
  const code = process.env.PITCH_ACCESS_CODE?.trim();
  return code ? code : undefined;
}

export function accessToken(code: string): string {
  return createHash("sha256").update(`inco-pitch-access:${code.trim().toUpperCase()}`).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Without a code the pitch is open on your own computer, and closed to everyone on Vercel. */
export function hasAccess(cookieValue: string | undefined): boolean {
  const code = accessCode();
  if (!code) return process.env.VERCEL !== "1";
  return !!cookieValue && safeEqual(cookieValue, accessToken(code));
}

/** Only allow same-site relative paths inside the pitch as post-login targets. */
export function safeNext(next: string | null | undefined): string {
  return next && next.startsWith("/pitch") && !next.startsWith("//") ? next : "/pitch";
}
