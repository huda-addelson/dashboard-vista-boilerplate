import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  initials: string;
  status?: "online" | "offline" | "busy";
}

const statusColors = {
  online: "bg-success",
  offline: "bg-subtle",
  busy: "bg-danger",
};

export function Avatar({ initials, status, className, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-xl bg-panel-strong text-xs font-bold text-panel",
        className,
      )}
      {...props}
    >
      {initials}
      {status && (
        <span
          className={cn("absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-panel", statusColors[status])}
          aria-label={`${status} status`}
        />
      )}
    </div>
  );
}
