import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProfileData } from "../types/profile.type";

export const defaultProfile: ProfileData = {
  firstName: "Jordan",
  lastName: "Davis",
  email: "jordan@example.com",
  role: "Product Designer",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  bio: "Designing clear, useful interfaces for modern products.",
  avatarTone: "brand",
};

interface ProfileState {
  profile: ProfileData;
  updateProfile: (profile: ProfileData) => void;
  resetProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (profile) => set({ profile }),
      resetProfile: () => set({ profile: defaultProfile }),
    }),
    { name: "vista-profile" },
  ),
);

export function getProfileName(profile: ProfileData) {
  return `${profile.firstName} ${profile.lastName}`.trim();
}

export function getProfileInitials(profile: ProfileData) {
  return `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();
}
