import { z } from 'zod';

export const khassidaSchema = z.object({
    title: z.string().min(2, 'Le titre doit contenir au moins 2 caractères'),
    slug: z.string().min(2, 'Le slug doit contenir au moins 2 caractères')
        .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
    author: z.string().min(2, "L'auteur est requis"),
    description: z.string().optional(),
    category: z.string().optional(),
    language: z.string().min(1, 'La langue est requise'),
    pages_count: z.number().int().min(1).optional().nullable(),
    pdf_url: z.string().optional().nullable(),
    order_index: z.number().int().min(0),
    is_featured: z.boolean(),
    is_published: z.boolean(),
});

export type KhassidaSchema = z.infer<typeof khassidaSchema>;
