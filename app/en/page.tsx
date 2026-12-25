import HomeView from "@/components/HomeView";
import SetLocale from "@/components/SetLocale";
import { content } from "@/lib/content";

export const metadata = { title: "NEXA AI — Your AI Workforce" };

export default function Page() {
  return (
    <>
      <SetLocale lang="en" dir="ltr" />
      <HomeView c={content.en} base="/en" />
    </>
  );
}
