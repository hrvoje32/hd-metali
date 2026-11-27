import { z } from 'zod';

export const quotationRequestSchema = z.object({
  contactName: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10).max(3000),
  consent: z.literal(true),
});

export type QuotationRequest = z.infer<typeof quotationRequestSchema>;
