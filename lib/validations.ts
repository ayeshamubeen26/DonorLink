import { z } from 'zod';

export const donorSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(60),
  bloodGroup: z.enum(
    ['A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG'],
    { message: 'Select your blood group' }
  ),
  city: z.string().trim().min(2, 'Enter your city').max(50),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9]{10,14}$/, 'Use digits only, for example 923001234567'),
  lastDonation: z
    .string()
    .optional()
    .transform((v) => (v ? new Date(v) : null))
    .refine((d) => !d || d <= new Date(), 'Date cannot be in the future'),
  consent: z.literal('on', { message: 'Consent is required' }),
});