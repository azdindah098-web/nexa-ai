import PricingView from "@/components/PricingView";
import { content } from "@/lib/content";

export const metadata = { title: "Pricing — NEXA AI" };

export default function Page() {
  return (
    <>
      <PricingView c={content.en} base="/en" />
    </>
  );
}
