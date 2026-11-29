import { redirect } from "next/navigation";
import { WELLBEING_ENABLED } from "@/lib/features";

// Switched off for now (lib/features.ts): anyone with an old link goes Home.
export default function Layout({ children }: LayoutProps<"/wellbeing">) {
  if (!WELLBEING_ENABLED) redirect("/dashboard");
  return children;
}
