import ProductsView from "@/components/ProductsView";
import SetLocale from "@/components/SetLocale";
import { content } from "@/lib/content";

export const metadata = { title: "Products — NEXA AI" };

export default function Page() {
  return (
    <>
      <SetLocale lang="en" dir="ltr" />
      <ProductsView c={content.en} base="/en" />
    </>
  );
}
