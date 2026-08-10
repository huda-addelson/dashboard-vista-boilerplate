import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const textVariants = cva("text-ink", {
  variants: {
    size: {
      xs: "text-xs leading-5",
      sm: "text-sm leading-6",
      md: "text-base leading-7",
      lg: "text-lg leading-8",
      lead: "text-lg leading-8 sm:text-xl sm:leading-9",
    },
    tone: {
      default: "text-ink",
      muted: "text-muted",
      subtle: "text-subtle",
      brand: "text-brand",
      success: "text-success",
      warning: "text-warning",
      danger: "text-danger",
      inherit: "text-inherit",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    font: {
      sans: "font-sans",
      mono: "font-mono",
    },
  },
  defaultVariants: {
    size: "sm",
    tone: "default",
    weight: "normal",
    font: "sans",
  },
});

type TextElement = "p" | "span" | "div";

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: TextElement;
}

export function Text({ as: Component = "p", size, tone, weight, font, className, ...props }: TextProps) {
  return <Component className={cn(textVariants({ size, tone, weight, font }), className)} {...props} />;
}

export const headingVariants = cva("font-display tracking-[-0.035em] text-ink", {
  variants: {
    size: {
      display: "text-4xl leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl",
      h1: "text-3xl leading-[1.12] tracking-[-0.045em] sm:text-4xl",
      h2: "text-2xl leading-[1.2] sm:text-3xl",
      h3: "text-xl leading-[1.25] sm:text-2xl",
      h4: "text-lg leading-[1.35] sm:text-xl",
      h5: "text-base leading-[1.4]",
      h6: "text-sm leading-[1.4]",
    },
    tone: {
      default: "text-ink",
      muted: "text-muted",
      brand: "text-brand",
      inherit: "text-inherit",
    },
    weight: {
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    tone: "default",
    weight: "semibold",
  },
});

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingElement = `h${HeadingLevel}`;

const headingSizeByLevel = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const;

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
  level?: HeadingLevel;
  balance?: boolean;
}

export function Heading({
  level = 2,
  size,
  tone,
  weight,
  balance = false,
  className,
  ...props
}: HeadingProps) {
  const Component = `h${level}` as HeadingElement;

  return (
    <Component
      className={cn(
        headingVariants({ size: size ?? headingSizeByLevel[level], tone, weight }),
        balance && "text-balance",
        className,
      )}
      {...props}
    />
  );
}

interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  as?: "p" | "span";
  tone?: "brand" | "muted" | "subtle";
}

export function Eyebrow({ as = "p", tone = "brand", className, ...props }: EyebrowProps) {
  return (
    <Text
      as={as}
      size="xs"
      tone={tone}
      weight="bold"
      font="mono"
      className={cn("text-[10px] uppercase tracking-[0.16em]", className)}
      {...props}
    />
  );
}

export function InlineCode({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn("rounded-md bg-panel-muted px-1.5 py-0.5 font-mono text-[0.85em] text-brand", className)}
      {...props}
    />
  );
}
