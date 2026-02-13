'use client';

import { useRouter } from 'next/navigation';
import { useCreateArticle } from '@/hooks/useArticles';
import { PageHeader } from '@/components/admin/PageHeader';
import { ArticleForm } from '@/components/admin/forms/ArticleForm';
import { toast } from 'sonner';
import type { ArticleSchema } from '@/validations/article.schema';

export default function NewArticlePage() {
  const router = useRouter();
  const createArticle = useCreateArticle();

  const handleSubmit = async (data: ArticleSchema) => {
    try {
      await createArticle.mutateAsync(data);
      toast.success('Article créé avec succès');
      router.push('/admin/articles');
    } catch {
      toast.error('Erreur lors de la création');
    }
  };

  return (
    <div>
      <PageHeader title="Nouvel article" description="Créer un nouvel article" />
      <ArticleForm onSubmit={handleSubmit} isLoading={createArticle.isPending} />
    </div>
  );
}
