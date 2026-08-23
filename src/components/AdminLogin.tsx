"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LeafGlyph } from "./Botanicals";
import { Spinner } from "./icons";

/** Password gate for /admin. One shared password, set as ADMIN_PASSWORD. */
export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        router.refresh();
        return;
      }
      setError(data.error ?? "That did not work.");
    } catch {
      setError("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="w-full max-w-sm"
      >
        <div className="card leaf">
          <LeafGlyph className="h-8 w-8 text-turmeric" strokeWidth={1.6} />
          <h1 className="mt-6 text-2xl">Bookings</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Private page. Enter the clinic password to see appointment requests and messages.
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label className="label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`field ${error ? "field-error" : ""}`}
                placeholder="••••••••"
                aria-invalid={Boolean(error)}
              />
              {error && <p className="error-text">{error}</p>}
            </div>

            <button type="submit" disabled={busy || !password} className="btn-primary w-full justify-center">
              {busy ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Checking
                </>
              ) : (
                "Open bookings"
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted">
          The password is whatever you set as <code className="font-mono">ADMIN_PASSWORD</code> in{" "}
          <code className="font-mono">.env.local</code>.{" "}
          <Link href="/" className="link">
            Back to the site
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
