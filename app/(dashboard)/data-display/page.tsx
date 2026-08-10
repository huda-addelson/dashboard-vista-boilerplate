import type { Metadata } from "next";
import { DataDisplayView } from "@/features/ui-inventory/components/data-display-view";

export const metadata: Metadata = {
  title: "Data Display",
  description: "Tables, pagination, empty states, and detail lists.",
};

export default function DataDisplayPage() {
  return <DataDisplayView />;
}
