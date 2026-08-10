"use client";

import { useEffect } from "react";
import { CommandMenu } from "@/components/common/command-menu";
import { QuickCreateModal } from "@/components/common/quick-create-modal";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/settings.store";
import { useSidebarStore } from "@/store/sidebar.store";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const collapsed = useSidebarStore((state) => state.collapsed);
  const fontScale = useSettingsStore((state) => state.fontScale);
  const showGrid = useSettingsStore((state) => state.showGrid);
  const reducedMotion = useSettingsStore((state) => state.reducedMotion);

  useEffect(() => {
    document.documentElement.style.setProperty("--dashboard-font-scale", `${fontScale}%`);
  }, [fontScale]);

  return (
    <div className={cn("fixed inset-0 overflow-hidden bg-canvas", reducedMotion && "reduce-motion")}>
      <Sidebar />
      <div
        className={cn(
          "flex h-full min-h-0 min-w-0 flex-col transition-[padding-left] duration-200",
          collapsed ? "lg:pl-[5.25rem]" : "lg:pl-[17rem]",
        )}
      >
        <Navbar />
        <main
          id="dashboard-scroll-container"
          className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", showGrid ? "vista-grid" : "bg-canvas")}
        >
          <div className="mx-auto w-full max-w-[100rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {children}
          </div>
        </main>
      </div>
      <CommandMenu />
      <QuickCreateModal />
    </div>
  );
}
