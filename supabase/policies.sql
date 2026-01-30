-- ============================================
-- MOURIDISME.SN - Policies RLS pour Supabase
-- ============================================

-- Activer RLS sur toutes les tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE khalifes ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE bibliotheque ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- CATEGORIES - Lecture publique, écriture admin
-- ============================================
CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Categories are editable by authenticated users only"
  ON categories FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- TAGS - Lecture publique, écriture admin
-- ============================================
CREATE POLICY "Tags are viewable by everyone"
  ON tags FOR SELECT
  USING (true);

CREATE POLICY "Tags are editable by authenticated users only"
  ON tags FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- ARTICLES - Lecture publique (publiés), écriture admin
-- ============================================
CREATE POLICY "Published articles are viewable by everyone"
  ON articles FOR SELECT
  USING (is_published = true OR auth.role() = 'authenticated');

CREATE POLICY "Articles are insertable by authenticated users only"
  ON articles FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Articles are updatable by authenticated users only"
  ON articles FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Articles are deletable by authenticated users only"
  ON articles FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- ARTICLE_TAGS - Lecture publique, écriture admin
-- ============================================
CREATE POLICY "Article tags are viewable by everyone"
  ON article_tags FOR SELECT
  USING (true);

CREATE POLICY "Article tags are editable by authenticated users only"
  ON article_tags FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- KHALIFES - Lecture publique, écriture admin
-- ============================================
CREATE POLICY "Khalifes are viewable by everyone"
  ON khalifes FOR SELECT
  USING (true);

CREATE POLICY "Khalifes are editable by authenticated users only"
  ON khalifes FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- MEDIA - Lecture publique, écriture admin
-- ============================================
CREATE POLICY "Media are viewable by everyone"
  ON media FOR SELECT
  USING (true);

CREATE POLICY "Media are editable by authenticated users only"
  ON media FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- BIBLIOTHEQUE - Lecture publique (publiés), écriture admin
-- ============================================
CREATE POLICY "Published bibliotheque items are viewable by everyone"
  ON bibliotheque FOR SELECT
  USING (is_published = true OR auth.role() = 'authenticated');

CREATE POLICY "Bibliotheque items are editable by authenticated users only"
  ON bibliotheque FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================
-- CONTACTS - Écriture publique, lecture admin
-- ============================================
CREATE POLICY "Anyone can submit a contact message"
  ON contacts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can view contact messages"
  ON contacts FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Only authenticated users can update contact messages"
  ON contacts FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only authenticated users can delete contact messages"
  ON contacts FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- STORAGE POLICIES (pour le bucket 'media')
-- ============================================
-- Note: Ces policies doivent être ajoutées via l'interface Supabase Storage
-- ou via l'API. Voici les commandes SQL équivalentes:

-- Créer le bucket media s'il n'existe pas (à faire via Dashboard)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);

-- Policy pour lecture publique des fichiers
-- CREATE POLICY "Public media access"
--   ON storage.objects FOR SELECT
--   USING (bucket_id = 'media');

-- Policy pour upload par utilisateurs authentifiés
-- CREATE POLICY "Authenticated users can upload media"
--   ON storage.objects FOR INSERT
--   WITH CHECK (bucket_id = 'media' AND auth.role() = 'authenticated');

-- Policy pour mise à jour par utilisateurs authentifiés
-- CREATE POLICY "Authenticated users can update media"
--   ON storage.objects FOR UPDATE
--   USING (bucket_id = 'media' AND auth.role() = 'authenticated');

-- Policy pour suppression par utilisateurs authentifiés
-- CREATE POLICY "Authenticated users can delete media"
--   ON storage.objects FOR DELETE
--   USING (bucket_id = 'media' AND auth.role() = 'authenticated');
