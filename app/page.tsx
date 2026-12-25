import HomeView from "@/components/HomeView";
import { content } from "@/lib/content";

export default function Page() {
  return <HomeView c={content.ar} base="/" />;
}
