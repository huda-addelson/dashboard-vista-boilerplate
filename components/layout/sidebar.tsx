"use client";

import { type MouseEvent, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import { Modal, ModalContent, ModalDescription, ModalTitle } from "@/components/ui/modal";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SIDEBAR_SECTIONS } from "@/constants";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/sidebar.store";

interface SidebarContentProps {
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}

function SidebarContent({ collapsed = false, mobile = false, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState(pathname);

  useEffect(() => {
    const syncActiveHref = () => setActiveHref(`${pathname}${window.location.hash}`);

    syncActiveHref();
    window.addEventListener("hashchange", syncActiveHref);
    return () => window.removeEventListener("hashchange", syncActiveHref);
  }, [pathname]);

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const [route, sectionId] = href.split("#");

    if (pathname !== route) {
      onNavigate?.();
      return;
    }

    event.preventDefault();
    setActiveHref(href);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    } else {
      document.getElementById("dashboard-scroll-container")?.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }

    window.history.replaceState(window.history.state, "", href);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    onNavigate?.();
  };

  return (
    <div className="sidebar-texture flex h-full flex-col bg-sidebar text-sidebar-ink">
      <div className={cn("flex h-[4.75rem] items-center border-b border-sidebar-line bg-sidebar/70 backdrop-blur-xl", collapsed ? "justify-center px-3" : "px-5")}>
        <Link href="/dashboard" onClick={(event) => handleNavigation(event, "/dashboard")} aria-label="Vista dashboard home">
          <BrandMark compact={collapsed} inverse />
        </Link>
        {mobile && (
          <Button
            variant="ghost"
            size="icon-sm"
            className="ml-auto text-sidebar-muted hover:bg-sidebar-panel hover:text-sidebar-ink"
            onClick={onNavigate}
            aria-label="Close navigation"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-5" aria-label="Dashboard navigation">
        {SIDEBAR_SECTIONS.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <p className="mb-2 px-2 font-mono text-[9px] font-bold uppercase tracking-[0.17em] text-sidebar-muted">
                {section.label}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeHref === item.href;
                const link = (
                  <Link
                    href={item.href}
                    onClick={(event) => handleNavigation(event, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group flex h-10 items-center rounded-xl text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-brand",
                      collapsed ? "justify-center px-0" : "gap-3 px-3",
                      isActive
                        ? "bg-brand text-white shadow-[0_10px_24px_rgb(37_99_235/0.2)]"
                        : "text-sidebar-muted hover:bg-sidebar-panel hover:text-sidebar-ink",
                    )}
                  >
                    <Icon className={cn("size-[18px]", isActive && "text-accent")} aria-hidden="true" />
                    {!collapsed && <span>{item.title}</span>}
                  </Link>
                );

                if (!collapsed) return <div key={item.href}>{link}</div>;

                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">{item.title}</TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="border-t border-sidebar-line p-3">
          <div className="rounded-xl border border-brand/10 bg-brand-soft/80 p-3">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-success shadow-[0_0_10px_var(--success)]" />
              <span className="text-xs font-semibold">Foundation ready</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-4 text-sidebar-muted">No business feature is connected yet.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const collapsed = useSidebarStore((state) => state.collapsed);
  const mobileOpen = useSidebarStore((state) => state.mobileOpen);
  const setMobileOpen = useSidebarStore((state) => state.setMobileOpen);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop, setMobileOpen]);

  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden overflow-hidden border-r border-sidebar-line bg-sidebar shadow-[8px_0_40px_rgb(37_99_235/0.04)] transition-[width] duration-200 lg:block",
          collapsed ? "w-[5.25rem]" : "w-[17rem]",
        )}
      >
        <SidebarContent collapsed={collapsed} />
      </aside>

      <Modal open={mobileOpen} onOpenChange={setMobileOpen}>
        <ModalContent
          hideClose
          className="inset-y-2 left-2 right-auto top-2 h-[calc(100dvh-1rem)] max-h-none w-[min(19rem,calc(100vw-1rem))] translate-x-0 translate-y-0 overflow-hidden rounded-panel border-sidebar-line bg-sidebar p-0 sm:left-2 sm:top-2 sm:w-[19rem] sm:max-w-none sm:translate-x-0 sm:translate-y-0"
        >
          <ModalTitle className="sr-only">Dashboard navigation</ModalTitle>
          <ModalDescription className="sr-only">Navigate between the dashboard UI showcase sections.</ModalDescription>
          <SidebarContent mobile onNavigate={() => setMobileOpen(false)} />
        </ModalContent>
      </Modal>
    </>
  );
}
