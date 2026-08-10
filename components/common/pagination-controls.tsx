import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
}

export function PaginationControls({ page, totalPages, onPageChange }: PaginationControlsProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-xs text-muted">
        Page <span className="font-semibold text-ink">{page}</span> of {totalPages}
      </p>
      <div className="flex items-center gap-1.5">
        <Button
          variant="secondary"
          size="icon-sm"
          disabled={page <= 1}
          onClick={() => onPageChange?.(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Button>
        {[1, 2, 3].map((item) => (
          <Button
            key={item}
            variant={item === page ? "primary" : "ghost"}
            size="icon-sm"
            onClick={() => onPageChange?.(item)}
            aria-current={item === page ? "page" : undefined}
          >
            {item}
          </Button>
        ))}
        <Button
          variant="secondary"
          size="icon-sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange?.(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
