import Link from "next/link";
import type { Content } from "@/lib/content";

export default function Footer({ c, base = "/" }: { c: Content; base?: string }) {
  return (
    <footer className="mt-24 border-t border-line/70">
      <div className="wrap flex flex-col gap-2 py-8 text-sm text-white/45">
        <p className="text-white/60">{c.footer.note}</p>
        <p>{c.footer.status}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link className="text-white/60 hover:text-white" href={`${base === "/" ? "" : base}/contact`}>
            {c.nav.contact}
          </Link>
          <a className="text-white/60 hover:text-white" href={`mailto:${c.contact.email}`} dir="ltr">
            {c.contact.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
