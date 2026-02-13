'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { eventSchema, type EventSchema } from '@/validations/event.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Event } from '@/types/database';

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

interface EventFormProps {
  initialData?: Event | null;
  onSubmit: (data: EventSchema) => void;
  isLoading?: boolean;
}

export function EventForm({ initialData, onSubmit, isLoading }: EventFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EventSchema>({
    resolver: zodResolver(eventSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          description: initialData.description || '',
          event_type: initialData.event_type || '',
          hijri_date: initialData.hijri_date || '',
          event_date: initialData.event_date?.split('T')[0] || '',
          event_end_date: initialData.event_end_date?.split('T')[0] || '',
          location: initialData.location || '',
          cover_image: initialData.cover_image || '',
          is_featured: initialData.is_featured,
          is_recurring: initialData.is_recurring,
          is_published: initialData.is_published,
        }
      : {
          is_published: false,
          is_featured: false,
          is_recurring: false,
        },
  });

  const title = watch('title');
  useEffect(() => {
    if (!initialData && title) {
      setValue('slug', slugify(title));
    }
  }, [title, initialData, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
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
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" {...register('description')} rows={4} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="event_type">Type d&apos;événement</Label>
          <Input id="event_type" {...register('event_type')} placeholder="Magal, Gamou, etc." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Lieu</Label>
          <Input id="location" {...register('location')} placeholder="Touba" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="hijri_date">Date Hijri (texte)</Label>
          <Input id="hijri_date" {...register('hijri_date')} placeholder="18 Safar 1447" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="event_date">Date grégorienne *</Label>
          <Input id="event_date" type="date" {...register('event_date')} />
          {errors.event_date && <p className="text-sm text-destructive">{errors.event_date.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="event_end_date">Date de fin (optionnel)</Label>
        <Input id="event_end_date" type="date" {...register('event_end_date')} />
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
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('is_recurring')} className="rounded" />
          Récurrent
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
