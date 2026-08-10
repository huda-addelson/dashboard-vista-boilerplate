import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

export function Progress({ value, className, ...props }: ProgressProps) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={normalizedValue}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-line", className)}
      {...props}
    >
      <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${normalizedValue}%` }} />
    </div>
  );
}
