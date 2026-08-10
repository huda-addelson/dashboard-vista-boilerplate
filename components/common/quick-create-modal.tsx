"use client";

import { FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useUIStore } from "@/store/ui.store";

export function QuickCreateModal() {
  const open = useUIStore((state) => state.createModalOpen);
  const setOpen = useUIStore((state) => state.setCreateModalOpen);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
    toast.success("Draft created", {
      description: "This is a UI-only interaction. Connect your feature mutation here.",
    });
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalContent>
        <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand">
          <Sparkles className="size-5" aria-hidden="true" />
        </div>
        <ModalHeader>
          <ModalTitle>Create a new draft</ModalTitle>
          <ModalDescription>
            A starter modal ready to connect to a feature service and mutation.
          </ModalDescription>
        </ModalHeader>
        <form onSubmit={handleSubmit}>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="draft-name">Draft name</Label>
              <Input id="draft-name" placeholder="e.g. Customer overview" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="draft-type">Type</Label>
              <Select defaultValue="page" required>
                <SelectTrigger id="draft-type">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="page">Dashboard page</SelectItem>
                  <SelectItem value="workflow">Workflow</SelectItem>
                  <SelectItem value="report">Report</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="draft-notes">Notes</Label>
              <Textarea id="draft-notes" placeholder="What will this surface help people accomplish?" />
            </div>
          </div>
          <ModalFooter>
            <ModalClose asChild>
              <Button type="button" variant="secondary">Cancel</Button>
            </ModalClose>
            <Button type="submit">Create draft</Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
