import { z } from 'zod';

const trimmed = (max: number) => z.string().trim().max(max).default('');

export const enquirySchema = z.object({
  source: z.enum(['home', 'contact']),
  name: z.string().trim().min(1, 'Please add your name.').max(120),
  email: z.string().trim().email('Please add a valid email address.').max(200),
  company: trimmed(160),
  phone: trimmed(40),
  site: trimmed(300),
  services: z.array(z.string().trim().max(80)).max(10).default([]),
  when: trimmed(40),
  message: trimmed(5000),
  updates: z.boolean().default(false),
  // Honeypot: real visitors never fill this in.
  website_hp: z.string().optional(),
});

export type Enquiry = Omit<z.infer<typeof enquirySchema>, 'website_hp'>;
