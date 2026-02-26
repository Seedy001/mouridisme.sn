// Types pour la base de données Supabase

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    color: string;
    created_at: string;
    updated_at: string;
}

export interface Tag {
    id: string;
    name: string;
    slug: string;
    created_at: string;
}

export interface Article {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    social_media_text: string | null;
    content: string;
    cover_image: string | null;
    category_id: string | null;
    author: string;
    is_published: boolean;
    is_featured: boolean;
    views_count: number;
    published_at: string | null;
    created_at: string;
    updated_at: string;
    // Relations
    category?: Category;
    tags?: Tag[];
}

export interface ArticleTag {
    article_id: string;
    tag_id: string;
}

export interface Khalife {
    id: string;
    name: string;
    full_name: string;
    slug: string;
    title: string | null;
    birth_date: string | null;
    death_date: string | null;
    reign_start: string | null;
    reign_end: string | null;
    bio_short: string | null;
    bio_full: string | null;
    photo: string | null;
    order_index: number;
    is_current: boolean;
    created_at: string;
    updated_at: string;
}

export interface Media {
    id: string;
    name: string;
    file_path: string;
    file_type: 'image' | 'pdf' | 'audio' | 'video';
    file_size: number | null;
    mime_type: string | null;
    alt_text: string | null;
    description: string | null;
    created_at: string;
    updated_at: string;
}

export interface BibliothequeItem {
    id: string;
    title: string;
    slug: string;
    author: string | null;
    description: string | null;
    cover_image: string | null;
    file_url: string | null;
    type: 'livre' | 'pdf' | 'interpretation';
    language: string;
    pages_count: number | null;
    is_published: boolean;
    download_count: number;
    created_at: string;
    updated_at: string;
}

export interface Contact {
    id: string;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface Khassida {
    id: string;
    title: string;
    slug: string;
    author: string;
    description: string | null;
    category: string | null;
    pdf_url: string | null;
    audio_url: string | null;
    language: string;
    pages_count: number | null;
    is_featured: boolean;
    is_published: boolean;
    order_index: number;
    created_at: string;
    updated_at: string;
}

export interface Event {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    event_type: string | null;
    hijri_date: string | null;
    event_date: string;
    event_end_date: string | null;
    location: string | null;
    cover_image: string | null;
    is_featured: boolean;
    is_recurring: boolean;
    is_published: boolean;
    created_at: string;
    updated_at: string;
}

// Types pour les formulaires
export interface ArticleFormData {
    title: string;
    slug: string;
    excerpt?: string;
    social_media_text?: string;
    content: string;
    cover_image?: string;
    category_id?: string;
    author?: string;
    is_published: boolean;
    is_featured: boolean;
    tag_ids?: string[];
}

export interface KhalifeFormData {
    name: string;
    full_name: string;
    slug: string;
    title?: string;
    birth_date?: string;
    death_date?: string;
    reign_start?: string;
    reign_end?: string;
    bio_short?: string;
    bio_full?: string;
    photo?: string;
    order_index: number;
    is_current: boolean;
}

export interface ContactFormData {
    name: string;
    email: string;
    subject?: string;
    message: string;
}

// Types pour la pagination
export interface PaginatedResponse<T> {
    data: T[];
    count: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface PaginationParams {
    page?: number;
    pageSize?: number;
    search?: string;
    categorySlug?: string;
    orderBy?: string;
    orderDirection?: 'asc' | 'desc';
}

// Types pour l'authentification
export interface User {
    id: string;
    email: string;
    created_at: string;
}

export interface AuthState {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}
