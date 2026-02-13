import { getSupabaseClient } from '@/lib/supabase/client';
import type { Event } from '@/types/database';

const supabase = getSupabaseClient();

export async function getUpcomingEvents(limit = 3): Promise<Event[]> {
    const today = new Date().toISOString().split('T')[0];

    const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_published', true)
        .gte('event_date', today)
        .order('event_date', { ascending: true })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getFeaturedEvents(limit = 4): Promise<Event[]> {
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_published', true)
        .eq('is_featured', true)
        .order('event_date', { ascending: true })
        .limit(limit);

    if (error) throw error;
    return data || [];
}

export async function getAllEvents(): Promise<Event[]> {
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_published', true)
        .order('event_date', { ascending: true });

    if (error) throw error;
    return data || [];
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
    const { data, error } = await supabase
        .from('events')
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

// Admin functions
export async function getAllEventsAdmin(): Promise<Event[]> {
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: false });

    if (error) throw error;
    return data || [];
}

export async function getEventById(id: string): Promise<Event | null> {
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }

    return data;
}

export async function createEvent(event: Partial<Event>): Promise<Event> {
    const { data, error } = await supabase
        .from('events')
        .insert([event])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateEvent(id: string, event: Partial<Event>): Promise<Event> {
    const { data, error } = await supabase
        .from('events')
        .update(event)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteEvent(id: string): Promise<void> {
    const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
