"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("loading");
    setError(null);

    // Simulate a small delay
    await new Promise((r) => setTimeout(r, 600));

    const name = (data.name as string ?? "").trim();
    const email = (data.email as string ?? "").trim();
    const message = (data.message as string ?? "").trim();

    if (name.length < 2) { setError("Name is too short."); setStatus("error"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("That email looks sus."); setStatus("error"); return; }
    if (message.length < 5) { setError("Give us a bit more to work with."); setStatus("error"); return; }

    // Store locally
    try {
      const stored = JSON.parse(localStorage.getItem("dhamaal_messages_v1") ?? "[]") as Array<Record<string, string>>;
      stored.push({ ...data, timestamp: new Date().toISOString() });
      localStorage.setItem("dhamaal_messages_v1", JSON.stringify(stored));
    } catch { /* ignore */ }

    setStatus("ok");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Your name</span>
          <input name="name" required minLength={2} placeholder="e.g. Ayesha" className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Email</span>
          <input name="email" type="email" required placeholder="you@vibes.com" className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Subject</span>
        <input name="subject" placeholder="What's the drama about?" className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Message</span>
        <textarea name="message" required minLength={5} rows={5} placeholder="Spill everything…" className="w-full resize-y rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
      </label>

      <button type="submit" disabled={status === "loading"} className="rounded-full border-2 border-black bg-[#ff2e93] px-6 py-3 font-display text-lg uppercase text-white shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60">
        {status === "loading" ? "Sending…" : "Send it →"}
      </button>

      {status === "ok" && (
        <div className="rounded-xl border-2 border-black bg-[#c6ff3d] px-4 py-3 font-bold uppercase">✅ Got it! We&apos;ll reply within a day.</div>
      )}
      {status === "error" && (
        <div className="rounded-xl border-2 border-black bg-[#ffd23f] px-4 py-3 font-bold uppercase">⚠️ {error}</div>
      )}
    </form>
  );
}
