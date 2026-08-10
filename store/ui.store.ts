import { create } from "zustand";

interface UIState {
  commandOpen: boolean;
  createModalOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  setCreateModalOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  commandOpen: false,
  createModalOpen: false,
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  setCreateModalOpen: (createModalOpen) => set({ createModalOpen }),
}));
