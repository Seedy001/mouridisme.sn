import { getSupabaseClient } from '@/lib/supabase/client';
import type { Khalife } from '@/types/database';

const supabase = getSupabaseClient();

export async function getKhalifes(): Promise<Khalife[]> {
    const { data, error } = await supabase
        .from('khalifes')
        .select('*')
        .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
}

export async function getKhalifeBySlug(slug: string): Promise<Khalife | null> {
    const { data, error } = await supabase
        .from('khalifes')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function getCurrentKhalife(): Promise<Khalife | null> {
    const { data, error } = await supabase
        .from('khalifes')
        .select('*')
        .eq('is_current', true)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function getFounder(): Promise<Khalife | null> {
    const { data, error } = await supabase
        .from('khalifes')
        .select('*')
        .eq('slug', 'cheikh-ahmadou-bamba')
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

// Fonctions Admin
export async function getKhalifeById(id: string): Promise<Khalife | null> {
    const { data, error } = await supabase
        .from('khalifes')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function createKhalife(khalife: Partial<Khalife>): Promise<Khalife> {
    const { data, error } = await supabase
        .from('khalifes')
        .insert([khalife])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateKhalife(id: string, khalife: Partial<Khalife>): Promise<Khalife> {
    const { data, error } = await supabase
        .from('khalifes')
        .update(khalife)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteKhalife(id: string): Promise<void> {
    const { error } = await supabase
        .from('khalifes')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
