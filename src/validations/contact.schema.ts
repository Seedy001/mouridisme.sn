import { z } from 'zod';

export const contactSchema = z.object({
    name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    email: z.string().email('Veuillez entrer une adresse email valide'),
    subject: z.string().optional(),
    message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

export type ContactSchema = z.infer<typeof contactSchema>;
