import type { Content } from "@/lib/content";

export default function Footer({ c }: { c: Content }) {
  return (
    <footer className="mt-24 border-t border-line/70">
      <div className="wrap flex flex-col gap-2 py-8 text-sm text-white/45">
        <p className="text-white/60">{c.footer.note}</p>
        <p>{c.footer.status}</p>
      </div>
    </footer>
  );
}
