import type { Metadata } from "next";
import { ComponentsView } from "@/features/ui-inventory/components/components-view";

export const metadata: Metadata = {
  title: "Components",
  description: "Buttons, badges, cards, tabs, avatars, and menus.",
};

export default function ComponentsPage() {
  return <ComponentsView />;
}
