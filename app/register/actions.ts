'use server';

import { createHash, randomBytes } from 'crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { donorSchema } from '@/lib/validations';

export type RegisterState = {
  errors?: Record<string, string[] | undefined>;
  message?: string;
  token?: string;
};

export async function registerDonor(
  _prev: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  // Honeypot. Real people never see this field, bots fill it in.
  if (formData.get('website')) return { message: 'Thank you' };

  const parsed = donorSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const { name, bloodGroup, city, phone, lastDonation } = parsed.data;

  const token = randomBytes(8).toString('hex');
  const tokenHash = createHash('sha256').update(token).digest('hex');

  try {
    await prisma.donor.create({
      data: { name, bloodGroup, city: city.toLowerCase(), phone, lastDonation, tokenHash },
    });
  } catch {
    return { message: 'This phone number is already registered.' };
  }

  return { token };
}