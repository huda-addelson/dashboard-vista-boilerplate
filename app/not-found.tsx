import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VistaLogo } from "@/components/shared/vista-logo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-canvas p-6">
      <div className="max-w-lg text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[linear-gradient(145deg,var(--brand),var(--brand-strong))] text-white shadow-panel">
          <VistaLogo className="size-9" />
        </div>
        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">Error 404</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">Outside the frame.</h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-muted">
          This route is not part of the current dashboard foundation.
        </p>
        <Button asChild className="mt-7">
          <Link href={ROUTES.dashboard}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
