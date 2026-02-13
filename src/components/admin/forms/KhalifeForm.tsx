'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import type { Khalife } from '@/types/database';

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

interface KhalifeFormProps {
  initialData?: Khalife | null;
  onSubmit: (data: Record<string, unknown>) => void;
  isLoading?: boolean;
}

export function KhalifeForm({ initialData, onSubmit, isLoading }: KhalifeFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: initialData
      ? {
          name: initialData.name,
          full_name: initialData.full_name,
          slug: initialData.slug,
          title: initialData.title || '',
          birth_date: initialData.birth_date || '',
          death_date: initialData.death_date || '',
          reign_start: initialData.reign_start || '',
          reign_end: initialData.reign_end || '',
          bio_short: initialData.bio_short || '',
          bio_full: initialData.bio_full || '',
          photo: initialData.photo || '',
          order_index: initialData.order_index,
          is_current: initialData.is_current,
        }
      : {
          name: '',
          full_name: '',
          slug: '',
          title: '',
          bio_short: '',
          bio_full: '',
          photo: '',
          order_index: 0,
          is_current: false,
        },
  });

  const name = watch('name');
  useEffect(() => {
    if (!initialData && name) {
      setValue('slug', slugify(name));
    }
  }, [name, initialData, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom *</Label>
          <Input id="name" {...register('name', { required: 'Requis' })} />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="full_name">Nom complet *</Label>
          <Input id="full_name" {...register('full_name', { required: 'Requis' })} />
          {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input id="slug" {...register('slug', { required: 'Requis' })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="title">Titre</Label>
          <Input id="title" {...register('title')} placeholder="Khalife Général..." />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="birth_date">Date de naissance</Label>
          <Input id="birth_date" {...register('birth_date')} placeholder="1855" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="death_date">Date de décès</Label>
          <Input id="death_date" {...register('death_date')} placeholder="1927" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="reign_start">Début du khalifat</Label>
          <Input id="reign_start" {...register('reign_start')} placeholder="1927" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reign_end">Fin du khalifat</Label>
          <Input id="reign_end" {...register('reign_end')} placeholder="1945" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio_short">Biographie courte</Label>
        <Textarea id="bio_short" {...register('bio_short')} rows={3} />
      </div>

      <div className="space-y-2">
        <Label>Biographie complète (Markdown)</Label>
        <Controller
          name="bio_full"
          control={control}
          render={({ field }) => (
            <MarkdownEditor value={field.value || ''} onChange={field.onChange} />
          )}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="photo">Photo (URL)</Label>
        <Input id="photo" {...register('photo')} placeholder="https://..." />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="order_index">Ordre d&apos;affichage</Label>
          <Input id="order_index" type="number" {...register('order_index', { valueAsNumber: true })} />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register('is_current')} className="rounded" />
            Khalife actuel
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Enregistrement...' : initialData ? 'Mettre à jour' : 'Créer'}
        </Button>
      </div>
    </form>
  );
}
