'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { formatRelativeTime, getImageUrl, getReadingTime } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Article } from '@/types';

interface ArticleCardProps {
    article: Article;
    variant?: 'default' | 'featured' | 'compact';
    className?: string;
}

export function ArticleCard({ article, variant = 'default', className }: ArticleCardProps) {
    const isFeatured = variant === 'featured';
    const isCompact = variant === 'compact';

    return (
        <Link href={`/articles/${article.slug}`} className="group block h-full">
            <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={cn('h-full', className)}
            >
                <Card className={cn(
                    "h-full overflow-hidden border-none bg-card shadow-sm hover:shadow-xl transition-all duration-300",
                    isFeatured ? "grid md:grid-cols-2 gap-0" : "flex flex-col"
                )}>
                    {/* Image Section */}
                    <div className={cn(
                        "relative overflow-hidden bg-muted",
                        isFeatured ? "h-64 md:h-full min-h-[300px]" : isCompact ? "h-40" : "h-52"
                    )}
                        style={{ backgroundColor: article.category?.color || '#0D5C4C' }}
                    >
                        <Image
                            src={getImageUrl(article.cover_image)}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                        />

                        {/* Overlay Gradient for Text Readability if needed, or simple darkened image */}
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />

                        {/* Category Badge - Absolute for standard/compact, inline for featured often better */}
                        {article.category && (
                            <div className="absolute top-4 left-4 z-10">
                                <Badge
                                    className="backdrop-blur-md bg-white/90 text-foreground hover:bg-white shadow-sm border-0 font-medium px-3 py-1"
                                >
                                    {article.category.name}
                                </Badge>
                            </div>
                        )}
                    </div>

                    {/* Content Section */}
                    <CardContent className={cn(
                        "flex flex-col justify-between",
                        isFeatured ? "p-8 md:p-10" : "p-5"
                    )}>
                        <div>
                            {/* Meta Data */}
                            <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-muted-foreground mb-3 font-medium">
                                {article.published_at && (
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>{formatRelativeTime(article.published_at)}</span>
                                    </div>
                                )}
                                <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                                <div className="flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>{getReadingTime(article.content)} min</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className={cn(
                                "font-serif font-bold text-foreground group-hover:text-mouride-green transition-colors mb-3",
                                isFeatured ? "text-2xl md:text-4xl leading-tight" : "text-xl leading-snug line-clamp-2"
                            )}>
                                {article.title}
                            </h3>

                            {/* Excerpt */}
                            {!isCompact && (
                                <p className={cn(
                                    "text-muted-foreground line-clamp-3 mb-4",
                                    isFeatured ? "text-lg" : "text-sm"
                                )}>
                                    {article.excerpt}
                                </p>
                            )}
                        </div>

                        {/* Footer / Author */}
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                            <div className="flex items-center gap-2">
                                {article.author ? (
                                    <>
                                        <div className="bg-primary/10 p-1.5 rounded-full">
                                            <User className="h-3 w-3 text-primary" />
                                        </div>
                                        <span className="text-xs font-medium text-foreground">{article.author}</span>
                                    </>
                                ) : (
                                    <span className="text-xs font-medium text-mouride-gold">Mouridisme.sn</span>
                                )}
                            </div>

                            {isFeatured && (
                                <span className="text-sm font-medium text-mouride-green flex items-center group-hover:translate-x-1 transition-transform">
                                    Lire l'article <ArrowRight className="ml-1 h-4 w-4" />
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
    );
}
