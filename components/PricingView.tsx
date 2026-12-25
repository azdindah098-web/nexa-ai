import type { Content } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";

export default function PricingView({ c, base }: { c: Content; base: string }) {
  return (
    <>
      <Header c={c} base={base} />
      <main className="wrap py-14">
        <h1 className="text-3xl font-semibold md:text-4xl">{c.pricing.title}</h1>
        <p className="mt-4 max-w-2xl text-white/60">{c.pricing.sub}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {c.pricing.offers.map((o) => (
            <article key={o.name} className="card flex flex-col p-6">
              <h2 className="text-lg font-semibold">{o.name}</h2>
              <p className="mt-2 text-sm text-white/60">{o.what}</p>
              <p className="mt-5 text-3xl font-semibold text-mint"><span dir="ltr" className="inline-block">{o.priceMain}</span></p>
              <p className="text-xs text-white/45">{o.unit}</p>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-white/40">
                {c.pricing.includes}
              </p>
              <ul className="mt-2 space-y-2 text-sm text-white/70">
                {o.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-brand">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold">{c.pricing.notesTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
              {c.pricing.notes.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold">{c.pricing.limitsTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
              {c.pricing.limits.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer c={c} />
    </>
  );
}
