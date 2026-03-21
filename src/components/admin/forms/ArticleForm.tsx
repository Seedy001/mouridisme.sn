'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { articleSchema, type ArticleSchema } from '@/validations/article.schema';
import { useCategories } from '@/hooks/useCategories';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import type { Article } from '@/types/database';

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

interface ArticleFormProps {
  initialData?: Article | null;
  onSubmit: (data: ArticleSchema) => void;
  isLoading?: boolean;
}

export function ArticleForm({ initialData, onSubmit, isLoading }: ArticleFormProps) {
  const { data: categories } = useCategories();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<ArticleSchema>({
    resolver: zodResolver(articleSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          excerpt: initialData.excerpt || '',
          social_media_text: initialData.social_media_text || '',
          content: initialData.content,
          cover_image: initialData.cover_image || '',
          category_id: initialData.category_id || '',
          author: initialData.author || '',
          is_published: initialData.is_published,
          is_featured: initialData.is_featured,
        }
      : {
          is_published: false,
          is_featured: false,
          content: '',
        },
  });

  const title = watch('title');
  const socialMediaText = watch('social_media_text');
  useEffect(() => {
    if (!initialData && title) {
      setValue('slug', slugify(title));
    }
  }, [title, initialData, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Titre *</Label>
          <Input id="title" {...register('title')} />
          {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input id="slug" {...register('slug')} />
          {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="excerpt">Extrait</Label>
        <Input id="excerpt" {...register('excerpt')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="social_media_text">Texte réseaux sociaux</Label>
        <Textarea
          id="social_media_text"
          {...register('social_media_text')}
          placeholder="Texte court pour partager sur X, Instagram, TikTok..."
          rows={3}
          className="resize-none"
        />
        <div className="flex justify-between">
          {errors.social_media_text && (
            <p className="text-sm text-destructive">{errors.social_media_text.message}</p>
          )}
          <p className={`text-xs ml-auto ${(socialMediaText?.length ?? 0) > 280 ? 'text-destructive' : 'text-muted-foreground'}`}>
            {socialMediaText?.length ?? 0} / 280
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Contenu *</Label>
        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <MarkdownEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Catégorie</Label>
          <Controller
            name="category_id"
            control={control}
            render={({ field }) => (
              <Select value={field.value || ''} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner..." />
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Auteur</Label>
          <Input id="author" {...register('author')} placeholder="Mouridisme.SN" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cover_image">Image de couverture (URL)</Label>
        <Input id="cover_image" {...register('cover_image')} placeholder="https://..." />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('is_published')} className="rounded" />
          Publié
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('is_featured')} className="rounded" />
          Mis en avant
        </label>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Enregistrement...' : initialData ? 'Mettre à jour' : 'Créer'}
        </Button>
      </div>
    </form>
  );
}
