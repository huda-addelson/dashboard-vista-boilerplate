"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Camera, Check, Mail, MapPin, RotateCcw, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { profileSchema, type ProfileFormValues } from "../schemas/profile.schema";
import { defaultProfile, getProfileInitials, getProfileName, useProfileStore } from "../store/profile.store";

const avatarTones = {
  brand: "bg-brand text-white",
  info: "bg-info text-white",
  success: "bg-success text-white",
  warning: "bg-warning text-white",
} as const;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-[11px] font-medium text-danger">{message}</p>;
}

export function ProfileView() {
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const resetProfile = useProfileStore((state) => state.resetProfile);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });
  const selectedTone = form.watch("avatarTone");
  const bio = form.watch("bio");

  useEffect(() => {
    form.reset(profile);
  }, [form, profile]);

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile(values);
    toast.success("Profile updated", {
      description: "Your account details were saved on this device.",
    });
  };

  const handleReset = () => {
    resetProfile();
    form.reset(defaultProfile);
    toast.success("Profile restored", { description: "Default profile data has been restored." });
  };

  return (
    <div className="space-y-7 pb-10">
      <PageHeader
        eyebrow="Account"
        title="Profile"
        description="Manage the identity and contact details displayed throughout the dashboard."
        action={<Badge tone="success"><ShieldCheck className="size-3" />Stored locally</Badge>}
      />

      <div className="grid gap-5 xl:grid-cols-[20rem_1fr]">
        <Card className="h-fit overflow-hidden">
          <div className="h-24 bg-[radial-gradient(circle_at_20%_0%,var(--accent),transparent_42%),linear-gradient(135deg,var(--brand),var(--info))]" />
          <CardContent className="-mt-11 pb-6 text-center">
            <div className="mx-auto w-fit rounded-[1.35rem] border-4 border-panel bg-panel p-1 shadow-panel">
              <Avatar
                initials={getProfileInitials(profile)}
                status="online"
                className={cn("size-20 rounded-2xl text-xl", avatarTones[selectedTone])}
              />
            </div>
            <h2 className="mt-4 text-lg font-bold tracking-tight">{getProfileName(profile)}</h2>
            <p className="mt-1 text-xs text-muted">{profile.role}</p>
            <div className="mt-5 space-y-2 rounded-xl bg-panel-muted p-4 text-left">
              <div className="flex items-center gap-2 text-xs text-muted"><Mail className="size-3.5" />{profile.email}</div>
              <div className="flex items-center gap-2 text-xs text-muted"><MapPin className="size-3.5" />{profile.location}</div>
            </div>
            <p className="mt-4 text-[11px] leading-5 text-muted">
              This boilerplate stores profile changes in local storage. Replace the store with your API when authentication is connected.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Personal information</CardTitle>
            <CardDescription>These details update the account menu immediately after saving.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Label>Avatar color</Label>
                <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Avatar color">
                  {(Object.keys(avatarTones) as Array<keyof typeof avatarTones>).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      role="radio"
                      aria-checked={selectedTone === tone}
                      onClick={() => form.setValue("avatarTone", tone, { shouldDirty: true })}
                      className={cn(
                        "grid size-10 place-items-center rounded-xl outline-none ring-offset-2 ring-offset-panel transition focus-visible:ring-2 focus-visible:ring-brand",
                        avatarTones[tone],
                        selectedTone === tone && "ring-2 ring-brand ring-offset-2",
                      )}
                      aria-label={`${tone} avatar`}
                    >
                      {selectedTone === tone ? <Check className="size-4" /> : <Camera className="size-4 opacity-70" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="profile-first-name">First name</Label>
                  <Input id="profile-first-name" {...form.register("firstName")} aria-invalid={Boolean(form.formState.errors.firstName)} />
                  <FieldError message={form.formState.errors.firstName?.message} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-last-name">Last name</Label>
                  <Input id="profile-last-name" {...form.register("lastName")} aria-invalid={Boolean(form.formState.errors.lastName)} />
                  <FieldError message={form.formState.errors.lastName?.message} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email address</Label>
                  <Input id="profile-email" type="email" {...form.register("email")} aria-invalid={Boolean(form.formState.errors.email)} />
                  <FieldError message={form.formState.errors.email?.message} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-role">Role</Label>
                  <Input id="profile-role" {...form.register("role")} aria-invalid={Boolean(form.formState.errors.role)} />
                  <FieldError message={form.formState.errors.role?.message} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="profile-location">Location</Label>
                  <Input id="profile-location" {...form.register("location")} aria-invalid={Boolean(form.formState.errors.location)} />
                  <FieldError message={form.formState.errors.location?.message} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-timezone">Timezone</Label>
                  <Controller
                    control={form.control}
                    name="timezone"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="profile-timezone"><SelectValue placeholder="Select timezone" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Jakarta">Jakarta (GMT+7)</SelectItem>
                          <SelectItem value="Asia/Singapore">Singapore (GMT+8)</SelectItem>
                          <SelectItem value="Asia/Tokyo">Tokyo (GMT+9)</SelectItem>
                          <SelectItem value="Europe/London">London (GMT+0)</SelectItem>
                          <SelectItem value="America/New_York">New York (GMT-5)</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={form.formState.errors.timezone?.message} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <Label htmlFor="profile-bio">Bio</Label>
                  <span className="text-[10px] text-subtle">{bio.length} / 240</span>
                </div>
                <Textarea id="profile-bio" {...form.register("bio")} aria-invalid={Boolean(form.formState.errors.bio)} />
                <FieldError message={form.formState.errors.bio?.message} />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-between">
                <Button type="button" variant="ghost" onClick={handleReset}>
                  <RotateCcw className="size-4" />Restore defaults
                </Button>
                <div className="flex gap-2 sm:justify-end">
                  <Button type="button" variant="secondary" onClick={() => form.reset(profile)}>Discard</Button>
                  <Button type="submit" disabled={!form.formState.isDirty}>
                    <Save className="size-4" />Save profile
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
