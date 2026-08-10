"use client";

import { useState } from "react";
import { Download, FileBox, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { ComponentPreview } from "@/components/common/component-preview";
import { EmptyState } from "@/components/common/empty-state";
import { PaginationControls } from "@/components/common/pagination-controls";
import { SectionHeading } from "@/components/common/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { tableRows } from "../data/showcase-data";

const statusTone = {
  Active: "success",
  Review: "warning",
  Draft: "neutral",
} as const;

export function DataDisplayView() {
  const [page, setPage] = useState(1);

  return (
    <section id="data-display" className="section-anchor space-y-6" aria-labelledby="data-display-title">
      <SectionHeading
        id="data-display-title"
        index="05 · Data display"
        title="Dense information without the visual weight"
        description="Tables, statuses, progress, pagination, and empty states complete the initial surface inventory."
      />

      <ComponentPreview title="Data table" description="Responsive horizontal overflow with clear row actions." code="<Table />" contentClassName="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent"><TableHead>Project</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Progress</TableHead><TableHead className="w-14"><span className="sr-only">Actions</span></TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {tableRows.map((row) => (
              <TableRow key={row.name}>
                <TableCell><div className="flex min-w-48 items-center gap-3"><Avatar initials={row.initials} /><div><p className="text-xs font-semibold">{row.name}</p><p className="mt-0.5 text-[11px] text-muted">{row.owner}</p></div></div></TableCell>
                <TableCell><span className="text-xs text-muted">{row.type}</span></TableCell>
                <TableCell><Badge tone={statusTone[row.status]}>{row.status}</Badge></TableCell>
                <TableCell><div className="flex min-w-32 items-center gap-3"><Progress value={row.progress} className="h-1.5" /><span className="number-tabular w-8 text-right text-[11px] text-muted">{row.progress}%</span></div></TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.name}`}><MoreHorizontal className="size-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end"><DropdownMenuItem><Pencil />Edit project</DropdownMenuItem><DropdownMenuItem><Download />Export</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem danger><Trash2 />Delete</DropdownMenuItem></DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="border-t px-4 py-4"><PaginationControls page={page} totalPages={3} onPageChange={setPage} /></div>
      </ComponentPreview>

      <div className="grid gap-4 lg:grid-cols-2">
        <ComponentPreview title="Empty state" description="A useful next step, not a dead end." contentClassName="p-4">
          <EmptyState
            icon={FileBox}
            title="No reports created yet"
            description="Create a report when your first feature supplies a data source."
            action={<Button size="sm">Create report</Button>}
          />
        </ComponentPreview>

        <ComponentPreview title="Key-value details" description="Compact metadata for side panels and detail pages.">
          <dl className="divide-y rounded-xl border">
            {[
              ["Project ID", "prj_8d192f"],
              ["Environment", "Production"],
              ["Region", "Singapore (ap-southeast-1)"],
              ["Created", "December 18, 2025"],
            ].map(([term, detail]) => (
              <div key={term} className="grid gap-1 px-4 py-3 sm:grid-cols-[8rem_1fr] sm:items-center">
                <dt className="text-[11px] text-muted">{term}</dt>
                <dd className="break-all text-xs font-medium sm:text-right">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex justify-end"><Button variant="secondary" size="sm">Copy details</Button></div>
        </ComponentPreview>
      </div>
    </section>
  );
}
