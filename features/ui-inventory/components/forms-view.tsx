"use client";

import { FormEvent, useState } from "react";
import { AtSign, CalendarDays, Check, Eye, Search, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { ComponentPreview } from "@/components/common/component-preview";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export function FormsView() {
  const [notifications, setNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("team");

  const submitExample = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Example form submitted", { description: "Wire this handler to your feature mutation." });
  };

  return (
    <section id="forms" className="section-anchor space-y-6" aria-labelledby="forms-title">
      <SectionHeading
        id="forms-title"
        index="03 · Form controls"
        title="Input states that communicate clearly"
        description="Every field has visible labels, predictable focus, useful validation states, and enough space for real content."
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <ComponentPreview title="Text fields" description="Default, assisted, disabled, and invalid states." code="<Input /> · <Textarea />">
          <form className="space-y-5" onSubmit={submitExample}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="showcase-name">Project name</Label>
                <Input id="showcase-name" placeholder="Northstar dashboard" />
                <p className="text-[11px] text-muted">Use a short, recognizable name.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="showcase-email">Contact email</Label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
                  <Input id="showcase-email" type="email" defaultValue="hello@vista.dev" className="pl-9" />
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="showcase-search">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
                  <Input id="showcase-search" type="search" placeholder="Search components..." className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="showcase-disabled">Disabled input</Label>
                <Input id="showcase-disabled" value="Managed by your organization" disabled readOnly />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="showcase-invalid">Project slug</Label>
              <Input id="showcase-invalid" defaultValue="not valid!" aria-invalid="true" aria-describedby="slug-error" />
              <p id="slug-error" className="text-[11px] font-medium text-danger">Use lowercase letters, numbers, and hyphens only.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4"><Label htmlFor="showcase-description">Description</Label><span className="text-[10px] text-subtle">0 / 240</span></div>
              <Textarea id="showcase-description" placeholder="Describe the purpose of this project..." />
            </div>
            <div className="flex justify-end gap-2 border-t pt-5">
              <Button type="button" variant="secondary">Cancel</Button>
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </ComponentPreview>

        <div className="grid gap-4">
          <ComponentPreview title="Selection controls" description="Native intent with polished interaction." code="<Select /> · <Checkbox /> · <Switch />">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="showcase-role">Default role</Label>
                <Select defaultValue="editor">
                  <SelectTrigger id="showcase-role"><SelectValue placeholder="Choose a role" /></SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Access roles</SelectLabel>
                      <SelectItem value="admin">Administrator</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 rounded-xl border bg-panel-muted p-4">
                <div className="flex items-start gap-3">
                  <Checkbox id="showcase-terms" defaultChecked />
                  <div><Label htmlFor="showcase-terms">Accept team guidelines</Label><p className="mt-1 text-[11px] leading-4 text-muted">Required before collaborators can be invited.</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox id="showcase-updates" />
                  <div><Label htmlFor="showcase-updates">Product updates</Label><p className="mt-1 text-[11px] leading-4 text-muted">Receive occasional release notes.</p></div>
                </div>
              </div>

              <div className="divide-y rounded-xl border">
                <div className="flex items-center justify-between gap-4 p-4">
                  <div><Label htmlFor="notification-switch">Push notifications</Label><p className="mt-1 text-[11px] text-muted">Get updates for assigned work.</p></div>
                  <Switch id="notification-switch" checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center justify-between gap-4 p-4">
                  <div><Label htmlFor="digest-switch">Weekly digest</Label><p className="mt-1 text-[11px] text-muted">A concise Monday summary.</p></div>
                  <Switch id="digest-switch" checked={weeklyDigest} onCheckedChange={setWeeklyDigest} />
                </div>
              </div>
            </div>
          </ComponentPreview>

          <ComponentPreview title="Choice cards" description="A larger single-select pattern for consequential options.">
            <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-3" role="radiogroup" aria-label="Plan selection">
              {[{ id: "solo", label: "Solo", price: "$0" }, { id: "team", label: "Team", price: "$19" }, { id: "scale", label: "Scale", price: "$49" }].map((plan) => {
                const selected = selectedPlan === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative rounded-xl border p-3 text-left outline-none transition focus-visible:ring-[3px] focus-visible:ring-brand/20 ${selected ? "border-brand bg-brand-soft" : "bg-panel hover:border-line-strong"}`}
                  >
                    {selected && <span className="absolute right-2 top-2 grid size-4 place-items-center rounded-full bg-brand text-white"><Check className="size-2.5" strokeWidth={3} /></span>}
                    <p className="text-xs font-semibold">{plan.label}</p>
                    <p className="mt-3 text-lg font-semibold tracking-tight">{plan.price}<span className="text-[10px] font-normal text-muted"> / mo</span></p>
                  </button>
                );
              })}
            </div>
          </ComponentPreview>
        </div>
      </div>

      <ComponentPreview title="Specialized inputs" description="Patterns for dates, visibility, and file upload.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2"><Label htmlFor="showcase-date">Start date</Label><div className="relative"><CalendarDays className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" /><Input id="showcase-date" type="date" className="pl-9" /></div></div>
          <div className="space-y-2"><Label htmlFor="showcase-password">Password</Label><div className="relative"><Input id="showcase-password" type="password" defaultValue="password" className="pr-10" /><button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label="Show password"><Eye className="size-4" /></button></div></div>
          <button type="button" className="flex min-h-24 items-center justify-center gap-3 rounded-xl border border-dashed bg-panel-muted px-4 text-left outline-none transition hover:border-brand hover:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-brand/20">
            <span className="grid size-9 place-items-center rounded-xl bg-panel text-brand shadow-control"><UploadCloud className="size-4" /></span>
            <span><span className="block text-xs font-semibold">Upload a file</span><span className="mt-0.5 block text-[10px] text-muted">PNG, JPG, or PDF · 10 MB</span></span>
          </button>
        </div>
      </ComponentPreview>
    </section>
  );
}
