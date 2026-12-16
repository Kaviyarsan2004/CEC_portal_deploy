import React, { useState } from "react";
import { ALLOWED_USERS } from "./accessList.js";

// Client-side access gate: only emails in ALLOWED_USERS can open the portal.
// This is a convenience gate, not security: the list ships with the page.
const STORAGE_KEY = "cec_access_user";

function findAllowedUser(email) {
  const e = (email || "").trim().toLowerCase();
  if (!e) return null;
  return ALLOWED_USERS.find((u) => (u.email || "").trim().toLowerCase() === e) || null;
}

function readStoredUser() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
    // Re-check the stored session against the current allowlist.
    return stored && findAllowedUser(stored.email) ? stored : null;
  } catch (e) {
    return null;
  }
}

export default function AccessGate({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function signIn(e) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    const person = findAllowedUser(value);
    if (!person) {
      setError("This email isn't on the approved access list.");
      return;
    }
    const session = { name: person.name, email: value.toLowerCase() };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch (err) {}
    setUser(session);
    setOpen(false);
    setEmail("");
    setError("");
  }

  function signOut() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (err) {}
    setUser(null);
  }

  if (user) {
    return (
      <>
        <div className="flex items-center justify-end gap-3 bg-zinc-900 px-4 py-1.5 text-xs text-zinc-200">
          <span>Signed in as {user.name}</span>
          <button type="button" onClick={signOut} className="rounded border border-zinc-600 px-2 py-0.5 hover:bg-zinc-800">
            Sign out
          </button>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 text-zinc-900">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Community Energy Compass</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Access is limited to approved users. Sign in with your registered email address.
        </p>

        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-6 w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Sign in
          </button>
        ) : (
          <form onSubmit={signIn} noValidate className="mt-6 space-y-3">
            <label htmlFor="access-email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="access-email"
              type="email"
              autoComplete="email"
              autoFocus
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              placeholder="you@example.edu"
            />
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <button type="submit" className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800">
              Continue to portal
            </button>
            <p className="text-xs text-zinc-500">
              Not on the list? Contact the project team to request access.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
