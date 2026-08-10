import type { Metadata } from "next";
import { FeedbackView } from "@/features/ui-inventory/components/feedback-view";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Alerts, loading states, overlays, tooltips, and toasts.",
};

export default function FeedbackPage() {
  return <FeedbackView />;
}
