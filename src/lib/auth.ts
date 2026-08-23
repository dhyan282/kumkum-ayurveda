import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Admin session.
 *
 * One shared password (ADMIN_PASSWORD) unlocks /admin. On success we set an
 * http-only cookie holding "expiry.signature", signed with HMAC-SHA256 over
 * the password itself — so changing the password invalidates every session.
 * No database, no user table; right-sized for a single-doctor practice.
 */

export const COOKIE = "kd_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) {
    console.warn(
      "[auth] ADMIN_PASSWORD is not set — /admin is using the fallback password. Set it in .env.local before going live.",
    );
    return "change-me-please";
  }
  return pw;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function checkPassword(input: string) {
  return safeEqual(input, secret());
}

export function makeToken() {
  const expiry = String(Date.now() + MAX_AGE * 1000);
  return `${expiry}.${sign(expiry)}`;
}

export function verifyToken(token: string | undefined) {
  if (!token) return false;
  const [expiry, signature] = token.split(".");
  if (!expiry || !signature) return false;
  if (!safeEqual(signature, sign(expiry))) return false;
  return Number(expiry) > Date.now();
}

/** Server components and route handlers both use this. */
export function isAdmin() {
  return verifyToken(cookies().get(COOKIE)?.value);
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};
