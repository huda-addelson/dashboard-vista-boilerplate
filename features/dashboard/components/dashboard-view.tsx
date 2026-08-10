import Link from "next/link";
import { ArrowUpRight, Blocks, FormInput, Github, MessageSquareText, Palette, Plus, TableProperties } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";
import { OverviewSection } from "./overview-section";

const inventoryItems = [
  { title: "Foundations", description: "Typography, color, spacing, and elevation.", href: ROUTES.foundations, icon: Palette, tone: "bg-brand-soft text-brand" },
  { title: "Components", description: "Buttons, cards, badges, tabs, and menus.", href: ROUTES.components, icon: Blocks, tone: "bg-info-soft text-info" },
  { title: "Form controls", description: "Inputs, selections, switches, and states.", href: ROUTES.forms, icon: FormInput, tone: "bg-success-soft text-success" },
  { title: "Feedback", description: "Alerts, overlays, progress, and loading.", href: ROUTES.feedback, icon: MessageSquareText, tone: "bg-warning-soft text-warning" },
  { title: "Data display", description: "Tables, pagination, and empty states.", href: ROUTES.dataDisplay, icon: TableProperties, tone: "bg-danger-soft text-danger" },
] as const;

export function DashboardView() {
  return (
    <div className="space-y-12 pb-10 lg:space-y-16">
      <div className="space-y-7">
        <PageHeader
          eyebrow="Vista dashboard"
          title="The interface foundation is the first feature."
          description="A modern, responsive starting point with the base components rendered in context. Inspect it, reshape the tokens, then build domain features on top."
          action={<Badge tone="success"><span className="size-1.5 rounded-full bg-success" />All systems ready</Badge>}
        />
        <OverviewSection />
      </div>

      <section aria-labelledby="inventory-title">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand">UI inventory</p>
            <h2 id="inventory-title" className="mt-2 text-2xl font-bold tracking-[-0.04em]">Explore every building block</h2>
            <p className="mt-2 text-sm text-muted">Each category now has its own focused page and route.</p>
          </div>
          <Badge tone="brand">5 pages</Badge>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {inventoryItems.map(({ title, description, href, icon: Icon, tone }, index) => (
            <Link
              key={href}
              href={href}
              className="group rounded-panel border border-white/90 bg-panel/90 p-4 shadow-panel outline-none transition hover:-translate-y-1 hover:border-brand/25 focus-visible:ring-[3px] focus-visible:ring-brand/20 dark:border-line"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="font-mono text-[9px] font-bold text-subtle">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-sm font-bold">{title}</h3>
              <p className="mt-1.5 min-h-10 text-[11px] leading-5 text-muted">{description}</p>
              <span className="mt-4 flex items-center gap-1 text-[11px] font-bold text-brand">
                Open page <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="flex flex-col gap-4 border-t border-line-strong pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <div><p className="font-semibold text-ink">Vista Dashboard</p><p className="mt-1">Initial UI foundation · no business features connected.</p></div>
        <div className="flex items-center gap-2"><Button variant="ghost" size="sm"><Github className="size-4" />Repository</Button><Button variant="secondary" size="sm"><Plus className="size-4" />Add a feature</Button></div>
      </footer>
    </div>
  );
}
