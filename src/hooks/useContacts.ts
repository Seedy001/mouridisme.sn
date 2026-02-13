'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSupabaseClient } from '@/lib/supabase/client';
import type { Contact } from '@/types/database';

const supabase = getSupabaseClient();

async function getAllContacts(): Promise<Contact[]> {
    const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
}

async function markContactAsRead(id: string): Promise<Contact> {
    const { data, error } = await supabase
        .from('contacts')
        .update({ is_read: true })
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

async function deleteContact(id: string): Promise<void> {
    const { error } = await supabase
        .from('contacts')
        .delete()
        .eq('id', id);

    if (error) throw error;
}

export function useContacts() {
    return useQuery({
        queryKey: ['admin', 'contacts'],
        queryFn: getAllContacts,
    });
}

export function useMarkContactAsRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: markContactAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'contacts'] });
        },
    });
}

export function useDeleteContact() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteContact,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'contacts'] });
        },
    });
}
