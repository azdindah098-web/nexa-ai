import type { Content } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";
import ContactForm from "./ContactForm";

export default function ContactView({ c, base }: { c: Content; base: string }) {
  return (
    <>
      <Header c={c} base={base} />
      <main className="wrap py-14">
        <h1 className="text-3xl font-semibold md:text-4xl">{c.contact.title}</h1>
        <p className="mt-4 max-w-2xl text-white/60">{c.contact.sub}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="card p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{c.contact.emailLabel}</p>
            <a
              href={`mailto:${c.contact.email}`}
              dir="ltr"
              className="mt-2 block break-all text-lg font-medium text-mint hover:underline"
            >
              {c.contact.email}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-white/50">{c.contact.emailNote}</p>
          </div>
          <ContactForm c={c} />
        </div>
      </main>
      <Footer c={c} />
    </>
  );
}
