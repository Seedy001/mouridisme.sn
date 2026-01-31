import { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { KhalifeDetail } from '@/components/khalifes/KhalifeDetail';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const supabase = await createClient();

    const { data: khalife } = await supabase
        .from('khalifes')
        .select('name, bio_short, photo')
        .eq('slug', slug)
        .single();

    if (!khalife) {
        return {
            title: 'Khalife non trouvé - Mouridisme',
            description: 'Le khalife demandé est introuvable.',
        };
    }

    return {
        title: `${khalife.name} - Khalifes du Mouridisme`,
        description: khalife.bio_short || `Découvrez la vie et l'oeuvre de ${khalife.name}.`,
        openGraph: {
            title: `${khalife.name} - Khalifes du Mouridisme`,
            description: khalife.bio_short || `Découvrez la vie et l'oeuvre de ${khalife.name}.`,
            images: khalife.photo ? [khalife.photo] : [],
        },
    };
}

export default async function KhalifePage({ params }: PageProps) {
    const { slug } = await params;

    // On pourrait faire un prefetch ici pour l'hydratation, mais pour l'instant
    // on laisse le composant client gérer ses données (Squelette de chargement affiché).
    // Cela simplifie l'architecture en attendant une migration complète vers RSC si désirée.

    return <KhalifeDetail slug={slug} />;
}
