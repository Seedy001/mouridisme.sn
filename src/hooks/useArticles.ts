'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as articlesService from '@/services/articles.service';
import type { Article, PaginationParams } from '@/types/database';

export function useArticles(params: PaginationParams = {}) {
    return useQuery({
        queryKey: ['articles', params],
        queryFn: () => articlesService.getArticles(params),
    });
}

export function useFeaturedArticles(limit = 3) {
    return useQuery({
        queryKey: ['articles', 'featured', limit],
        queryFn: () => articlesService.getFeaturedArticles(limit),
    });
}

export function useRecentArticles(limit = 6) {
    return useQuery({
        queryKey: ['articles', 'recent', limit],
        queryFn: () => articlesService.getRecentArticles(limit),
    });
}

export function useArticlesByCategory(categorySlug: string, limit = 6) {
    return useQuery({
        queryKey: ['articles', 'category', categorySlug, limit],
        queryFn: () => articlesService.getArticlesByCategory(categorySlug, limit),
        enabled: !!categorySlug,
    });
}

export function useArticle(slug: string, initialData?: Article | null) {
    return useQuery({
        queryKey: ['article', slug],
        queryFn: () => articlesService.getArticleBySlug(slug),
        enabled: !!slug,
        initialData: initialData ?? undefined,
    });
}

export function useRelatedArticles(articleId: string, categoryId: string, limit = 3) {
    return useQuery({
        queryKey: ['articles', 'related', articleId, categoryId],
        queryFn: () => articlesService.getRelatedArticles(articleId, categoryId, limit),
        enabled: !!articleId && !!categoryId,
    });
}

// Admin hooks
export function useAllArticles(params: PaginationParams = {}) {
    return useQuery({
        queryKey: ['admin', 'articles', params],
        queryFn: () => articlesService.getAllArticles(params),
    });
}

export function useArticleById(id: string) {
    return useQuery({
        queryKey: ['admin', 'article', id],
        queryFn: () => articlesService.getArticleById(id),
        enabled: !!id,
    });
}

export function useCreateArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (article: Partial<Article>) => articlesService.createArticle(article),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'articles'] });
        },
    });
}

export function useUpdateArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, article }: { id: string; article: Partial<Article> }) =>
            articlesService.updateArticle(id, article),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'article', variables.id] });
        },
    });
}

export function useDeleteArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => articlesService.deleteArticle(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin', 'articles'] });
        },
    });
}
