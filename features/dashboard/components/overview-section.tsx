"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowRight, Blocks, Layers3, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";
import { useUIStore } from "@/store/ui.store";

const metrics = [
  { label: "UI primitives", value: "21", note: "Accessible building blocks", icon: Blocks, tone: "bg-brand-soft text-brand" },
  { label: "Theme modes", value: "02", note: "Light and dark tokens", icon: Sparkles, tone: "bg-warning-soft text-warning" },
  { label: "Feature modules", value: "00", note: "Intentionally unopinionated", icon: Layers3, tone: "bg-info-soft text-info" },
  { label: "Type coverage", value: "100%", note: "Strict TypeScript baseline", icon: ShieldCheck, tone: "bg-success-soft text-success" },
];

export function OverviewSection() {
  const setCreateModalOpen = useUIStore((state) => state.setCreateModalOpen);

  return (
    <section className="space-y-4" aria-labelledby="overview-heading">
      <div className="aurora-surface relative isolate overflow-hidden rounded-[1.75rem] border border-white/90 text-ink shadow-panel dark:border-line">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-24 -top-28 size-80 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute bottom-0 right-[20%] size-44 translate-y-1/2 rounded-full bg-accent/35 blur-3xl" />

        <div className="relative grid min-h-[25rem] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-11">
            <div>
              <Badge tone="brand"><span className="size-1.5 rounded-full bg-brand" />Initial release · v0.1</Badge>
              <h2 id="overview-heading" className="mt-7 max-w-2xl text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Structure first.
                <span className="block font-display font-medium text-brand">Polish built in.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-6 text-muted sm:text-base">
                A feature-ready Next.js foundation with clear boundaries, considered interaction states, and a visual language that already feels like a product.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => setCreateModalOpen(true)}>
                <Plus className="size-4" aria-hidden="true" />
                Open starter modal
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={ROUTES.components}>
                  Explore components
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative hidden items-center justify-center border-l border-brand/10 p-10 lg:flex">
            <div className="relative w-full max-w-md rotate-[1.5deg] rounded-2xl border border-white/90 bg-panel/75 p-4 shadow-float backdrop-blur-xl dark:border-line">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex gap-1.5"><span className="size-2 rounded-full bg-[#f472b6]" /><span className="size-2 rounded-full bg-[#67e8f9]" /><span className="size-2 rounded-full bg-accent" /></div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Vista preview</span>
              </div>
              <div className="mt-4 grid grid-cols-[5.5rem_1fr] gap-3">
                <div className="space-y-2 rounded-xl bg-brand-soft p-2.5">
                  {["w-8", "w-12", "w-10", "w-14"].map((width, index) => (
                    <div key={index} className={`h-1.5 rounded-full bg-brand/20 ${width}`} />
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {[12, 16, 20].map((height) => (
                      <div key={height} className="rounded-lg border bg-panel p-2 shadow-control">
                        <span className="block h-1 w-7 rounded-full bg-line-strong" />
                        <span className="mt-3 block w-10 rounded bg-ink/75" style={{ height }} />
                      </div>
                    ))}
                  </div>
                  <div className="flex h-36 items-end gap-2 rounded-xl border bg-panel-muted/80 p-4">
                    {[36, 58, 44, 82, 63, 92, 72].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t bg-brand" style={{ height: `${height}%`, opacity: 0.48 + index * 0.07 }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 flex items-center gap-2 rounded-xl bg-accent px-3 py-2 text-accent-ink shadow-xl">
                <span className="grid size-6 place-items-center rounded-lg bg-accent-ink text-accent"><ArrowRight className="size-3.5" /></span>
                <div><p className="text-[10px] font-bold">Ready to extend</p><p className="text-[9px] opacity-65">Add your first feature</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, note, icon: Icon, tone }, index) => (
          <div key={label} className="animate-enter-up rounded-panel border border-white/90 bg-panel/90 p-5 shadow-panel backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand/20 dark:border-line" style={{ animationDelay: `${index * 60}ms` }}>
            <div className="flex items-start justify-between">
              <div className={`grid size-9 place-items-center rounded-xl ${tone}`}><Icon className="size-4" aria-hidden="true" /></div>
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-subtle">0{index + 1}</span>
            </div>
            <p className="number-tabular mt-5 text-3xl font-semibold tracking-[-0.05em]">{value}</p>
            <p className="mt-1 text-xs font-semibold">{label}</p>
            <p className="mt-1 text-[11px] leading-4 text-muted">{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
