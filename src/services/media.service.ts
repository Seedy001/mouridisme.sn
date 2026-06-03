import { getSupabaseClient } from '@/lib/supabase/client';
import type { Media } from '@/types/database';

const supabase = getSupabaseClient();

export async function uploadFile(file: File, folder = 'uploads'): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Upload échoué');
  }

  const { filePath } = await response.json();
  return filePath;
}

export async function deleteFile(filePath: string): Promise<void> {
  const response = await fetch('/api/upload', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filePath }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Suppression échouée');
  }
}

export function getPublicUrl(filePath: string): string {
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL;
  if (!cdnUrl) throw new Error('NEXT_PUBLIC_CDN_URL non configuré');
  const base = cdnUrl.endsWith('/') ? cdnUrl.slice(0, -1) : cdnUrl;
  return `${base}/${filePath}`;
}

export async function getMediaList(): Promise<Media[]> {
  const { data, error } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function createMediaRecord(media: Partial<Media>): Promise<Media> {
  const { data, error } = await supabase
    .from('media')
    .insert([media])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteMediaRecord(id: string): Promise<void> {
  const { data: media } = await supabase
    .from('media')
    .select('file_path')
    .eq('id', id)
    .single();

  if (media?.file_path) {
    await deleteFile(media.file_path);
  }

  const { error } = await supabase
    .from('media')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function uploadAndCreateMedia(file: File, folder = 'uploads'): Promise<Media> {
  const filePath = await uploadFile(file, folder);

  const fileType = file.type.startsWith('image/') ? 'image' :
    file.type === 'application/pdf' ? 'pdf' :
      file.type.startsWith('audio/') ? 'audio' :
        file.type.startsWith('video/') ? 'video' : 'image';

  const media = await createMediaRecord({
    name: file.name,
    file_path: filePath,
    file_type: fileType,
    file_size: file.size,
    mime_type: file.type,
  });

  return media;
}
