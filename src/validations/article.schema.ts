import { z } from 'zod';

export const articleSchema = z.object({
    title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
    slug: z.string().min(3, 'Le slug doit contenir au moins 3 caractères')
        .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
    excerpt: z.string().optional(),
    content: z.string().min(10, 'Le contenu doit contenir au moins 10 caractères'),
    cover_image: z.string().url().optional().or(z.literal('')),
    category_id: z.string().uuid().optional().or(z.literal('')),
    author: z.string().optional(),
    is_published: z.boolean().default(false),
    is_featured: z.boolean().default(false),
});

export type ArticleSchema = z.infer<typeof articleSchema>;
