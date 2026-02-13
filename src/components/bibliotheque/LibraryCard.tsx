'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Book, FileText, Download, Eye } from 'lucide-react';
import { getImageUrl } from '@/lib/utils';
import { BibliothequeItem } from '@/types/database';
import { cn } from '@/lib/utils';

interface LibraryCardProps {
    item: BibliothequeItem;
}

export function LibraryCard({ item }: LibraryCardProps) {
    const isPdf = item.type === 'pdf';

    return (
        <div className="group perspective-1000 h-full">
            <div className="relative transform-style-3d transition-transform duration-500 group-hover:rotate-y-[-12deg] h-full">

                {/* Book Spine (Fake 3D) */}
                <div className="absolute top-0 left-0 bottom-0 w-4 bg-gray-800 -translate-x-full origin-right rotate-y-[-90deg] brightness-75 z-0" />

                {/* Main Card Content */}
                <div className="relative h-full bg-card rounded-r-lg border-l-4 border-l-neutral-200 dark:border-l-neutral-700 shadow-xl overflow-hidden flex flex-col">

                    {/* Cover Section */}
                    <div className="relative h-56 bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 flex items-center justify-center p-6 overflow-hidden">

                        {/* Background Textures */}
                        <div className="absolute inset-0 bg-[url('/patterns/grain.png')] opacity-20" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent w-full h-full pointer-events-none" />

                        {/* Formatting the Cover */}
                        {item.cover_image ? (
                            <div className="relative w-32 h-44 shadow-2xl transform transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-2">
                                <Image
                                    src={getImageUrl(item.cover_image)}
                                    alt={item.title}
                                    fill
                                    className="object-cover rounded-sm"
                                    sizes="(max-width: 768px) 150px, 200px"
                                />
                                {/* Glossy Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20 pointer-events-none" />
                            </div>
                        ) : (
                            <div className={cn(
                                "w-32 h-44 rounded-sm flex flex-col items-center justify-center text-white shadow-xl relative overflow-hidden group-hover:-translate-y-1 transition-transform duration-500",
                                isPdf ? "bg-gradient-to-br from-red-700 to-red-900" : "bg-gradient-to-br from-blue-700 to-blue-900"
                            )}>
                                <div className="absolute inset-0 border-2 border-white/20 m-2 rounded-sm" />
                                {isPdf ? <FileText className="h-10 w-10 mb-2 opacity-90" /> : <Book className="h-10 w-10 mb-2 opacity-90" />}
                                <span className="text-[10px] font-bold uppercase tracking-widest">{item.type}</span>
                                <div className="absolute bottom-4 left-0 right-0 h-px bg-white/20 mx-4" />
                            </div>
                        )}

                        {/* Type Badge */}
                        <div className="absolute top-3 right-3 z-10">
                            <Badge variant={isPdf ? "destructive" : "default"} className="uppercase text-[10px] shadow-sm">
                                {item.type}
                            </Badge>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-grow p-5 flex flex-col bg-white dark:bg-card">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                                {item.language || "Français"}
                            </span>
                            {item.pages_count && (
                                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                                    {item.pages_count} p.
                                </span>
                            )}
                        </div>

                        <h3 className="text-lg font-serif font-bold text-foreground mb-1 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                            {item.title}
                        </h3>

                        <p className="text-sm font-medium text-mouride-gold mb-3 line-clamp-1">
                            {item.author}
                        </p>

                        {item.description && (
                            <p className="text-xs text-muted-foreground/80 line-clamp-3 mb-4 leading-relaxed">
                                {item.description}
                            </p>
                        )}

                        <div className="mt-auto pt-4 flex gap-2">
                            <Button className="flex-1 gap-2 shadow-sm" size="sm" asChild>
                                <a href={getImageUrl(item.file_url)} target="_blank" rel="noopener noreferrer">
                                    <Download className="h-3.5 w-3.5" />
                                    <span className="text-xs">Télécharger</span>
                                </a>
                            </Button>
                            {/* Detailed view reserved for future update if needed */}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .perspective-1000 {
                    perspective: 1000px;
                }
                .transform-style-3d {
                    transform-style: preserve-3d;
                }
                .rotate-y-\[-12deg\] {
                    transform: rotateY(-12deg);
                }
                .rotate-y-\[-90deg\] {
                    transform: rotateY(-90deg);
                }
            `}</style>
        </div>
    );
}
