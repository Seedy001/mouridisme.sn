import { z } from 'zod';

export const khalifeSchema = z.object({
    name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    full_name: z.string().min(2, 'Le nom complet doit contenir au moins 2 caractères'),
    slug: z.string().min(2, 'Le slug doit contenir au moins 2 caractères')
        .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
    title: z.string().optional(),
    birth_date: z.string().optional(),
    death_date: z.string().optional(),
    reign_start: z.string().optional(),
    reign_end: z.string().optional(),
    bio_short: z.string().optional(),
    bio_full: z.string().optional(),
    photo: z.string().optional(),
    order_index: z.number().int().min(0).default(0),
    is_current: z.boolean().default(false),
});

export type KhalifeSchema = z.infer<typeof khalifeSchema>;
