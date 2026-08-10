"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Download, MoreHorizontal, Plus, Settings2, Sparkles, Trash2 } from "lucide-react";
import { ComponentPreview } from "@/components/common/component-preview";
import { SectionHeading } from "@/components/common/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ComponentsView() {
  const [compact, setCompact] = useState(false);

  return (
    <section id="components" className="section-anchor space-y-6" aria-labelledby="components-title">
      <SectionHeading
        id="components-title"
        index="02 · Components"
        title="Primitives made for real product work"
        description="Buttons, badges, cards, menus, and tabs include useful variants without turning the system into a configuration maze."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <ComponentPreview title="Buttons" description="Clear hierarchy across action types." code={'<Button variant="..." />'}>
          <div className="flex flex-wrap items-center gap-3">
            <Button><Plus className="size-4" />Primary</Button>
            <Button variant="accent"><Sparkles className="size-4" />Accent</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive"><Trash2 className="size-4" />Delete</Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large <ArrowRight className="size-4" /></Button>
            <Button size="icon" variant="secondary" aria-label="Download"><Download className="size-4" /></Button>
            <Button disabled>Disabled</Button>
          </div>
        </ComponentPreview>

        <ComponentPreview title="Badges and status" description="Compact labels preserve meaning without visual noise." code={'<Badge tone="..." />'}>
          <div className="flex flex-wrap gap-2.5">
            <Badge>Neutral</Badge><Badge tone="brand">Brand</Badge><Badge tone="accent">New</Badge><Badge tone="success"><Check className="size-3" />Active</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Blocked</Badge><Badge tone="info">Info</Badge><Badge tone="outline">Outline</Badge>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border bg-panel-muted p-3">
              <Avatar initials="AK" status="online" />
              <div className="min-w-0"><p className="truncate text-xs font-semibold">Alex Kim</p><p className="text-[11px] text-muted">Product designer</p></div>
              <Badge tone="success" className="ml-auto">Online</Badge>
            </div>
            <div className="flex items-center gap-3 rounded-xl border bg-panel-muted p-3">
              <div className="flex -space-x-2"><Avatar initials="MR" className="ring-2 ring-panel" /><Avatar initials="JL" className="bg-brand ring-2 ring-panel" /><Avatar initials="+6" className="bg-panel-strong ring-2 ring-panel" /></div>
              <span className="text-xs text-muted">Team members</span>
            </div>
          </div>
        </ComponentPreview>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <ComponentPreview title="Cards" description="Structured surfaces with optional footer actions." code="<Card />">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="shadow-none">
              <CardHeader><div className="mb-2 grid size-9 place-items-center rounded-xl bg-brand-soft text-brand"><Sparkles className="size-4" /></div><CardTitle>Feature-ready card</CardTitle><CardDescription>Use the composition API to keep content flexible.</CardDescription></CardHeader>
              <CardFooter><Button size="sm">Open card</Button><Button size="sm" variant="ghost">Dismiss</Button></CardFooter>
            </Card>
            <Card className="overflow-hidden border-0 bg-panel-strong text-panel shadow-none">
              <CardHeader><Badge tone="accent">PRO</Badge><CardTitle className="mt-3 text-xl">A stronger starting point.</CardTitle><CardDescription className="text-panel/60">Semantic tokens and accessible behavior are already wired.</CardDescription></CardHeader>
              <CardContent><Button variant="accent" size="sm">View architecture <ArrowRight className="size-3.5" /></Button></CardContent>
            </Card>
          </div>
        </ComponentPreview>

        <ComponentPreview title="Tabs and menu" description="Keyboard-ready navigation and action menus." code="<Tabs /> · <DropdownMenu />">
          <Tabs defaultValue="overview">
            <div className="flex items-center justify-between gap-3">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="secondary" size="icon-sm" aria-label="Open menu"><MoreHorizontal className="size-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>View options</DropdownMenuLabel>
                  <DropdownMenuCheckboxItem checked={compact} onCheckedChange={(value) => setCompact(Boolean(value))}>Compact density</DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem><Settings2 />Configure</DropdownMenuItem>
                  <DropdownMenuItem><Download />Export data</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <TabsContent value="overview"><div className="rounded-xl border bg-panel-muted p-4"><p className="text-xs font-semibold">Overview panel</p><p className="mt-1 text-xs leading-5 text-muted">The active tab uses a quiet elevated treatment.</p></div></TabsContent>
            <TabsContent value="activity"><div className="rounded-xl border bg-panel-muted p-4 text-xs text-muted">Recent activity will appear here.</div></TabsContent>
            <TabsContent value="settings"><div className="rounded-xl border bg-panel-muted p-4 text-xs text-muted">Component settings will appear here.</div></TabsContent>
          </Tabs>
          <button className="mt-5 flex w-full items-center justify-between rounded-xl border bg-panel px-3 py-2.5 text-xs font-medium outline-none hover:bg-panel-muted focus-visible:ring-[3px] focus-visible:ring-brand/20">
            Density: {compact ? "Compact" : "Comfortable"}<ChevronDown className="size-4 text-muted" />
          </button>
        </ComponentPreview>
      </div>
    </section>
  );
}
