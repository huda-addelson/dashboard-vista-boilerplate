import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  index: string;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeading({ id, index, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-3 border-t border-line-strong pt-5 sm:grid-cols-[9rem_1fr]", className)}>
      <Eyebrow>{index}</Eyebrow>
      <div className="max-w-2xl">
        <Heading id={id} level={2} size="h2">{title}</Heading>
        <Text size="sm" tone="muted" className="mt-2">{description}</Text>
      </div>
    </div>
  );
}
