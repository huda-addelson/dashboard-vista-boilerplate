"use client";

import { type CSSProperties, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sun,
  Type,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ROUTES } from "@/constants";
import { getProfileInitials, getProfileName, useProfileStore } from "@/features/profile";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/settings.store";
import { useSidebarStore } from "@/store/sidebar.store";
import { useUIStore } from "@/store/ui.store";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const profile = useProfileStore((state) => state.profile);
  const pushNotifications = useSettingsStore((state) => state.pushNotifications);
  const fontScale = useSettingsStore((state) => state.fontScale);
  const updatePreferences = useSettingsStore((state) => state.updatePreferences);
  const collapsed = useSidebarStore((state) => state.collapsed);
  const toggleCollapsed = useSidebarStore((state) => state.toggleCollapsed);
  const setMobileOpen = useSidebarStore((state) => state.setMobileOpen);
  const setCommandOpen = useUIStore((state) => state.setCommandOpen);
  const setCreateModalOpen = useUIStore((state) => state.setCreateModalOpen);

  useEffect(() => setMounted(true), []);

  const pageDetails = {
    [ROUTES.dashboard]: {
      title: "UI foundation",
      description: "Everything begins with a reliable primitive.",
    },
    [ROUTES.foundations]: {
      title: "Foundations",
      description: "Typography, color, spacing, radius, and elevation.",
    },
    [ROUTES.components]: {
      title: "Components",
      description: "Reusable actions, surfaces, navigation, and status UI.",
    },
    [ROUTES.forms]: {
      title: "Form controls",
      description: "Inputs, selections, validation, and field states.",
    },
    [ROUTES.feedback]: {
      title: "Feedback",
      description: "Alerts, overlays, loading, progress, and toast messages.",
    },
    [ROUTES.dataDisplay]: {
      title: "Data display",
      description: "Tables, pagination, details, and empty states.",
    },
    [ROUTES.profile]: {
      title: "Profile",
      description: "Manage your personal details and account identity.",
    },
    [ROUTES.settings]: {
      title: "Settings",
      description: "Personalize appearance and dashboard preferences.",
    },
  }[pathname] ?? { title: "Vista", description: "Modern dashboard foundation." };

  const avatarToneClasses = {
    brand: "bg-brand text-white",
    info: "bg-info text-white",
    success: "bg-success text-white",
    warning: "bg-warning text-white",
  } as const;
  const sliderStyle = {
    "--slider-progress": `${((fontScale - 90) / 25) * 100}%`,
  } as CSSProperties;

  return (
    <header className="sticky top-0 z-40 flex h-[4.75rem] shrink-0 items-center border-b border-white/80 bg-panel/80 px-4 shadow-[0_1px_18px_rgb(37_99_235/0.06)] backdrop-blur-2xl dark:border-line sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="hidden lg:inline-flex"
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <PanelLeftOpen className="size-4" aria-hidden="true" /> : <PanelLeftClose className="size-4" aria-hidden="true" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{collapsed ? "Expand sidebar" : "Collapse sidebar"}</TooltipContent>
        </Tooltip>
        <Button variant="secondary" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
          <Menu className="size-4" aria-hidden="true" />
        </Button>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-tight text-ink">{pageDetails.title}</p>
          <p className="mt-0.5 hidden text-[11px] text-muted sm:block">{pageDetails.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="hidden h-10 w-56 items-center gap-2 rounded-control border bg-panel px-3 text-left text-sm text-muted shadow-control outline-none transition hover:border-line-strong hover:text-ink focus-visible:ring-[3px] focus-visible:ring-brand/20 md:flex"
        >
          <Search className="size-4" aria-hidden="true" />
          <span>Search UI...</span>
          <Kbd className="ml-auto">Ctrl K</Kbd>
        </button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" className="md:hidden" onClick={() => setCommandOpen(true)} aria-label="Search">
              <Search className="size-4" aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Search components</TooltipContent>
        </Tooltip>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="icon" aria-label={`Adjust dashboard text size, currently ${fontScale}%`}>
              <Type className="size-4" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-72">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold">Text size</p>
                <p className="mt-1 text-[11px] leading-5 text-muted">Adjust the dashboard scale for this device.</p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled={fontScale === 100}
                onClick={() => updatePreferences({ fontScale: 100 })}
                aria-label="Reset text size"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-xs font-bold text-muted" aria-hidden="true">A</span>
              <Slider
                min={90}
                max={115}
                step={5}
                value={fontScale}
                onChange={(event) => updatePreferences({ fontScale: Number(event.target.value) })}
                style={sliderStyle}
                aria-label="Dashboard text size"
                aria-valuetext={`${fontScale}%`}
              />
              <span className="text-lg font-bold text-ink" aria-hidden="true">A</span>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-1.5">
              {[90, 100, 110, 115].map((scale) => (
                <Button
                  key={scale}
                  variant={fontScale === scale ? "primary" : "secondary"}
                  size="sm"
                  className="px-2 text-[10px]"
                  onClick={() => updatePreferences({ fontScale: scale })}
                >
                  {scale}%
                </Button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-panel-muted px-3 py-2 text-[11px] text-muted">
              <span>Saved automatically</span>
              <span className="font-mono font-bold text-brand">{fontScale}%</span>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="icon" className="relative" aria-label="Notifications">
              <Bell className="size-4" aria-hidden="true" />
              {pushNotifications && <span className="absolute right-2 top-2 size-1.5 rounded-full bg-danger ring-2 ring-panel" />}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[min(22rem,calc(100vw-2rem))] p-0">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-[11px] text-muted">UI-ready example content</p>
              </div>
              <span className="rounded-md bg-brand-soft px-2 py-1 text-[10px] font-bold text-brand">2 NEW</span>
            </div>
            <div className="divide-y">
              {[
                ["Foundation installed", "Design tokens and providers are ready."],
                ["No API connected", "Add your first feature service when ready."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-3 px-4 py-3.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold">{title}</p>
                    <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => mounted && setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
            >
              {mounted && resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle theme</TooltipContent>
        </Tooltip>

        {pathname === ROUTES.dashboard && (
          <Button className="hidden sm:inline-flex" onClick={() => setCreateModalOpen(true)}>
            <Plus className="size-4" aria-hidden="true" />
            Create
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex h-10 items-center gap-2 rounded-control border bg-panel p-1 pr-2 outline-none transition hover:border-line-strong focus-visible:ring-[3px] focus-visible:ring-brand/20">
              <Avatar
                initials={getProfileInitials(profile)}
                className={cn("size-8 rounded-lg", avatarToneClasses[profile.avatarTone])}
                status="online"
              />
              <ChevronDown className="hidden size-3.5 text-muted sm:block" aria-hidden="true" />
              <span className="sr-only">Open account menu</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <span className="block text-ink">{getProfileName(profile)}</span>
              <span className="mt-0.5 block font-normal text-muted">{profile.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={ROUTES.profile}><UserRound />Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={ROUTES.settings}><Settings />Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast.info("Help center is ready to connect", { description: "Point this action to your documentation or support portal." })}>
              <CircleHelp />Help center
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem danger onSelect={() => toast.info("Authentication is not connected yet")}><LogOut />Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
