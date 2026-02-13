import { z } from 'zod';

export const categorySchema = z.object({
    name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    slug: z.string().min(2, 'Le slug doit contenir au moins 2 caractères')
        .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
    description: z.string().optional().or(z.literal('')),
    color: z.string(),
});

export type CategorySchema = z.infer<typeof categorySchema>;
