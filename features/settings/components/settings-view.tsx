"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import {
  BellRing,
  Check,
  Grid3X3,
  Laptop,
  Mail,
  MonitorCog,
  Moon,
  MousePointer2,
  PanelLeftClose,
  RefreshCcw,
  Smartphone,
  Sun,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { defaultDashboardPreferences, useSettingsStore } from "@/store/settings.store";
import { useSidebarStore } from "@/store/sidebar.store";

const themeOptions = [
  { id: "light", label: "Light", description: "Bright and focused", icon: Sun, preview: "bg-[#f5faff]" },
  { id: "dark", label: "Dark", description: "Low-light comfort", icon: Moon, preview: "bg-[#07111f]" },
  { id: "system", label: "System", description: "Follow your device", icon: Laptop, preview: "bg-[linear-gradient(135deg,#f5faff_50%,#07111f_50%)]" },
] as const;

interface SettingRowProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function SettingRow({ icon: Icon, title, description, checked, onCheckedChange }: SettingRowProps) {
  return (
    <div className="flex items-center gap-4 px-5 py-4 sm:px-6">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-panel-muted text-muted">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <Label className="block">{title}</Label>
        <p className="mt-1 text-[11px] leading-5 text-muted">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} aria-label={title} />
    </div>
  );
}

export function SettingsView() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const preferences = useSettingsStore();
  const collapsed = useSidebarStore((state) => state.collapsed);
  const setCollapsed = useSidebarStore((state) => state.setCollapsed);

  useEffect(() => setMounted(true), []);

  const updatePreference = <K extends keyof typeof defaultDashboardPreferences>(
    key: K,
    value: (typeof defaultDashboardPreferences)[K],
  ) => preferences.updatePreferences({ [key]: value });

  const resetAll = () => {
    preferences.resetPreferences();
    setCollapsed(false);
    setTheme("light");
    toast.success("Settings restored", { description: "Dashboard preferences are back to their defaults." });
  };

  return (
    <div className="space-y-7 pb-10">
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Personalize the dashboard appearance, navigation, motion, and notification preferences."
        action={<Badge tone="success"><Check className="size-3" />Auto-saved</Badge>}
      />

      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="xl:col-span-2">
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand"><MonitorCog className="size-5" /></span>
              <div><CardTitle>Appearance</CardTitle><CardDescription>Choose how Vista looks on this device.</CardDescription></div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 pt-6 sm:grid-cols-3">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const selected = mounted && theme === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  className={cn(
                    "group rounded-2xl border bg-panel p-3 text-left outline-none transition hover:-translate-y-0.5 hover:border-brand/40 focus-visible:ring-[3px] focus-visible:ring-brand/20",
                    selected && "border-brand bg-brand-soft/40 ring-1 ring-brand",
                  )}
                  aria-pressed={selected}
                >
                  <div className={cn("relative h-24 overflow-hidden rounded-xl border", option.preview)}>
                    <div className="absolute inset-x-3 top-3 h-3 rounded bg-white/80 shadow-sm" />
                    <div className="absolute bottom-3 left-3 top-9 w-8 rounded bg-brand/80" />
                    <div className="absolute bottom-3 left-14 right-3 top-9 rounded bg-white/75 shadow-sm" />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Icon className="size-4 text-muted" />
                    <div><p className="text-xs font-semibold">{option.label}</p><p className="text-[10px] text-muted">{option.description}</p></div>
                    {selected && <span className="ml-auto grid size-5 place-items-center rounded-full bg-brand text-white"><Check className="size-3" /></span>}
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-info-soft text-info"><MousePointer2 className="size-5" /></span>
              <div><CardTitle>Interface</CardTitle><CardDescription>Control navigation density and visual effects.</CardDescription></div>
            </div>
          </CardHeader>
          <CardContent className="divide-y p-0">
            <SettingRow icon={PanelLeftClose} title="Compact sidebar" description="Collapse the desktop navigation to icon-only mode." checked={collapsed} onCheckedChange={setCollapsed} />
            <SettingRow icon={Grid3X3} title="Vista grid" description="Show the subtle alignment grid behind dashboard content." checked={preferences.showGrid} onCheckedChange={(value) => updatePreference("showGrid", value)} />
            <SettingRow icon={MousePointer2} title="Reduce motion" description="Minimize transitions and decorative animations." checked={preferences.reducedMotion} onCheckedChange={(value) => updatePreference("reducedMotion", value)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-success-soft text-success"><BellRing className="size-5" /></span>
              <div><CardTitle>Notifications</CardTitle><CardDescription>Select which updates you want to receive.</CardDescription></div>
            </div>
          </CardHeader>
          <CardContent className="divide-y p-0">
            <SettingRow icon={Mail} title="Email notifications" description="Receive important account and security updates." checked={preferences.emailNotifications} onCheckedChange={(value) => updatePreference("emailNotifications", value)} />
            <SettingRow icon={Smartphone} title="Push notifications" description="Show browser notifications for new activity." checked={preferences.pushNotifications} onCheckedChange={(value) => updatePreference("pushNotifications", value)} />
            <SettingRow icon={BellRing} title="Weekly summary" description="Get a concise summary every Monday morning." checked={preferences.weeklySummary} onCheckedChange={(value) => updatePreference("weeklySummary", value)} />
            <SettingRow icon={MonitorCog} title="Product updates" description="Learn about new components and improvements." checked={preferences.productUpdates} onCheckedChange={(value) => updatePreference("productUpdates", value)} />
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 rounded-panel border border-dashed bg-panel/70 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-sm font-semibold">Restore default settings</p><p className="mt-1 text-xs text-muted">Reset appearance, interface, and notification preferences.</p></div>
        <Button variant="secondary" onClick={resetAll}><RefreshCcw className="size-4" />Restore defaults</Button>
      </div>
    </div>
  );
}
