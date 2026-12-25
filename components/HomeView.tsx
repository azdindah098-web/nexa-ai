import Link from "next/link";
import type { Content } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";

export default function HomeView({ c, base }: { c: Content; base: string }) {
  const p = (s: string) => `${base === "/" ? "" : base}/${s}`;
  return (
    <>
      <Header c={c} base={base} />
      <main>
        <section className="glow grid-lines border-b border-line/60">
          <div className="wrap py-16 md:py-24">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              {c.home.eyebrow}
            </p>
            <h1 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{c.home.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{c.home.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={p("products")}
                className="rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white hover:bg-brand/90"
              >
                {c.home.ctaPrimary}
              </Link>
              <Link
                href={p("pricing")}
                className="rounded-xl border border-line px-5 py-3 text-sm font-medium text-white/80 hover:border-brand/50 hover:text-white"
              >
                {c.home.ctaSecondary}
              </Link>
            </div>

            <div className="card mt-12 max-w-3xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-mint">{c.home.statusTitle}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
                {c.home.statusLines.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap py-16">
          <h2 className="text-2xl font-semibold md:text-3xl">{c.home.servicesTitle}</h2>
          <p className="mt-3 max-w-2xl text-white/60">{c.home.servicesSub}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {c.home.services.map((s) => (
              <article key={s.code} className="card flex flex-col p-6">
                <span className="text-xs font-semibold tracking-widest text-brand">{s.code}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{s.what}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-white/40">{c.labels.output}</dt>
                    <dd className="text-white/70">{s.output}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-white/40">{c.labels.testPrice}</dt>
                    <dd className="text-mint"><span dir="ltr" className="inline-block">{s.priceMain}</span> {s.priceUnit}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line/60 bg-white/[0.02]">
          <div className="wrap py-16">
            <h2 className="text-2xl font-semibold md:text-3xl">{c.home.howTitle}</h2>
            <ol className="mt-8 grid gap-5 md:grid-cols-4">
              {c.home.steps.map((s) => (
                <li key={s.n} className="card p-5">
                  <span className="text-sm font-semibold text-brand">{s.n}</span>
                  <h3 className="mt-2 font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">{c.home.productsTitle}</h2>
              <p className="mt-3 max-w-2xl text-white/60">{c.home.productsSub}</p>
            </div>
            <Link href={p("products")} className="text-sm text-brand hover:underline">
              {c.home.productsCta} →
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {c.products.items.map((i) => (
              <li
                key={i.code}
                className={
                  "card flex items-center justify-between gap-2 px-4 py-3 text-sm " +
                  (i.phase === 1 ? "ring-1 ring-brand/25" : "opacity-60")
                }
              >
                <span className="font-medium">{i.name}</span>
                <span
                  className={
                    "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold " +
                    (i.phase === 1 ? "bg-mint/15 text-mint" : "bg-white/5 text-white/40")
                  }
                >
                  P{i.phase}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap pb-4">
          <div className="card p-6">
            <h2 className="text-lg font-semibold">{c.home.honestyTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
              {c.home.honestyLines.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer c={c} />
    </>
  );
}
