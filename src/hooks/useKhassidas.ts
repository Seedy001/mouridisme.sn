'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as khassidasService from '@/services/khassidas.service';
import type { Khassida } from '@/types/database';

export function useFeaturedKhassidas(limit = 4) {
    return useQuery({
        queryKey: ['khassidas', 'featured', limit],
        queryFn: () => khassidasService.getFeaturedKhassidas(limit),
    });
}

export function useAllKhassidas() {
    return useQuery({
        queryKey: ['khassidas', 'all'],
        queryFn: () => khassidasService.getAllKhassidas(),
    });
}

export function useKhassida(slug: string) {
    return useQuery({
        queryKey: ['khassida', slug],
        queryFn: () => khassidasService.getKhassidaBySlug(slug),
        enabled: !!slug,
    });
}

// Admin hooks
export function useCreateKhassida() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (khassida: Partial<Khassida>) => khassidasService.createKhassida(khassida),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['khassidas'] });
        },
    });
}

export function useUpdateKhassida() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, khassida }: { id: string; khassida: Partial<Khassida> }) =>
            khassidasService.updateKhassida(id, khassida),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['khassidas'] });
        },
    });
}

export function useDeleteKhassida() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => khassidasService.deleteKhassida(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['khassidas'] });
        },
    });
}

export function useKhassidaById(id: string) {
    return useQuery({
        queryKey: ['admin', 'khassidas', id],
        queryFn: () => khassidasService.getKhassidaById(id),
        enabled: !!id,
    });
}
