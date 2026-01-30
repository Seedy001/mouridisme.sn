'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as khalifesService from '@/services/khalifes.service';
import type { Khalife } from '@/types/database';

export function useKhalifes() {
    return useQuery({
        queryKey: ['khalifes'],
        queryFn: () => khalifesService.getKhalifes(),
    });
}

export function useKhalife(slug: string) {
    return useQuery({
        queryKey: ['khalife', slug],
        queryFn: () => khalifesService.getKhalifeBySlug(slug),
        enabled: !!slug,
    });
}

export function useCurrentKhalife() {
    return useQuery({
        queryKey: ['khalife', 'current'],
        queryFn: () => khalifesService.getCurrentKhalife(),
    });
}

export function useFounder() {
    return useQuery({
        queryKey: ['khalife', 'founder'],
        queryFn: () => khalifesService.getFounder(),
    });
}

// Admin hooks
export function useKhalifeById(id: string) {
    return useQuery({
        queryKey: ['admin', 'khalife', id],
        queryFn: () => khalifesService.getKhalifeById(id),
        enabled: !!id,
    });
}

export function useCreateKhalife() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (khalife: Partial<Khalife>) => khalifesService.createKhalife(khalife),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['khalifes'] });
        },
    });
}

export function useUpdateKhalife() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, khalife }: { id: string; khalife: Partial<Khalife> }) =>
            khalifesService.updateKhalife(id, khalife),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['khalifes'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'khalife', variables.id] });
        },
    });
}

export function useDeleteKhalife() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => khalifesService.deleteKhalife(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['khalifes'] });
        },
    });
}
