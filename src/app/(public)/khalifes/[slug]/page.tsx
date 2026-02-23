import { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/constants';
import { KhalifeDetail } from '@/components/khalifes/KhalifeDetail';

interface PageProps {
    params: Promise<{ slug: string }>;
}

async function getKhalife(slug: string) {
    const supabase = await createClient();
    const { data } = await supabase
        .from('khalifes')
        .select('name, full_name, title, bio_short, photo, birth_date, death_date, reign_start, reign_end')
        .eq('slug', slug)
        .single();
    return data;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const khalife = await getKhalife(slug);

    if (!khalife) {
        return {
            title: 'Khalife non trouvé - Mouridisme',
            description: 'Le khalife demandé est introuvable.',
        };
    }

    const title = `${khalife.name} - Khalife Général des Mourides`;
    const description = khalife.bio_short || `Découvrez la vie et l'oeuvre de ${khalife.name}, Khalife Général de la confrérie mouride.`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: `${SITE_CONFIG.url}/khalifes/${slug}`,
            images: khalife.photo ? [{ url: khalife.photo, alt: khalife.name }] : [],
            type: 'profile',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: khalife.photo ? [khalife.photo] : [],
        },
    };
}

export default async function KhalifePage({ params }: PageProps) {
    const { slug } = await params;
    const khalife = await getKhalife(slug);

    const jsonLd = khalife
        ? {
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: khalife.full_name || khalife.name,
              alternateName: khalife.name,
              description: khalife.bio_short || undefined,
              image: khalife.photo || undefined,
              jobTitle: khalife.title || 'Khalife Général des Mourides',
              birthDate: khalife.birth_date || undefined,
              deathDate: khalife.death_date || undefined,
              affiliation: {
                  '@type': 'Organization',
                  name: 'Confrérie Mouride',
                  url: SITE_CONFIG.url,
              },
              url: `${SITE_CONFIG.url}/khalifes/${slug}`,
          }
        : null;

    return (
        <>
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}
            <KhalifeDetail slug={slug} />
        </>
    );
}
