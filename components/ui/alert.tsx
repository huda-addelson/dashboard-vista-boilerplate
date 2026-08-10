import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("relative rounded-xl border p-4 text-sm [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:size-4 [&>svg+div]:pl-7", {
  variants: {
    tone: {
      neutral: "border-line bg-panel-muted text-ink [&>svg]:text-muted",
      info: "border-info/20 bg-info-soft text-info [&>svg]:text-info",
      success: "border-success/20 bg-success-soft text-success [&>svg]:text-success",
      warning: "border-warning/20 bg-warning-soft text-warning [&>svg]:text-warning",
      danger: "border-danger/20 bg-danger-soft text-danger [&>svg]:text-danger",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

export function Alert({ className, tone, ...props }: AlertProps) {
  return <div role="alert" className={cn(alertVariants({ tone }), className)} {...props} />;
}

export function AlertTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={cn("mb-1 font-semibold leading-none", className)} {...props} />;
}

export function AlertDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-current/80 leading-5", className)} {...props} />;
}
