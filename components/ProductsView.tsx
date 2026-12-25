import type { Content } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";

export default function ProductsView({ c, base }: { c: Content; base: string }) {
  const phase1 = c.products.items.filter((i) => i.phase === 1);
  const phase2 = c.products.items.filter((i) => i.phase === 2);
  return (
    <>
      <Header c={c} base={base} />
      <main className="wrap py-14">
        <h1 className="text-3xl font-semibold md:text-4xl">{c.products.title}</h1>
        <p className="mt-4 max-w-2xl text-white/60">{c.products.sub}</p>

        <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-mint">{c.products.phase1}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {phase1.map((i) => (
            <article key={i.code} className="card p-5 ring-1 ring-brand/20">
              <span className="text-[11px] font-semibold tracking-widest text-brand">{i.code}</span>
              <h3 className="mt-1 text-lg font-semibold">{i.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{i.what}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-white/40">{c.products.phase2}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {phase2.map((i) => (
            <article key={i.code} className="card p-5 opacity-70">
              <span className="text-[11px] font-semibold tracking-widest text-white/40">{i.code}</span>
              <h3 className="mt-1 text-lg font-semibold">{i.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{i.what}</p>
            </article>
          ))}
        </div>

        <div className="card mt-12 p-6">
          <h2 className="text-lg font-semibold">{c.products.noteTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{c.products.note}</p>
        </div>
      </main>
      <Footer c={c} />
    </>
  );
}
