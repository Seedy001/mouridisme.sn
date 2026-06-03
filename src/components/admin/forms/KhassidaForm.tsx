'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { khassidaSchema, type KhassidaSchema } from '@/validations/khassida.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileUpload } from '@/components/admin/FileUpload';
import type { Khassida } from '@/types/database';

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const LANGUAGES = [
  { value: 'ar', label: 'Arabe' },
  { value: 'wolof', label: 'Wolof' },
  { value: 'fr', label: 'Français' },
];

interface KhassidaFormProps {
  initialData?: Khassida | null;
  onSubmit: (data: KhassidaSchema) => void;
  isLoading?: boolean;
}

export function KhassidaForm({ initialData, onSubmit, isLoading }: KhassidaFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<KhassidaSchema>({
    resolver: zodResolver(khassidaSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          author: initialData.author,
          description: initialData.description || '',
          category: initialData.category || '',
          language: initialData.language || 'ar',
          pages_count: initialData.pages_count ?? undefined,
          pdf_url: initialData.pdf_url || '',
          order_index: initialData.order_index ?? 0,
          is_featured: initialData.is_featured,
          is_published: initialData.is_published,
        }
      : {
          language: 'ar',
          order_index: 0,
          is_featured: false,
          is_published: false,
        },
  });

  const title = watch('title');
  const pdfUrl = watch('pdf_url');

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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="author">Auteur *</Label>
          <Input id="author" {...register('author')} placeholder="Cheikh Ahmadou Bamba" />
          {errors.author && <p className="text-sm text-destructive">{errors.author.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Catégorie</Label>
          <Input id="category" {...register('category')} placeholder="Poème, Prière..." />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Langue *</Label>
          <Controller
            name="language"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner..." />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((l) => (
                    <SelectItem key={l.value} value={l.value}>
                      {l.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.language && <p className="text-sm text-destructive">{errors.language.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="pages_count">Nombre de pages</Label>
          <Input
            id="pages_count"
            type="number"
            min={1}
            {...register('pages_count', { valueAsNumber: true })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" {...register('description')} rows={3} className="resize-none" />
      </div>

      <div className="space-y-2">
        <Label>Fichier PDF</Label>
        <FileUpload
          accept=".pdf,application/pdf"
          label="Cliquer pour uploader le PDF vers Cloudflare R2"
          currentUrl={pdfUrl || null}
          folder="khassidas"
          onUpload={(url) => setValue('pdf_url', url)}
          onRemove={() => setValue('pdf_url', '')}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="order_index">Ordre d'affichage</Label>
        <Input
          id="order_index"
          type="number"
          min={0}
          className="w-32"
          {...register('order_index', { valueAsNumber: true })}
        />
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
