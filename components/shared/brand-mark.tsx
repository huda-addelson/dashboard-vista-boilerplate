import { cn } from "@/lib/utils";
import { VistaLogo } from "./vista-logo";

interface BrandMarkProps {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, inverse = false, className }: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[0.9rem] bg-[linear-gradient(145deg,var(--brand),var(--brand-strong))] text-white shadow-[0_8px_22px_rgb(37_99_235/0.24)]">
        <div className="absolute inset-x-1 top-0 h-px bg-white/45" />
        <VistaLogo className="size-7" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <div className={cn("text-sm font-bold tracking-[-0.02em]", inverse ? "text-sidebar-ink" : "text-ink")}>
            Vista
          </div>
          <div className={cn("text-[10px] font-semibold uppercase tracking-[0.16em]", inverse ? "text-sidebar-muted" : "text-muted")}>
            Dashboard
          </div>
        </div>
      )}
    </div>
  );
}
