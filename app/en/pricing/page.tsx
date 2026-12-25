import PricingView from "@/components/PricingView";
import SetLocale from "@/components/SetLocale";
import { content } from "@/lib/content";

export const metadata = { title: "Pricing — NEXA AI" };

export default function Page() {
  return (
    <>
      <SetLocale lang="en" dir="ltr" />
      <PricingView c={content.en} base="/en" />
    </>
  );
}
