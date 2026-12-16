import React, { useEffect, useState } from "react";
import { ALLOWED_USERS } from "./accessList.js";
import Landing from "./landing/Landing.jsx";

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

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function openSignIn() {
    setError("");
    setOpen(true);
  }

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
    <Landing onSignIn={openSignIn}>
      {open && (
        <div
          className="cg-modal cg-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="access-title"
          onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div className="cg-modal-card">
            <button type="button" className="cg-modal-x" onClick={() => setOpen(false)} aria-label="Close">&times;</button>
            <h3 className="cg-display" id="access-title">Sign in</h3>
            <p>Enter the email address registered for portal access.</p>
            <form onSubmit={signIn} noValidate>
              <label htmlFor="access-email">Email</label>
              <input
                id="access-email"
                type="email"
                autoComplete="email"
                autoFocus
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <div className="cg-form-error" role="alert">{error}</div>
              <button type="submit" className="cg-submit">Continue to portal</button>
              <div className="cg-form-note">
                Not on the list? Email <a href="mailto:cec-team@communityenergycompass.org">cec-team@communityenergycompass.org</a> to request access.
              </div>
            </form>
          </div>
        </div>
      )}
    </Landing>
  );
}
