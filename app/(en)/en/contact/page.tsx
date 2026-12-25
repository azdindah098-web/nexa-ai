import ContactView from "@/components/ContactView";
import { content } from "@/lib/content";

export const metadata = { title: "Contact — NEXA AI" };

export default function Page() {
  return <ContactView c={content.en} base="/en" />;
}
