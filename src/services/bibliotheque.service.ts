import { getSupabaseClient } from '@/lib/supabase/client';
import type { BibliothequeItem, PaginatedResponse, PaginationParams } from '@/types/database';

const supabase = getSupabaseClient();

export async function getBibliotheque(params: PaginationParams = {}): Promise<PaginatedResponse<BibliothequeItem>> {
    const {
        page = 1,
        pageSize = 12,
        search,
        orderBy = 'created_at',
        orderDirection = 'desc',
    } = params;

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from('bibliotheque')
        .select('*', { count: 'exact' })
        .eq('is_published', true)
        .order(orderBy, { ascending: orderDirection === 'asc' })
        .range(from, to);

    if (search) {
        query = query.or(`title.ilike.%${search}%,author.ilike.%${search}%,description.ilike.%${search}%`);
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

export async function getBibliothequeByType(type: 'livre' | 'pdf' | 'interpretation'): Promise<BibliothequeItem[]> {
    const { data, error } = await supabase
        .from('bibliotheque')
        .select('*')
        .eq('is_published', true)
        .eq('type', type)
        .order('title', { ascending: true });

    if (error) throw error;
    return data || [];
}

export async function getBibliothequeItemBySlug(slug: string): Promise<BibliothequeItem | null> {
    const { data, error } = await supabase
        .from('bibliotheque')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    // Incrémenter le compteur de téléchargement
    if (data) {
        await supabase
            .from('bibliotheque')
            .update({ download_count: (data.download_count || 0) + 1 })
            .eq('id', data.id);
    }

    return data;
}

// Admin functions
export async function createBibliothequeItem(item: Partial<BibliothequeItem>): Promise<BibliothequeItem> {
    const { data, error } = await supabase
        .from('bibliotheque')
        .insert([item])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateBibliothequeItem(id: string, item: Partial<BibliothequeItem>): Promise<BibliothequeItem> {
    const { data, error } = await supabase
        .from('bibliotheque')
        .update(item)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteBibliothequeItem(id: string): Promise<void> {
    const { error } = await supabase
        .from('bibliotheque')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
