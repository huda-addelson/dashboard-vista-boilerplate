import { z } from "zod";

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, "First name must contain at least 2 characters.").max(50),
  lastName: z.string().trim().min(2, "Last name must contain at least 2 characters.").max(50),
  email: z.email("Enter a valid email address."),
  role: z.string().trim().min(2, "Enter your role.").max(80),
  location: z.string().trim().min(2, "Enter your location.").max(100),
  timezone: z.string().min(1, "Choose a timezone."),
  bio: z.string().trim().max(240, "Bio cannot exceed 240 characters."),
  avatarTone: z.enum(["brand", "info", "success", "warning"]),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
