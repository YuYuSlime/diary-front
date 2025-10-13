"use client";

import { useState } from "react";

export default function EchoForm() {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    setMsg(null);
    try {
      const res = await fetch("/health", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ text }),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`POST /health HTTP ${res.status}`);
      const data: { message: string } = await res.json();
      setMsg(data.message);
    } catch (e: any) {
      setErr(e?.message ?? "POST failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
      <input
        name="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="send text to /health"
        style={{ padding: 8, marginRight: 8 }}
      />
      <button type="submit" disabled={busy}>
        {busy ? "Posting..." : "POST to /health"}
      </button>

      {msg && <div style={{ marginTop: 12 }}>POST Response: {msg}</div>}
      {err && (
        <div style={{ marginTop: 12, color: "crimson" }}>ERROR: {err}</div>
      )}
    </form>
  );
}
