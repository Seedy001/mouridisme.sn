'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as categoriesService from '@/services/categories.service';
import type { Category } from '@/types/database';

export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: () => categoriesService.getCategories(),
    });
}

export function useCategory(slug: string) {
    return useQuery({
        queryKey: ['category', slug],
        queryFn: () => categoriesService.getCategoryBySlug(slug),
        enabled: !!slug,
    });
}

export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (category: Partial<Category>) => categoriesService.createCategory(category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}

export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, category }: { id: string; category: Partial<Category> }) =>
            categoriesService.updateCategory(id, category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}

export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => categoriesService.deleteCategory(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}

// Tags
export function useTags() {
    return useQuery({
        queryKey: ['tags'],
        queryFn: () => categoriesService.getTags(),
    });
}

export function useCreateTag() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (tag: { name: string; slug: string }) => categoriesService.createTag(tag),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tags'] });
        },
    });
}

export function useDeleteTag() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => categoriesService.deleteTag(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tags'] });
        },
    });
}
