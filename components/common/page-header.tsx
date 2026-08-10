import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, action, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <Eyebrow className="mb-2 tracking-[0.18em]">{eyebrow}</Eyebrow>
        )}
        <Heading level={1} size="h1" balance>{title}</Heading>
        {description && <Text size="sm" tone="muted" className="mt-3 max-w-xl sm:text-base">{description}</Text>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}
