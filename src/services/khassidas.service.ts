import { getSupabaseClient } from '@/lib/supabase/client';
import type { Khassida } from '@/types/database';

const supabase = getSupabaseClient();

export async function getFeaturedKhassidas(limit = 4): Promise<Khassida[]> {
    const { data, error } = await supabase
        .from('khassidas')
        .select('*')
        .eq('is_published', true)
        .eq('is_featured', true)
        .order('order_index', { ascending: true })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getAllKhassidas(): Promise<Khassida[]> {
    const { data, error } = await supabase
        .from('khassidas')
        .select('*')
        .eq('is_published', true)
        .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
}

export async function getKhassidaBySlug(slug: string): Promise<Khassida | null> {
    const { data, error } = await supabase
        .from('khassidas')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function getKhassidaById(id: string): Promise<Khassida | null> {
    const { data, error } = await supabase
        .from('khassidas')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }
    return data;
}

// Admin functions
export async function createKhassida(khassida: Partial<Khassida>): Promise<Khassida> {
    const { data, error } = await supabase
        .from('khassidas')
        .insert([khassida])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateKhassida(id: string, khassida: Partial<Khassida>): Promise<Khassida> {
    const { data, error } = await supabase
        .from('khassidas')
        .update(khassida)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteKhassida(id: string): Promise<void> {
    const { error } = await supabase
        .from('khassidas')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
