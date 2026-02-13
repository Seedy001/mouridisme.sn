'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useKhassida } from '@/hooks/useKhassidas';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Download, FileText, Share2, Info } from 'lucide-react';
import { AudioPlayer } from '@/components/shared/AudioPlayer';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function KhassidaDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const { data: khassida, isLoading } = useKhassida(slug);
    const [showPlayer, setShowPlayer] = useState(true);

    if (isLoading) {
        return (
            <div className="min-h-screen container mx-auto px-4 py-8">
                <Skeleton className="h-8 w-32 mb-6" />
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        <Skeleton className="h-[600px] w-full rounded-xl" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-32 w-full rounded-xl" />
                    </div>
                </div>
            </div>
        );
    }

    if (!khassida) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-2xl font-bold mb-4">Khassida non trouvé</h1>
                <Button asChild>
                    <Link href="/bibliotheque">Retour à la bibliothèque</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-muted/10 pb-32">
            {/* Audio Player Sticky */}
            {showPlayer && khassida.audio_url && (
                <AudioPlayer
                    src={khassida.audio_url}
                    title={khassida.title}
                    author={khassida.author}
                    autoPlay
                    onClose={() => setShowPlayer(false)}
                />
            )}

            <div className="bg-background border-b border-border/50 sticky top-0 z-30 shadow-sm">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Button variant="ghost" size="sm" asChild className="gap-2">
                        <Link href="/bibliotheque">
                            <ArrowLeft className="h-4 w-4" />
                            <span className="hidden sm:inline">Bibliothèque</span>
                        </Link>
                    </Button>
                    <h1 className="font-serif font-bold text-lg truncate max-w-[200px] sm:max-w-md">
                        {khassida.title}
                    </h1>
                    <div className="flex gap-2">
                        {khassida.pdf_url && (
                            <Button variant="outline" size="sm" asChild title="Télécharger PDF">
                                <a href={khassida.pdf_url} target="_blank" rel="noopener noreferrer">
                                    <Download className="h-4 w-4 sm:mr-2" />
                                    <span className="hidden sm:inline">Télécharger</span>
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-12 gap-8">

                    {/* Main Content (PDF Reader) */}
                    <div className="lg:col-span-8 xl:col-span-9 bg-white shadow-xl rounded-xl overflow-hidden min-h-[500px] md:h-[calc(100vh-180px)]">
                        {khassida.pdf_url ? (
                            <iframe
                                src={`${khassida.pdf_url}#toolbar=0&navpanes=0`} // Basic attempt to hide toolbar
                                className="w-full h-full border-none"
                                title={khassida.title}
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full p-8 text-center text-muted-foreground">
                                <FileText className="h-16 w-16 mb-4 opacity-20" />
                                <p>Version PDF non disponible pour le moment.</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar (Info) */}
                    <div className="lg:col-span-4 xl:col-span-3 space-y-6">
                        <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
                            <h2 className="text-2xl font-serif font-bold mb-2 break-words">{khassida.title}</h2>
                            <p className="text-mouride-gold font-medium mb-4">{khassida.author}</p>

                            {khassida.category && (
                                <Badge variant="secondary" className="mb-6">{khassida.category}</Badge>
                            )}

                            {khassida.description && (
                                <div className="prose prose-sm text-muted-foreground mb-6">
                                    <h3 className="text-foreground font-semibold flex items-center gap-2 text-sm uppercase tracking-wider mb-2">
                                        <Info className="h-4 w-4" /> À propos
                                    </h3>
                                    <p>{khassida.description}</p>
                                </div>
                            )}

                            {!showPlayer && khassida.audio_url && (
                                <Button
                                    onClick={() => setShowPlayer(true)}
                                    className="w-full bg-mouride-gold hover:bg-mouride-gold/90 text-white"
                                >
                                    Écouter le Khassida
                                </Button>
                            )}
                        </div>

                        <Alert className="bg-blue-50 border-blue-100 text-blue-900">
                            <Info className="h-4 w-4 text-blue-600" />
                            <AlertTitle>Note de lecture</AlertTitle>
                            <AlertDescription className="text-sm mt-1">
                                Pour une meilleure expérience, utilisez un écran plus grand ou télécharger le PDF pour le lire hors ligne.
                            </AlertDescription>
                        </Alert>
                    </div>

                </div>
            </div>
        </div>
    );
}
