'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useKhalife } from '@/hooks/useKhalifes';
import {
  ArrowLeft,
  Calendar,
  Award,
  BookOpen,
  MapPin,
  Feather,
  Hammer,
  ChevronRight,
} from 'lucide-react';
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
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-5 w-40 mb-10" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
              <div className="mt-5 space-y-3">
                <Skeleton className="h-16 w-full rounded-xl" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-20 w-full rounded-xl" />
              <div className="space-y-3 pt-6">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/6" />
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

  if (!khalife) return null;

  const isFounder = khalife.slug === 'cheikh-ahmadou-bamba';
  const isMoustapha = khalife.slug === 'serigne-mouhamadou-moustapha';

  return (
    <article className="min-h-screen bg-background pb-20">
      {/* Clean top section */}
      <div className="border-b border-border/50 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center text-sm text-muted-foreground py-5"
          >
            <Link href="/" className="hover:text-mouride-green transition-colors">
              Accueil
            </Link>
            <ChevronRight className="h-3.5 w-3.5 mx-2 text-muted-foreground/40" />
            <Link href="/khalifes" className="hover:text-mouride-green transition-colors">
              Khalifes
            </Link>
            <ChevronRight className="h-3.5 w-3.5 mx-2 text-muted-foreground/40" />
            <span className="text-foreground font-medium truncate">{khalife.name}</span>
          </motion.nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Image & Stats */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="sticky top-28"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted border border-border/50 shadow-lg">
                <Image
                  src={khalife.photo || 'https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/placeholder-khalife.png'}
                  alt={khalife.full_name || khalife.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                  priority
                />
                {isFounder && (
                  <div className="absolute top-4 left-4">
                    <span className="py-1 px-3 rounded-md bg-mouride-green text-white text-xs font-bold uppercase tracking-wider shadow-md">
                      Fondateur
                    </span>
                  </div>
                )}
                {khalife.is_current && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-md bg-mouride-teal text-white text-xs font-bold uppercase tracking-wider shadow-md">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      Khalife actuel
                    </span>
                  </div>
                )}
              </div>

              {/* Info Cards */}
              <div className="mt-5 space-y-3">
                <div className="p-4 rounded-xl border border-border/50 bg-card">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-mouride-green/10 flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-mouride-green" />
                    </div>
                    <h3 className="font-semibold text-sm text-foreground">
                      {isFounder ? 'Fondation' : 'Période de Khalifat'}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm pl-11">
                    {isFounder
                      ? '1883'
                      : khalife.reign_start
                        ? `${khalife.reign_start} — ${khalife.reign_end || 'De nos jours'}`
                        : 'N/A'}
                  </p>
                </div>

                {(khalife.birth_date || khalife.death_date) && (
                  <div className="p-4 rounded-xl border border-border/50 bg-card">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-mouride-teal/10 flex items-center justify-center">
                        <Award className="h-4 w-4 text-mouride-teal" />
                      </div>
                      <h3 className="font-semibold text-sm text-foreground">Vie</h3>
                    </div>
                    <p className="text-muted-foreground text-sm pl-11">
                      {khalife.birth_date && `Né en ${khalife.birth_date}`}
                      {khalife.death_date && ` · Rappelé en ${khalife.death_date}`}
                    </p>
                  </div>
                )}

                {isFounder && (
                  <>
                    <div className="p-4 rounded-xl border border-border/50 bg-card">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                          <MapPin className="h-4 w-4 text-amber-600" />
                        </div>
                        <h3 className="font-semibold text-sm text-foreground">Épreuves & Exil</h3>
                      </div>
                      <ul className="text-muted-foreground pl-11 space-y-1 text-sm">
                        <li>
                          <span className="font-medium text-foreground">Gabon</span> — 1895 à 1902
                        </li>
                        <li>
                          <span className="font-medium text-foreground">Mauritanie</span> — 1903 à
                          1907
                        </li>
                        <li>
                          <span className="font-medium text-foreground">Diourbel</span> — 1912 à
                          1927
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl border border-border/50 bg-card">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-mouride-green/10 flex items-center justify-center">
                          <Feather className="h-4 w-4 text-mouride-green" />
                        </div>
                        <h3 className="font-semibold text-sm text-foreground">Héritage Écrit</h3>
                      </div>
                      <p className="text-muted-foreground pl-11 text-sm">
                        Auteur de milliers de Khassidas et d&apos;ouvrages sur la jurisprudence
                        islamique.
                      </p>
                    </div>
                  </>
                )}

                {isMoustapha && (
                  <div className="p-4 rounded-xl border border-border/50 bg-card">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-mouride-teal/10 flex items-center justify-center">
                        <Hammer className="h-4 w-4 text-mouride-teal" />
                      </div>
                      <h3 className="font-semibold text-sm text-foreground">
                        Réalisations Majeures
                      </h3>
                    </div>
                    <ul className="text-muted-foreground pl-11 space-y-2 text-sm">
                      <li>
                        <span className="font-medium block text-foreground">Grande Mosquée</span>
                        Début des travaux et fondations
                      </li>
                      <li>
                        <span className="font-medium block text-foreground">
                          Rail Diourbel-Touba
                        </span>
                        50km de chemin de fer
                      </li>
                    </ul>
                  </div>
                )}

                {/* Back Link */}
                <Link
                  href="/khalifes"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-mouride-green transition-colors pt-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Retour aux Khalifes
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              {/* Title section */}
              <div className="mb-8">
                <span className="inline-flex items-center gap-2 text-mouride-green text-sm font-semibold tracking-wide uppercase mb-3">
                  {khalife.title || 'Cheikh'}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  {khalife.full_name || khalife.name}
                </h1>
              </div>

              {/* Bio short as quote */}
              {khalife.bio_short && (
                <div className="mb-10 pl-5 border-l-2 border-mouride-green/30">
                  <p className="text-lg text-muted-foreground italic leading-relaxed">
                    {khalife.bio_short}
                  </p>
                </div>
              )}

              {/* Biographie */}
              <div className="mb-4">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-mouride-teal/10 flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-mouride-teal" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Biographie</h2>
                </div>

                <div className="prose prose-base dark:prose-invert max-w-none prose-headings:text-foreground prose-headings:font-bold prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-mouride-green prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-li:text-muted-foreground prose-blockquote:border-mouride-green/30 prose-blockquote:text-muted-foreground prose-img:rounded-xl">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {khalife.bio_full || 'Biographie complète à venir...'}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
