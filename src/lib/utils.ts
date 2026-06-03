import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  };
  return new Date(date).toLocaleDateString('fr-FR', defaultOptions);
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffInSeconds < 60) return 'À l\'instant';
  if (diffInSeconds < 3600) return `Il y a ${Math.floor(diffInSeconds / 60)} min`;
  if (diffInSeconds < 86400) return `Il y a ${Math.floor(diffInSeconds / 3600)} h`;
  if (diffInSeconds < 604800) return `Il y a ${Math.floor(diffInSeconds / 86400)} j`;

  return formatDate(date);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function getReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function getImageUrl(path: string | null | undefined): string {
  const cdnBase = process.env.NEXT_PUBLIC_CDN_URL?.replace(/\/$/, '') ?? '';
  if (!path) return cdnBase ? `${cdnBase}/images/placeholder.jpg` : '/images/placeholder.jpg';
  // Chemins locaux (ex: /images/articles/photo.jpg)
  if (path.startsWith('/')) return path;
  // URLs externes
  if (path.startsWith('http')) return path;
  // Fichiers stockés dans le CDN (Cloudflare R2 ou Supabase Storage de secours)
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL;
  if (cdnUrl) {
    // S'assurer qu'il n'y a pas de double slash si le cdnUrl se termine par '/'
    const baseCdn = cdnUrl.endsWith('/') ? cdnUrl.slice(0, -1) : cdnUrl;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${baseCdn}/${cleanPath}`;
  }
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${supabaseUrl}/storage/v1/object/public/media/${path}`;
}

export function generateMetaDescription(content: string, maxLength = 160): string {
  const plainText = content
    .replace(/[#*_`]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  return truncateText(plainText, maxLength);
}

export function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return '00:00';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}
