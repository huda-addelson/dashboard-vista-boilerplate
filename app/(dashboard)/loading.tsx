import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-72 max-w-full" />
        <Skeleton className="h-5 w-[32rem] max-w-full" />
      </div>
      <Skeleton className="h-80 w-full rounded-panel" />
      <div className="grid gap-4 md:grid-cols-3">
        <Skeleton className="h-32 rounded-panel" />
        <Skeleton className="h-32 rounded-panel" />
        <Skeleton className="h-32 rounded-panel" />
      </div>
    </div>
  );
}
