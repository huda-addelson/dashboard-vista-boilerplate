"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { SIDEBAR_SECTIONS } from "@/constants";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle } from "@/components/ui/modal";
import { useUIStore } from "@/store/ui.store";

export function CommandMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const open = useUIStore((state) => state.commandOpen);
  const setOpen = useUIStore((state) => state.setCommandOpen);
  const [query, setQuery] = useState("");
  const items = SIDEBAR_SECTIONS.flatMap((section) => section.items);
  const filteredItems = items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [open, setOpen]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");

    const [route, sectionId] = href.split("#");
    if (route !== pathname) {
      router.push(href);
      return;
    }

    requestAnimationFrame(() => {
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
    });
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalContent className="overflow-hidden p-0 sm:max-w-xl" hideClose>
        <ModalHeader className="sr-only">
          <ModalTitle>Command menu</ModalTitle>
          <ModalDescription>Search dashboard sections and navigate.</ModalDescription>
        </ModalHeader>
        <div className="relative border-b">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sections and components..."
            className="h-14 rounded-none border-0 bg-transparent pl-11 pr-16 shadow-none focus:ring-0"
          />
          <Kbd className="absolute right-4 top-1/2 -translate-y-1/2">ESC</Kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          <p className="px-2 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-subtle">Navigate</p>
          {filteredItems.length ? (
            filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => navigate(item.href)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm outline-none transition hover:bg-panel-muted focus-visible:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-brand/20"
                >
                  <span className="grid size-8 place-items-center rounded-lg border bg-panel-muted text-muted">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{item.title}</span>
                  <ArrowUpRight className="ml-auto size-4 text-subtle" aria-hidden="true" />
                </button>
              );
            })
          ) : (
            <p className="px-3 py-10 text-center text-sm text-muted">No matching section found.</p>
          )}
        </div>
        <div className="flex items-center justify-between border-t bg-panel-muted/60 px-4 py-3 text-[11px] text-muted">
          <span>Vista command bar</span>
          <span className="flex items-center gap-1.5"><Kbd>Enter</Kbd> to open</span>
        </div>
      </ModalContent>
    </Modal>
  );
}
