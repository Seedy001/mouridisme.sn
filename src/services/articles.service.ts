import { getSupabaseClient } from '@/lib/supabase/client';
import type { Article, PaginatedResponse, PaginationParams } from '@/types/database';

const supabase = getSupabaseClient();

export async function getArticles(params: PaginationParams = {}): Promise<PaginatedResponse<Article>> {
    const {
        page = 1,
        pageSize = 12,
        search,
        categorySlug,
        orderBy = 'published_at',
        orderDirection = 'desc',
    } = params;

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from('articles')
        .select('*, category:categories(*)', { count: 'exact' })
        .eq('is_published', true)
        .order(orderBy, { ascending: orderDirection === 'asc' })
        .range(from, to);

    if (search) {
        query = query.or(`title.ilike.%${search}%,excerpt.ilike.%${search}%`);
    }

    if (categorySlug) {
        const { data: category } = await supabase
            .from('categories')
            .select('id')
            .eq('slug', categorySlug)
            .single();

        if (category) {
            query = query.eq('category_id', category.id);
        }
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
        data: data || [],
        count: count || 0,
        page,
        pageSize,
        totalPages: Math.ceil((count || 0) / pageSize),
    };
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('is_published', true)
        .eq('is_featured', true)
        .order('published_at', { ascending: false })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getRecentArticles(limit = 6): Promise<Article[]> {
    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('is_published', true)
        .order('published_at', { ascending: false })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getArticlesByCategory(categorySlug: string, limit = 6): Promise<Article[]> {
    // D'abord récupérer l'ID de la catégorie
    const { data: category } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', categorySlug)
        .single();

    if (!category) return [];

    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('is_published', true)
        .eq('category_id', category.id)
        .order('published_at', { ascending: false })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('slug', slug)
        .eq('is_published', true)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    // Récupérer les tags
    if (data) {
        const { data: articleTags } = await supabase
            .from('article_tags')
            .select('tag_id, tags(*)')
            .eq('article_id', data.id);

        data.tags = articleTags?.map((at: { tags: unknown }) => at.tags) || [];

        // Incrémenter le compteur de vues
        await supabase
            .from('articles')
            .update({ views_count: (data.views_count || 0) + 1 })
            .eq('id', data.id);
    }

    return data;
}

export async function getRelatedArticles(articleId: string, categoryId: string, limit = 3): Promise<Article[]> {
    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('is_published', true)
        .eq('category_id', categoryId)
        .neq('id', articleId)
        .order('published_at', { ascending: false })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

// Fonctions Admin
export async function getAllArticles(params: PaginationParams = {}): Promise<PaginatedResponse<Article>> {
    const {
        page = 1,
        pageSize = 10,
        search,
        orderBy = 'created_at',
        orderDirection = 'desc',
    } = params;

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from('articles')
        .select('*, category:categories(*)', { count: 'exact' })
        .order(orderBy, { ascending: orderDirection === 'asc' })
        .range(from, to);

    if (search) {
        query = query.or(`title.ilike.%${search}%,excerpt.ilike.%${search}%`);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
        data: data || [],
        count: count || 0,
        page,
        pageSize,
        totalPages: Math.ceil((count || 0) / pageSize),
    };
}

export async function getArticleById(id: string): Promise<Article | null> {
    const { data, error } = await supabase
        .from('articles')
        .select('*, category:categories(*)')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function createArticle(article: Partial<Article>): Promise<Article> {
    const { data, error } = await supabase
        .from('articles')
        .insert([article])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateArticle(id: string, article: Partial<Article>): Promise<Article> {
    const { data, error } = await supabase
        .from('articles')
        .update(article)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteArticle(id: string): Promise<void> {
    const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
