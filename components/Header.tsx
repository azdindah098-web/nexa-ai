import Link from "next/link";
import type { Content } from "@/lib/content";

export default function Header({ c, base }: { c: Content; base: string }) {
  return (
    <header className="border-b border-line/70 backdrop-blur">
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <Link href={base} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/30 font-bold">
            N
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide">NEXA AI</span>
            <span className="block text-[11px] text-white/45">{c.tagline}</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white" href={base}>
            {c.nav.home}
          </Link>
          <Link
            className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white"
            href={`${base === "/" ? "" : base}/products`}
          >
            {c.nav.products}
          </Link>
          <Link
            className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white"
            href={`${base === "/" ? "" : base}/pricing`}
          >
            {c.nav.pricing}
          </Link>
          <Link
            className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white"
            href={`${base === "/" ? "" : base}/contact`}
          >
            {c.nav.contact}
          </Link>
          <Link
            className="ms-1 rounded-lg border border-line px-3 py-2 text-white/70 hover:border-brand/50 hover:text-white"
            href={c.nav.switchHref}
          >
            {c.nav.switchLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
