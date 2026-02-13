'use client';

import { useParams, useRouter } from 'next/navigation';
import { useArticleById, useUpdateArticle } from '@/hooks/useArticles';
import { PageHeader } from '@/components/admin/PageHeader';
import { ArticleForm } from '@/components/admin/forms/ArticleForm';
import { toast } from 'sonner';
import type { ArticleSchema } from '@/validations/article.schema';

export default function EditArticlePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: article, isLoading } = useArticleById(id);
  const updateArticle = useUpdateArticle();

  const handleSubmit = async (data: ArticleSchema) => {
    try {
      await updateArticle.mutateAsync({ id, article: data });
      toast.success('Article mis à jour');
      router.push('/admin/articles');
    } catch {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  if (!article) {
    return <div className="py-12 text-center text-muted-foreground">Article non trouvé</div>;
  }

  return (
    <div>
      <PageHeader title="Modifier l'article" description={article.title} />
      <ArticleForm initialData={article} onSubmit={handleSubmit} isLoading={updateArticle.isPending} />
    </div>
  );
}
