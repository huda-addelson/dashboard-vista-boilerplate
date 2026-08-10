import type { Metadata } from "next";
import { FoundationsView } from "@/features/ui-inventory/components/foundations-view";

export const metadata: Metadata = {
  title: "Foundations",
  description: "Typography, color, spacing, radius, and elevation tokens.",
};

export default function FoundationsPage() {
  return <FoundationsView />;
}
