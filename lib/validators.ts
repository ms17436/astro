import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  message: z.string().min(10),
});

export const checkoutSchema = z.object({
  serviceSlug: z.string().min(2),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  city: z.string().min(2),
  dateOfBirth: z.string().min(2),
  timeOfBirth: z.string().min(2),
  placeOfBirth: z.string().min(2),
  transactionId: z.string().min(6),
  notes: z.string().max(1000).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
