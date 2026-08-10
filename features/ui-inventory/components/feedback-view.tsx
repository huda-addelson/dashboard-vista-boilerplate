"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, Info, LoaderCircle, MessageSquareText, ShieldAlert, Trash2, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { ComponentPreview } from "@/components/common/component-preview";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { SectionHeading } from "@/components/common/section-heading";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal, ModalClose, ModalContent, ModalDescription, ModalFooter, ModalHeader, ModalTitle } from "@/components/ui/modal";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function FeedbackView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <section id="feedback" className="section-anchor space-y-6" aria-labelledby="feedback-title">
      <SectionHeading
        id="feedback-title"
        index="04 · Feedback"
        title="Every system state deserves a clear response"
        description="Inline alerts, overlays, progress, loading states, and transient messages help people understand what just happened."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <ComponentPreview title="Alerts" description="Persistent messages with semantic intent." code={'<Alert tone="..." />'} contentClassName="space-y-3">
          <Alert tone="info"><Info /><div><AlertTitle>New version available</AlertTitle><AlertDescription>Refresh the dashboard to use the latest components.</AlertDescription></div></Alert>
          <Alert tone="success"><CheckCircle2 /><div><AlertTitle>Changes published</AlertTitle><AlertDescription>Your project is now visible to collaborators.</AlertDescription></div></Alert>
          <Alert tone="warning"><TriangleAlert /><div><AlertTitle>Usage threshold reached</AlertTitle><AlertDescription>You have used 80% of the current account allowance.</AlertDescription></div></Alert>
          <Alert tone="danger"><ShieldAlert /><div><AlertTitle>Connection interrupted</AlertTitle><AlertDescription>Check your credentials before retrying this request.</AlertDescription></div></Alert>
        </ComponentPreview>

        <ComponentPreview title="Progress and loading" description="Determinate and skeleton states for asynchronous work." code="<Progress /> · <Skeleton />">
          <div className="space-y-6">
            <div><div className="mb-2 flex justify-between text-xs"><span className="font-semibold">Project setup</span><span className="number-tabular text-muted">72%</span></div><Progress value={72} /></div>
            <div><div className="mb-2 flex justify-between text-xs"><span className="font-semibold">Storage used</span><span className="number-tabular text-muted">4.2 / 10 GB</span></div><Progress value={42} className="[&>div]:bg-success" /></div>
            <div className="rounded-xl border bg-panel-muted p-4">
              <div className="flex gap-3"><Skeleton className="size-10 shrink-0 rounded-xl" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-2/5" /><Skeleton className="h-2.5 w-full" /><Skeleton className="h-2.5 w-3/4" /></div></div>
              <div className="mt-4 grid grid-cols-3 gap-2"><Skeleton className="h-14" /><Skeleton className="h-14" /><Skeleton className="h-14" /></div>
            </div>
            <div className="flex flex-wrap gap-3"><Button disabled><LoaderCircle className="size-4 animate-spin" />Saving...</Button><Button variant="secondary" disabled>Disabled action</Button></div>
          </div>
        </ComponentPreview>
      </div>

      <ComponentPreview title="Overlays and transient feedback" description="Try each interaction to inspect focus, placement, and dismissal behavior." code="Modal · Popover · Tooltip · Toast">
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}><Trash2 className="size-4" />Confirm action</Button>
          <Popover>
            <PopoverTrigger asChild><Button variant="secondary"><MessageSquareText className="size-4" />Open popover</Button></PopoverTrigger>
            <PopoverContent align="start">
              <p className="text-sm font-semibold">Invite a collaborator</p>
              <p className="mt-1 text-xs leading-5 text-muted">Enter an email to demonstrate contextual content.</p>
              <div className="mt-4 flex gap-2"><Input type="email" placeholder="name@company.com" /><Button size="icon" aria-label="Send invite"><CheckCircle2 className="size-4" /></Button></div>
            </PopoverContent>
          </Popover>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="outline"><HelpCircle className="size-4" />Hover for help</Button></TooltipTrigger>
            <TooltipContent>This content is keyboard accessible too.</TooltipContent>
          </Tooltip>
          <Button variant="secondary" onClick={() => toast.success("Component saved", { description: "Your changes are ready for review." })}>Success toast</Button>
          <Button variant="secondary" onClick={() => toast.error("Unable to publish", { description: "Resolve the validation errors and try again." })}>Error toast</Button>
        </div>

        <Modal open={modalOpen} onOpenChange={setModalOpen}>
          <ModalContent>
            <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-info-soft text-info"><Info className="size-5" /></div>
            <ModalHeader><ModalTitle>Review account access</ModalTitle><ModalDescription>This accessible dialog traps focus, responds to Escape, and returns focus to its trigger.</ModalDescription></ModalHeader>
            <div className="mt-6 space-y-2"><Label htmlFor="modal-email">Collaborator email</Label><Input id="modal-email" type="email" placeholder="collaborator@example.com" /></div>
            <ModalFooter><ModalClose asChild><Button variant="secondary">Cancel</Button></ModalClose><Button onClick={() => setModalOpen(false)}>Send invitation</Button></ModalFooter>
          </ModalContent>
        </Modal>

        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title="Delete this example?"
          description="This is a demonstration only. No data will be removed from the boilerplate."
          onConfirm={() => { setConfirmOpen(false); toast.success("Example deleted"); }}
        />
      </ComponentPreview>
    </section>
  );
}
