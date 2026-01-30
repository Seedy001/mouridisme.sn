import { getSupabaseClient } from '@/lib/supabase/client';
import type { Contact, ContactFormData } from '@/types/database';

const supabase = getSupabaseClient();

export async function submitContactForm(formData: ContactFormData): Promise<Contact> {
    const { data, error } = await supabase
        .from('contacts')
        .insert([formData])
        .select()
        .single();

    if (error) throw error;
    return data;
}

// Admin functions
export async function getContacts(): Promise<Contact[]> {
    const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
}

export async function getUnreadContacts(): Promise<Contact[]> {
    const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('is_read', false)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
}

export async function markContactAsRead(id: string): Promise<void> {
    const { error } = await supabase
        .from('contacts')
        .update({ is_read: true })
        .eq('id', id);

    if (error) throw error;
}

export async function deleteContact(id: string): Promise<void> {
    const { error } = await supabase
        .from('contacts')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
