import { getSupabaseClient } from '@/lib/supabase/client';
import type { Media } from '@/types/database';

const supabase = getSupabaseClient();

export async function uploadFile(file: File, folder = 'uploads'): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { error } = await supabase.storage
        .from('media')
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false,
        });

    if (error) throw error;

    return fileName;
}

export async function deleteFile(filePath: string): Promise<void> {
    const { error } = await supabase.storage
        .from('media')
        .remove([filePath]);

    if (error) throw error;
}

export function getPublicUrl(filePath: string): string {
    const { data } = supabase.storage
        .from('media')
        .getPublicUrl(filePath);

    return data.publicUrl;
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
    // Récupérer le chemin du fichier
    const { data: media } = await supabase
        .from('media')
        .select('file_path')
        .eq('id', id)
        .single();

    if (media?.file_path) {
        // Supprimer le fichier du storage
        await deleteFile(media.file_path);
    }

    // Supprimer l'enregistrement
    const { error } = await supabase
        .from('media')
        .delete()
        .eq('id', id);

    if (error) throw error;
}

export async function uploadAndCreateMedia(file: File, folder = 'uploads'): Promise<Media> {
    // Upload le fichier
    const filePath = await uploadFile(file, folder);

    // Déterminer le type de fichier
    const fileType = file.type.startsWith('image/') ? 'image' :
        file.type === 'application/pdf' ? 'pdf' :
            file.type.startsWith('audio/') ? 'audio' :
                file.type.startsWith('video/') ? 'video' : 'image';

    // Créer l'enregistrement
    const media = await createMediaRecord({
        name: file.name,
        file_path: filePath,
        file_type: fileType,
        file_size: file.size,
        mime_type: file.type,
    });

    return media;
}
