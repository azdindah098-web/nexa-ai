import HomeView from "@/components/HomeView";
import { content } from "@/lib/content";

export const metadata = { title: "NEXA AI — Your AI Workforce" };

export default function Page() {
  return (
    <>
      <HomeView c={content.en} base="/en" />
    </>
  );
}
