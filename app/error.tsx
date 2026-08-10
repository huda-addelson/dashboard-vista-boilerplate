"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center bg-canvas p-6">
      <div className="max-w-md rounded-panel border bg-panel p-8 text-center shadow-panel">
        <BrandMark className="mb-7 justify-center" />
        <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-danger-soft text-danger">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">The view went out of focus</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          The page could not be rendered. Try the action again before starting over.
        </p>
        <Button className="mt-6" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      </div>
    </div>
  );
}
