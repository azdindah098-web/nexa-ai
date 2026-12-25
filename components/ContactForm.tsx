"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";

const ACCESS_KEY = "59056684-0fc4-4095-893c-85ccc5a3a871";

type State = "idle" | "sending" | "ok" | "err";

export default function ContactForm({ c }: { c: Content }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "NEXA AI — new contact message",
          from_name: "NEXA AI website",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck") ? true : undefined,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setState("ok");
        form.reset();
      } else {
        setState("err");
      }
    } catch {
      setState("err");
    }
  }

  const input =
    "w-full rounded-xl border border-line bg-panel px-4 py-3 text-sm text-white/85 outline-none placeholder:text-white/30 focus:border-brand/60";

  return (
    <form onSubmit={onSubmit} className="card p-6">
      <h2 className="text-lg font-semibold">{c.contact.formTitle}</h2>
      <div className="mt-4 space-y-3">
        <div>
          <label className="mb-1 block text-xs text-white/50" htmlFor="cf-name">
            {c.contact.name}
          </label>
          <input id="cf-name" name="name" required className={input} placeholder={c.contact.name} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/50" htmlFor="cf-email">
            {c.contact.emailField}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            className={input}
            placeholder="you@example.com"
            dir="ltr"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/50" htmlFor="cf-message">
            {c.contact.message}
          </label>
          <textarea id="cf-message" name="message" required rows={5} className={input} />
        </div>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-4 rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white hover:bg-brand/90 disabled:opacity-60"
      >
        {state === "sending" ? c.contact.sending : c.contact.send}
      </button>
      {state === "ok" && <p className="mt-3 text-sm text-mint">{c.contact.ok}</p>}
      {state === "err" && <p className="mt-3 text-sm text-red-400">{c.contact.err}</p>}
      <p className="mt-4 text-xs leading-relaxed text-white/40">{c.contact.note}</p>
    </form>
  );
}
