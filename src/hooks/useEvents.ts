import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { MOURIDE_EVENTS } from '@/lib/constants';
import { HIJRI_MONTHS_FR } from '@/lib/hijri';
import * as eventsService from '@/services/events.service';
import type { Event } from '@/types/database';

export function useEvents() {
    const supabase = createClient();

    return useQuery({
        queryKey: ['events'],
        queryFn: async () => {
            console.log('Fetching events from DB...');
            const { data, error } = await supabase
                .from('events')
                .select('*')
                .eq('is_recurring', true);

            if (error) {
                console.error('Error fetching events:', error);
                throw error;
            }

            // Fallback to constants if DB is empty (during transition)
            if (!data || data.length === 0) {
                return MOURIDE_EVENTS;
            }

            // Map DB fields to application shape and normalize
            return data.map((event: any) => ({
                id: event.id,
                title: event.title || event.name,
                name: event.title || event.name, // Support both
                hijri_day: event.hijri_day,
                hijri_month: event.hijri_month,
                hijriDay: event.hijri_day, // Support both
                hijriMonth: event.hijri_month,
                description: event.description,
                slug: event.slug,
                hijri_date: `${event.hijri_day} ${HIJRI_MONTHS_FR[event.hijri_month - 1]}`, // Proper format for UI
                event_date: event.event_date || new Date().toISOString(), // Fallback
                event_type: event.event_type || 'Mouride',
                location: event.location || 'Touba'
            }));
        },
        staleTime: 1000 * 60 * 60 * 24, // 24 hours
    });
}

export function useUpcomingEvents(limit: number = 3) {
    const { data, isLoading, error } = useEvents();

    // In a real app, we would sort by date closest to today
    // For now, we return the first N items
    const events = data ? data.slice(0, limit) : [];

    return { data: events, isLoading, error };
}

// Admin hooks
export function useAllEventsAdmin() {
    return useQuery({
        queryKey: ['admin', 'events'],
        queryFn: () => eventsService.getAllEventsAdmin(),
    });
}

export function useEventById(id: string) {
    return useQuery({
        queryKey: ['admin', 'event', id],
        queryFn: () => eventsService.getEventById(id),
        enabled: !!id,
    });
}

export function useCreateEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (event: Partial<Event>) => eventsService.createEvent(event),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
        },
    });
}

export function useUpdateEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, event }: { id: string; event: Partial<Event> }) =>
            eventsService.updateEvent(id, event),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'event', variables.id] });
        },
    });
}

export function useDeleteEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => eventsService.deleteEvent(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
        },
    });
}
