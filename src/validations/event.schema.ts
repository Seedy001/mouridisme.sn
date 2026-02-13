import { z } from 'zod';

export const eventSchema = z.object({
    title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
    slug: z.string().min(3, 'Le slug doit contenir au moins 3 caractères')
        .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
    description: z.string().optional(),
    event_type: z.string().optional(),
    hijri_date: z.string().optional(),
    event_date: z.string().min(1, 'La date est requise'),
    event_end_date: z.string().optional().or(z.literal('')),
    location: z.string().optional(),
    cover_image: z.string().url().optional().or(z.literal('')),
    is_featured: z.boolean(),
    is_recurring: z.boolean(),
    is_published: z.boolean(),
});

export type EventSchema = z.infer<typeof eventSchema>;
