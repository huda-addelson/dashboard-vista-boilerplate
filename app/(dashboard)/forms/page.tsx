import type { Metadata } from "next";
import { FormsView } from "@/features/ui-inventory/components/forms-view";

export const metadata: Metadata = {
  title: "Form Controls",
  description: "Inputs, selects, checkboxes, switches, and field states.",
};

export default function FormsPage() {
  return <FormsView />;
}
