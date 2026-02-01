'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalife } from '@/hooks/useKhalifes';
import { ArrowLeft, Calendar, Award, BookOpen, Quote, MapPin, Feather, Hammer } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface KhalifeDetailProps {
    slug: string;
}

export function KhalifeDetail({ slug }: KhalifeDetailProps) {
    const { data: khalife, isLoading } = useKhalife(slug);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <Skeleton className="h-8 w-32 mb-8" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-4">
                            <Skeleton className="h-[500px] w-full rounded-2xl" />
                        </div>
                        <div className="lg:col-span-8 space-y-6">
                            <Skeleton className="h-12 w-3/4" />
                            <Skeleton className="h-6 w-1/2" />
                            <div className="space-y-4 pt-8">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!khalife && !isLoading) {
        notFound();
    }

    // Protection against null khalife before rendering content
    if (!khalife) return null;

    const isFounder = khalife.slug === 'cheikh-ahmadou-bamba';
    const isMoustapha = khalife.slug === 'serigne-mouhamadou-moustapha';

    return (
        <article className="min-h-screen bg-[#F9FAFB] pb-24">
            {/* Hero Header with BackgroundBlur */}
            <div className="relative h-[40vh] md:h-[50vh] bg-[#094338] overflow-hidden">
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'url("/images/patterns/islamic-geometric.png")',
                        backgroundSize: '300px'
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F9FAFB]" />

                <div className="container mx-auto px-4 h-full relative z-10 flex flex-col justify-center">
                    <Link href="/khalifes" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors w-fit">
                        <ArrowLeft className="h-5 w-5 mr-2" />
                        Retour aux Khalifes
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 md:-mt-48 relative z-20">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Left Column: Image & Quick Stats */}
                        <div className="lg:col-span-5 bg-gray-50 p-6 md:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-100">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg mb-8"
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${khalife.photo || '/images/placeholder-khalife.png'})` }}
                                />
                                {isFounder && (
                                    <div className="absolute top-4 left-4">
                                        <span className="py-1 px-4 rounded-full bg-mouride-gold text-white text-sm font-bold shadow-sm">
                                            Fondateur
                                        </span>
                                    </div>
                                )}
                            </motion.div>

                            <div className="space-y-6">
                                <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="flex items-center text-mouride-green-dark mb-2">
                                        <Calendar className="h-5 w-5 mr-3 text-mouride-gold" />
                                        <h3 className="font-bold">
                                            {isFounder ? "Fondation du Mouridisme" : "Période de Règne"}
                                        </h3>
                                    </div>
                                    <p className="text-gray-600 pl-8">
                                        {isFounder
                                            ? "1883"
                                            : (khalife.reign_start ? `${khalife.reign_start} — ${khalife.reign_end || 'De nos jours'}` : 'N/A')
                                        }
                                    </p>
                                </div>

                                {(khalife.birth_date || khalife.death_date) && (
                                    <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                        <div className="flex items-center text-mouride-green-dark mb-2">
                                            <Award className="h-5 w-5 mr-3 text-mouride-gold" />
                                            <h3 className="font-bold">Vie</h3>
                                        </div>
                                        <p className="text-gray-600 pl-8">
                                            {khalife.birth_date && `Né en ${khalife.birth_date}`}
                                            {khalife.death_date && ` • Disparu en ${khalife.death_date}`}
                                        </p>
                                    </div>
                                )}

                                {isFounder && (
                                    <>
                                        <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                            <div className="flex items-center text-mouride-green-dark mb-2">
                                                <MapPin className="h-5 w-5 mr-3 text-mouride-gold" />
                                                <h3 className="font-bold">Épreuves & Exil</h3>
                                            </div>
                                            <ul className="text-gray-600 pl-8 space-y-1 text-sm">
                                                <li><span className="font-medium">Gabon :</span> 1895 — 1902</li>
                                                <li><span className="font-medium">Mauritanie :</span> 1903 — 1907</li>
                                                <li><span className="font-medium">Diourbel :</span> 1912 — 1927</li>
                                            </ul>
                                        </div>

                                        <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                            <div className="flex items-center text-mouride-green-dark mb-2">
                                                <Feather className="h-5 w-5 mr-3 text-mouride-gold" />
                                                <h3 className="font-bold">Héritage Écrit</h3>
                                            </div>
                                            <p className="text-gray-600 pl-8 text-sm">
                                                Auteur de milliers de Khassidas et d'ouvrages sur la jurisprudence.
                                            </p>
                                        </div>
                                    </>
                                )}

                                {isMoustapha && (
                                    <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                        <div className="flex items-center text-mouride-green-dark mb-2">
                                            <Hammer className="h-5 w-5 mr-3 text-mouride-gold" />
                                            <h3 className="font-bold">Réalisations Majeures</h3>
                                        </div>
                                        <ul className="text-gray-600 pl-8 space-y-2 text-sm">
                                            <li>
                                                <span className="font-medium block text-mouride-green-dark">Grande Mosquée</span>
                                                Début des travaux et fondations
                                            </li>
                                            <li>
                                                <span className="font-medium block text-mouride-green-dark">Rail Diourbel-Touba</span>
                                                50km de chemin de fer
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Content */}
                        <div className="lg:col-span-7 p-6 md:p-10 lg:p-14">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span className="inline-block text-mouride-gold font-bold tracking-wider text-sm uppercase mb-3">
                                    {khalife.title || 'Cheikh'}
                                </span>
                                <h1 className="text-4xl md:text-5xl font-serif font-bold text-mouride-green-dark mb-6 leading-tight">
                                    {khalife.full_name || khalife.name}
                                </h1>

                                <div className="prose prose-lg prose-headings:font-serif prose-headings:text-mouride-green-dark prose-p:text-gray-600 prose-a:text-mouride-teal prose-strong:text-mouride-green-dark max-w-none">
                                    <div className="mb-8 not-prose">
                                        <p className="lead text-xl text-gray-700 font-light border-l-4 border-mouride-gold pl-6 py-2 italic">
                                            {khalife.bio_short}
                                        </p>
                                    </div>

                                    <h3 className="flex items-center gap-3">
                                        <BookOpen className="h-6 w-6 text-mouride-teal" />
                                        Biographie
                                    </h3>

                                    <div className="mt-4">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {khalife.bio_full || 'Biographie complète à venir...'}
                                        </ReactMarkdown>
                                    </div>

                                    {/* Placeholder for future Quotes section if data exists */}
                                    {/* 
                                    <div className="mt-12 p-8 bg-mouride-cream/30 rounded-2xl border border-mouride-gold/20">
                                        <Quote className="h-8 w-8 text-mouride-gold/40 mb-4" />
                                        <p className="text-xl font-serif italic text-mouride-green-dark text-center">
                                            "Une citation célèbre du Khalife..."
                                        </p>
                                    </div> 
                                    */}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

