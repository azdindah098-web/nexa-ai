import ProductsView from "@/components/ProductsView";
import { content } from "@/lib/content";

export const metadata = { title: "Products — NEXA AI" };

export default function Page() {
  return (
    <>
      <ProductsView c={content.en} base="/en" />
    </>
  );
}
