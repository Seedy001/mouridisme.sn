'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Eye, User, Share2 } from 'lucide-react';
import { formatDate, getImageUrl, getReadingTime } from '@/lib/utils';
import { Article } from '@/types';
import { motion } from 'framer-motion';

interface ArticleHeroProps {
    article: Article;
}

export function ArticleHero({ article }: ArticleHeroProps) {
    return (
        <div className="relative w-full h-[60vh] min-h-[500px] flex items-end justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={getImageUrl(article.cover_image)}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="container relative z-10 px-4 pb-16 md:pb-24 mx-auto max-w-5xl text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Category Badge */}
                    {article.category && (
                        <Badge
                            className="mb-6 text-sm font-medium px-4 py-1.5 border-none shadow-lg backdrop-blur-md bg-mouride-green text-white hover:bg-mouride-green/80"
                        >
                            {article.category.name}
                        </Badge>
                    )}

                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6 drop-shadow-lg">
                        {article.title}
                    </h1>

                    {/* Meta Data Row */}
                    <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-medium text-gray-200">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-full">
                                <User className="h-4 w-4" />
                            </div>
                            <span>{article.author || 'Mouridisme.sn'}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{article.published_at ? formatDate(article.published_at) : ''}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{getReadingTime(article.content)} min de lecture</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            <span>{article.views_count} vues</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
