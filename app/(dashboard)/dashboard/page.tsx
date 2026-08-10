import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard";

export const metadata: Metadata = {
  title: "UI Foundation",
  description: "Dashboard shell and complete base UI showcase.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
