import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface DashboardPreferences {
  fontScale: number;
  showGrid: boolean;
  reducedMotion: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  weeklySummary: boolean;
  productUpdates: boolean;
}

export const defaultDashboardPreferences: DashboardPreferences = {
  fontScale: 100,
  showGrid: true,
  reducedMotion: false,
  emailNotifications: true,
  pushNotifications: true,
  weeklySummary: false,
  productUpdates: true,
};

interface SettingsState extends DashboardPreferences {
  updatePreferences: (preferences: Partial<DashboardPreferences>) => void;
  resetPreferences: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultDashboardPreferences,
      updatePreferences: (preferences) => set(preferences),
      resetPreferences: () => set(defaultDashboardPreferences),
    }),
    { name: "vista-settings" },
  ),
);
