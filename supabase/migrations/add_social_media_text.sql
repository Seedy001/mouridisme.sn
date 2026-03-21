-- Migration: Ajout du champ social_media_text sur les articles
ALTER TABLE articles ADD COLUMN IF NOT EXISTS social_media_text TEXT;
