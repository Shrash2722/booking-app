import { z } from "zod";

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .min(3, "Name must contain at least 3 characters"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  date: z.string().min(1, "Please select a booking date"),

  timeSlot: z.string().min(1, "Please select a time slot"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
