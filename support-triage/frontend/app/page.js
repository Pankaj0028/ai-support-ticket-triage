"use client";
import { useState } from "react";

export default function Page() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState({ status: "idle" });
  const loading = state.status === "loading";

  async function onSubmit(e) {
    e.preventDefault();
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(res.status === 422
          ? "Enter between 3 and 2000 characters."
          : "We couldn't send your message. Try again.");
      }
      setState({ status: "done", data });
      setQuery("");
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  }

  const d = state.data;
  return (
    <main style={{ maxWidth: 560, margin: "48px auto", padding: 16, fontFamily: "system-ui" }}>
      <h1>Contact support</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="q">What do you need help with?</label>
        <textarea id="q" rows={5} required minLength={3} maxLength={2000} value={query}
          onChange={(e) => setQuery(e.target.value)} style={{ display: "block", width: "100%", margin: "8px 0" }} />
        <button disabled={loading}>{loading ? "Sending…" : "Send message"}</button>
      </form>
      {state.status === "error" && <p role="alert">{state.message}</p>}
      {state.status === "done" && (
        <section aria-live="polite">
          <p>Message received. Ticket #{d.id}.</p>
          {d.status === "needs_review"
            ? <p>A person will review and route it.</p>
            : <p>{d.category} ({Math.round(d.confidence * 100)}% confidence): {d.rationale}</p>}
        </section>
      )}
    </main>
  );
}
