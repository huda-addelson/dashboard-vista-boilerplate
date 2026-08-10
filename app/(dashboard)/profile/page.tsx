import type { Metadata } from "next";
import { ProfileView } from "@/features/profile";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage dashboard profile details.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
