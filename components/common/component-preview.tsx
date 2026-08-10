import { cn } from "@/lib/utils";

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  code?: string;
  contentClassName?: string;
}

export function ComponentPreview({
  title,
  description,
  code,
  className,
  contentClassName,
  children,
  ...props
}: ComponentPreviewProps) {
  return (
    <div className={cn("overflow-hidden rounded-panel border bg-panel shadow-panel", className)} {...props}>
      <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          {description && <p className="mt-1 text-xs leading-5 text-muted">{description}</p>}
        </div>
        {code && (
          <code className="hidden rounded-md bg-panel-muted px-2 py-1 font-mono text-[10px] text-muted sm:block">{code}</code>
        )}
      </div>
      <div className={cn("p-5", contentClassName)}>{children}</div>
    </div>
  );
}
