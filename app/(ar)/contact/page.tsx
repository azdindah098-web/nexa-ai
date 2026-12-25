import ContactView from "@/components/ContactView";
import { content } from "@/lib/content";

export const metadata = { title: "تواصل — NEXA AI" };

export default function Page() {
  return <ContactView c={content.ar} base="/" />;
}
