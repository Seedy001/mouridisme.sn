'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as eventsService from '@/services/events.service';
import type { Event } from '@/types/database';

export function useUpcomingEvents(limit = 3) {
    return useQuery({
        queryKey: ['events', 'upcoming', limit],
        queryFn: () => eventsService.getUpcomingEvents(limit),
    });
}

export function useFeaturedEvents(limit = 4) {
    return useQuery({
        queryKey: ['events', 'featured', limit],
        queryFn: () => eventsService.getFeaturedEvents(limit),
    });
}

export function useAllEvents() {
    return useQuery({
        queryKey: ['events', 'all'],
        queryFn: () => eventsService.getAllEvents(),
    });
}

export function useEvent(slug: string) {
    return useQuery({
        queryKey: ['event', slug],
        queryFn: () => eventsService.getEventBySlug(slug),
        enabled: !!slug,
    });
}

// Admin hooks
export function useCreateEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (event: Partial<Event>) => eventsService.createEvent(event),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
        },
    });
}

export function useUpdateEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, event }: { id: string; event: Partial<Event> }) =>
            eventsService.updateEvent(id, event),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
        },
    });
}

export function useDeleteEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => eventsService.deleteEvent(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
        },
    });
}
