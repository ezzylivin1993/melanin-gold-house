import { useState } from "react";
import { postJson } from "../lib/api";

export default function Newsletter({ dark = false }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setState("sending");
    try {
      await postJson("/api/subscribe", { email, source: "newsletter" });
      setState("done");
    } catch {
      setState("idle");
      setError("Something went wrong. Please try again in a moment.");
    }
  }

  return (
    <div>
      {state === "done" ? (
        <p role="status" className="font-display text-2xl">Welcome to the list. Our next private release will find you first.</p>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex-1">
            <label htmlFor="nl-email" className="field-label">Email address</label>
            <input
              id="nl-email" type="email" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={error ? "true" : undefined} aria-describedby={error ? "nl-error" : undefined}
              className="field" placeholder="you@example.com"
            />
            {error && <p id="nl-error" className="error-text">{error}</p>}
          </div>
          <button type="submit" disabled={state === "sending"} className={`btn sm:mt-[1.65rem] ${dark ? "btn-gold" : "btn-dark"}`}>
            {state === "sending" ? "Joining…" : "Join the list"}
          </button>
        </form>
      )}
    </div>
  );
}
