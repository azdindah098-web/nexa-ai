import ProductsView from "@/components/ProductsView";
import { content } from "@/lib/content";

export const metadata = { title: "المنتجات — NEXA AI" };

export default function Page() {
  return <ProductsView c={content.ar} base="/" />;
}
