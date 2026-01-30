
-- ============================================
-- MOURIDISME.SN - Schema SQL pour Supabase
-- ============================================

-- Activer l'extension UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: categories
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  color VARCHAR(7) DEFAULT '#0D5C4C',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: tags
-- ============================================
CREATE TABLE IF NOT EXISTS tags (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  slug VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: articles
-- ============================================
CREATE TABLE IF NOT EXISTS articles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  author VARCHAR(100) DEFAULT 'Admin',
  is_published BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour recherche
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(is_published);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_id);

-- ============================================
-- TABLE: article_tags (relation many-to-many)
-- ============================================
CREATE TABLE IF NOT EXISTS article_tags (
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

-- ============================================
-- TABLE: khalifes
-- ============================================
CREATE TABLE IF NOT EXISTS khalifes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(100),
  birth_date VARCHAR(50),
  death_date VARCHAR(50),
  reign_start VARCHAR(50),
  reign_end VARCHAR(50),
  bio_short TEXT,
  bio_full TEXT,
  photo TEXT,
  order_index INTEGER DEFAULT 0,
  is_current BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_khalifes_slug ON khalifes(slug);
CREATE INDEX IF NOT EXISTS idx_khalifes_order ON khalifes(order_index);

-- ============================================
-- TABLE: media (bibliothèque de fichiers)
-- ============================================
CREATE TABLE IF NOT EXISTS media (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  file_path TEXT NOT NULL,
  file_type VARCHAR(50) NOT NULL, -- 'image', 'pdf', 'audio', 'video'
  file_size INTEGER,
  mime_type VARCHAR(100),
  alt_text VARCHAR(255),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: bibliotheque (livres et documents)
-- ============================================
CREATE TABLE IF NOT EXISTS bibliotheque (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  author VARCHAR(255),
  description TEXT,
  cover_image TEXT,
  file_url TEXT,
  type VARCHAR(50) DEFAULT 'livre', -- 'livre', 'pdf', 'interpretation'
  language VARCHAR(50) DEFAULT 'Arabe',
  pages_count INTEGER,
  is_published BOOLEAN DEFAULT true,
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bibliotheque_slug ON bibliotheque(slug);
CREATE INDEX IF NOT EXISTS idx_bibliotheque_type ON bibliotheque(type);

-- ============================================
-- TABLE: contacts (messages de contact)
-- ============================================
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- FUNCTION: update_updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers pour updated_at
CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_articles_updated_at
  BEFORE UPDATE ON articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_khalifes_updated_at
  BEFORE UPDATE ON khalifes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_media_updated_at
  BEFORE UPDATE ON media
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_bibliotheque_updated_at
  BEFORE UPDATE ON bibliotheque
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- DATA SEEDING (Sauter si les tables sont vides)
-- ============================================

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO categories (name, slug, description, color) VALUES
('Histoire', 'histoire', 'Articles sur l''histoire du Mouridisme et de Touba', '#0D5C4C'),
('Enseignements', 'enseignements', 'Les enseignements et préceptes du Mouridisme', '#14B8A6'),
('Actualités', 'actualites', 'Actualités et événements de la communauté mouride', '#C9A227'),
('Spiritualité', 'spiritualite', 'Articles sur la spiritualité et la foi', '#D4A574'),
('Patrimoine', 'patrimoine', 'Le patrimoine culturel et architectural mouride', '#094338')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- TAGS
-- ============================================
INSERT INTO tags (name, slug) VALUES
('Touba', 'touba'),
('Cheikh Ahmadou Bamba', 'cheikh-ahmadou-bamba'),
('Khassida', 'khassida'),
('Magal', 'magal'),
('Spiritualité', 'spiritualite'),
('Histoire', 'histoire'),
('Enseignement', 'enseignement'),
('Prière', 'priere')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- KHALIFES
-- ============================================
INSERT INTO khalifes (name, full_name, slug, title, birth_date, death_date, reign_start, reign_end, bio_short, bio_full, order_index, is_current, photo) VALUES
(
  'Cheikh Ahmadou Bamba',
  'Cheikh Ahmadou Bamba Mbacké',
  'cheikh-ahmadou-bamba',
  'Khadimou Rassoul (Serviteur du Prophète)',
  '1853',
  '1927',
  NULL,
  NULL,
  'Fondateur de la confrérie mouride, Cheikh Ahmadou Bamba est une figure emblématique de l''Islam au Sénégal. Son message de paix, de travail et de dévotion continue d''inspirer des millions de fidèles.',
  'Cheikh Ahmadou Bamba Mbacké (1853-1927), également connu sous le nom de Serigne Touba ou Khadimou Rassoul (le Serviteur du Prophète), est le fondateur de la confrérie mouride (Mouridiyya) au Sénégal.

Né à Mbacké Baol, il a consacré sa vie à l''enseignement de l''Islam et à la propagation de la foi. Malgré les persécutions coloniales, incluant des exils au Gabon (1895-1902) et en Mauritanie (1903-1907), il n''a jamais cessé de prêcher la paix et le dialogue.

Son héritage spirituel comprend des milliers de poèmes (Khassaïdes) et des écrits sur la jurisprudence islamique, la soufisme et la morale. La ville de Touba, qu''il a fondée, est devenue le centre spirituel du mouridisme et accueille chaque année des millions de pèlerins lors du Grand Magal.

Ses enseignements principaux :
- Le travail comme forme d''adoration (Ligééy)
- La recherche du savoir
- La patience et la résignation face aux épreuves
- L''amour du Prophète Muhammad (PSL)',
  1,
  false,
  '/images/khalifes/bamba.jpg'
),
(
  'Serigne Mouhamadou Moustapha',
  'Serigne Mouhamadou Moustapha Mbacké',
  'serigne-mouhamadou-moustapha',
  'Premier Khalife Général des Mourides',
  '1888',
  '1945',
  '1927',
  '1945',
  'Premier fils et premier successeur de Cheikh Ahmadou Bamba, il a consolidé les fondations de la communauté mouride après le rappel à Dieu du fondateur.',
  'Serigne Mouhamadou Moustapha Mbacké (1888-1945) fut le premier Khalife Général des Mourides, succédant à son père Cheikh Ahmadou Bamba en 1927.

Durant son khalifat, il a œuvré à :
- La consolidation de l''organisation de la confrérie
- Le développement de Touba
- La préservation des écrits de Cheikh Ahmadou Bamba
- Le renforcement des liens avec l''administration coloniale

Il a poursuivi l''œuvre spirituelle de son père tout en adaptant la communauté aux défis de son époque.',
  2,
  false,
  '/images/khalifes/moustapha.jpg'
),
(
  'Serigne Mountakha',
  'Serigne Mountakha Bassirou Mbacké',
  'serigne-mountakha',
  'Khalife Général actuel des Mourides',
  '1930',
  NULL,
  '2018',
  NULL,
  'Khalife Général actuel des Mourides depuis 2018, il perpétue l''héritage spirituel de Cheikh Ahmadou Bamba avec sagesse et dévotion.',
  'Serigne Mountakha Bassirou Mbacké est l''actuel Khalife Général des Mourides depuis le 10 janvier 2018.

Petit-fils de Cheikh Ahmadou Bamba et fils de Serigne Bassirou Mbacké, il est reconnu pour :
- Sa profonde connaissance des écrits de Cheikh Ahmadou Bamba
- Son humilité et sa piété
- Son engagement pour le développement de Touba
- Sa modernisation de la communication de la confrérie

Sous son khalifat, la communauté mouride continue de se développer au Sénégal et dans le monde entier.',
  8,
  true,
  '/images/khalifes/mountakha.jpg'
)
ON CONFLICT (slug) DO UPDATE SET 
  photo = EXCLUDED.photo,
  bio_short = EXCLUDED.bio_short,
  bio_full = EXCLUDED.bio_full,
  title = EXCLUDED.title;

-- ============================================
-- ARTICLES (Exemples)
-- ============================================
-- NOTE: Cette partie nécessite que les catégories soient déjà insérées pour récupérer leur ID.
-- La syntaxe suivante fonctionne en SQL pur pour récupérer l'ID dynamiquement.
INSERT INTO articles (title, slug, excerpt, content, category_id, is_published, is_featured, published_at) VALUES
(
  'L''histoire de Touba : La ville sainte du Mouridisme',
  'histoire-de-touba-ville-sainte',
  'Découvrez l''histoire fascinante de Touba, la ville sainte fondée par Cheikh Ahmadou Bamba et devenue le cœur spirituel du Mouridisme.',
  '# L''histoire de Touba : La ville sainte du Mouridisme

Touba, dont le nom signifie "béatitude" ou "félicité" en arabe, est la capitale spirituelle du Mouridisme. Fondée par Cheikh Ahmadou Bamba Mbacké, cette ville incarne les valeurs et les aspirations de la confrérie mouride.

## Les origines

En 1887, Cheikh Ahmadou Bamba a eu une vision divine lui indiquant l''emplacement où devait être érigée cette ville sainte. Le site choisi, alors une zone désertique, allait devenir l''un des plus grands centres de pèlerinage d''Afrique.

## La Grande Mosquée

Le joyau de Touba est sa Grande Mosquée, l''une des plus grandes d''Afrique. Sa construction, initiée par le fondateur, s''est poursuivie sur plusieurs décennies grâce aux contributions des fidèles du monde entier.

### Caractéristiques de la mosquée :
- Superficie de 4 hectares
- 5 minarets majestueux
- Capacité d''accueil de plus de 30 000 fidèles
- Architecture mêlant styles mauritanien et marocain

## Le Grand Magal

Chaque année, Touba accueille le Grand Magal, commémorant le départ en exil de Cheikh Ahmadou Bamba au Gabon en 1895. Cet événement rassemble des millions de pèlerins venus du monde entier.

## Touba aujourd''hui

La ville continue de se développer, devenant la deuxième plus grande ville du Sénégal. Elle reste fidèle à la vision de son fondateur : un lieu de paix, de prière et de travail.',
  (SELECT id FROM categories WHERE slug = 'histoire'),
  true,
  true,
  NOW() - INTERVAL '5 days'
),
(
  'Les Khassidas : Trésors poétiques de Cheikh Ahmadou Bamba',
  'khassidas-tresors-poetiques',
  'Plongez dans l''univers des Khassidas, ces poèmes spirituels composés par Cheikh Ahmadou Bamba, véritables joyaux de la littérature islamique.',
  '# Les Khassidas : Trésors poétiques de Cheikh Ahmadou Bamba

Les Khassidas (ou Qasidas) sont des poèmes spirituels écrits par Cheikh Ahmadou Bamba Mbacké. Ces œuvres littéraires constituent l''un des héritages les plus précieux du fondateur du Mouridisme.

## Qu''est-ce qu''un Khassida ?

Un Khassida est un poème de louange, généralement dédié au Prophète Muhammad (Paix et Salut sur Lui) ou exprimant des thèmes spirituels profonds. Cheikh Ahmadou Bamba en a composé des milliers tout au long de sa vie.

## Les œuvres majeures

### Jazbul Qulub
Considéré comme l''un des plus beaux Khassidas, "L''Attraction des Cœurs" est récité lors de nombreuses cérémonies religieuses.

### Matlabul Fawzeyni
Ce poème traite de la recherche du bonheur dans les deux mondes : ici-bas et dans l''au-delà.

### Munawwirul Sudur
"L''Illuminateur des Cœurs" est un guide spirituel sous forme poétique.

## La transmission

Les Khassidas sont transmis oralement de génération en génération et sont chantés lors de cérémonies religieuses, créant une atmosphère de dévotion intense.

## Importance spirituelle

Pour les mourides, réciter un Khassida est une forme d''adoration et de méditation. Ces poèmes renforcent la foi et rapprochent le fidèle de son Créateur.',
  (SELECT id FROM categories WHERE slug = 'spiritualite'),
  true,
  true,
  NOW() - INTERVAL '3 days'
),
(
  'Le concept de Ligééy : Le travail comme adoration',
  'ligeey-travail-comme-adoration',
  'Explorez le concept fondamental du Ligééy dans le Mouridisme, où le travail est considéré comme une forme d''adoration divine.',
  '# Le concept de Ligééy : Le travail comme adoration

Le Ligééy (travail en wolof) est l''un des piliers fondamentaux de l''éthique mouride. Cheikh Ahmadou Bamba a enseigné que le travail, lorsqu''il est accompli avec sincérité et dévotion, devient une forme d''adoration.

## Origine du concept

Cheikh Ahmadou Bamba a développé cette philosophie en s''inspirant des enseignements islamiques sur la valeur du travail honnête. Il a enseigné que :

> "Travaille comme si tu ne devais jamais mourir, et prie comme si tu devais mourir demain."

## Les dimensions du Ligééy

### Dimension spirituelle
Le travail devient un acte d''adoration quand il est accompli :
- Avec l''intention de plaire à Dieu
- Dans le respect des règles islamiques
- Avec honnêteté et intégrité

### Dimension sociale
Le Ligééy contribue à :
- L''autonomie économique
- Le développement communautaire
- La dignité humaine

### Dimension éducative
Le travail est aussi un moyen d''apprentissage et de perfectionnement personnel.

## Impact sur la communauté mouride

Cette éthique du travail a permis aux mourides de développer :
- Une forte présence dans le commerce
- Des réseaux de solidarité économique
- Un esprit d''entrepreneuriat

## Le Ligééy aujourd''hui

Les mourides du monde entier continuent de vivre selon cette philosophie, faisant du travail un moyen de réalisation spirituelle et matérielle.',
  (SELECT id FROM categories WHERE slug = 'enseignements'),
  true,
  false,
  NOW() - INTERVAL '1 day'
)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- ARTICLE TAGS
-- ============================================
INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t 
WHERE a.slug = 'histoire-de-touba-ville-sainte' AND t.slug IN ('touba', 'cheikh-ahmadou-bamba', 'histoire')
ON CONFLICT DO NOTHING;

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t 
WHERE a.slug = 'khassidas-tresors-poetiques' AND t.slug IN ('khassida', 'cheikh-ahmadou-bamba', 'spiritualite')
ON CONFLICT DO NOTHING;

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t 
WHERE a.slug = 'ligeey-travail-comme-adoration' AND t.slug IN ('enseignement', 'cheikh-ahmadou-bamba')
ON CONFLICT DO NOTHING;

