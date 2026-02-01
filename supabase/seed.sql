-- ============================================
-- MOURIDISME.SN - Données de Seed
-- ============================================

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO categories (name, slug, description, color) VALUES
('Histoire', 'histoire', 'Articles sur l''histoire du Mouridisme et de Touba', '#0D5C4C'),
('Enseignements', 'enseignements', 'Les enseignements et préceptes du Mouridisme', '#14B8A6'),
('Actualités', 'actualites', 'Actualités et événements de la communauté mouride', '#C9A227'),
('Spiritualité', 'spiritualite', 'Articles sur la spiritualité et la foi', '#D4A574'),
('Patrimoine', 'patrimoine', 'Le patrimoine culturel et architectural mouride', '#094338');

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
('Prière', 'priere');

-- ============================================
-- KHALIFES
-- ============================================
INSERT INTO khalifes (name, full_name, slug, title, birth_date, death_date, reign_start, reign_end, bio_short, bio_full, order_index, is_current) VALUES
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
   '### Cheikh Ahmadou Bamba Mbacké (1270 H / 1853 - 1927)

**Cheikh Ahmadou Bamba Mbacké** est né aux confins de l’an **1270 de l’Hégire (vers 1853)** dans le Jolof. Issu d''une illustre lignée de savants et de jurisconsultes, il est le fils de **Muhammad (Momar Anta Sali)** et de **Diaratoullâh Maryam Bousso**, une femme d''une piété et d''une pureté morale exemplaires.

### Une enfance marquée par la sainteté

Dès son plus jeune âge, Ahmadou Bamba manifesta des qualités intellectuelles et morales hors du commun. Contrairement aux enfants de son âge, il éprouvait une **répugnance innée pour les jeux et les divertissements**. Sa nourrice raconte qu''il ne pleurait jamais, même tenaillé par la faim, et qu''il se réfugiait spontanément dans les lieux de prière. Avant même l''âge de la maturité, il s''imposait des **prières nocturnes** et cherchait la solitude pour méditer, imitant ainsi les anciens pieux dont sa mère lui racontait les histoires.

À l''école coranique, son intelligence étonnait ses maîtres : il assimilait ses leçons avec une rapidité telle qu''il les expliquait ensuite à ses condisciples pour corriger leurs connaissances. Il étudia sous la direction de son père, mais aussi de grands maîtres comme Muhammad Bousso et Samba Toucouleur Ka.

### La quête de la Vérité et l''appel prophétique

Après la mort de son père en **1883**, Cheikh Ahmadou Bamba se consacra exclusivement au culte et à l''enseignement. Bien qu''il ait été initié aux voies mystiques **Qadiriyya, Tijaniyya et Shadhiliyya**, il finit par s''en détacher pour puiser directement aux deux sources premières : le **Coran et la Sunna**.

En l''an **1311 H (1894)**, durant le mois de Ramadan, il reçut une vision du Prophète Muhammad (PPSSL), marquant le début de son **engagement exclusif au service de l''Élu**. C''est à cette époque qu''il fonda le village de **Touba (1887)**, un lieu destiné uniquement à l''adoration de Dieu, loin des tumultes mondains. Ses disciples prirent le nom de **Mourides** (aspirants à Dieu), se distinguant par leur détachement des choses périssables et leur dévouement au travail considéré comme une part du culte.

### Les épreuves et l''exil : le triomphe de la patience

La renommée grandissante du Cheikh et l''adhésion massive des foules suscitèrent l''inquiétude des autorités coloniales françaises, alimentée par les calomnies de jaloux qui l''accusaient d''ambitionner le pouvoir temporel. Pourtant, le Cheikh était indifférent aux richesses terrestres, affirmant : « Dieu me suffit, et je me contente de Lui ».

En **1895**, il fut condamné à l''exil par le Conseil privé à Saint-Louis et déporté au **Gabon** pendant plus de sept ans. Cette période, bien que marquée par des souffrances physiques et morales atroces, fut pour lui une source de promotion spirituelle. En **1903**, peu après son retour, il fut à nouveau exilé, cette fois en **Mauritanie** auprès de Cheikh Sidiyya Baba. Tout au long de ces épreuves, il fit preuve d''une **patience héroïque**, refusant de se venger de ses ennemis et se consacrant à la rédaction de milliers de vers à la gloire de Dieu et de Son Prophète.

### Un modèle d''ascétisme et de générosité

Le Cheikh pratiquait un renoncement total : bien que des richesses immenses affluassent vers lui, il les distribuait instantanément aux pauvres, aux veuves et aux orphelins, ne gardant pour lui que le strict nécessaire. Il n''eut jamais de lit pour dormir, passant ses nuits en prière ou à marcher en récitant le Coran.

Son scrupule était tel qu''il refusait toute nourriture dont la licéité n''était pas certaine, allant jusqu''à jeûner au Gabon en ne consommant que de l''eau pure plutôt que d''utiliser l''argent de la pension coloniale.

### L''héritage spirituel

Cheikh Ahmadou Bamba s''est éteint en **1927** à Diourbel, après avoir été placé en résidence surveillée pendant de nombreuses années. Son héritage repose sur la **revivification de la foi islamique** par l''exemple, l''éducation par le travail et l''amour inconditionnel du Prophète. Il a laissé derrière lui une communauté solidaire, les Mourides, et la cité sainte de Touba, devenue un centre mondial de piété. Sa vie demeure un miracle de dévouement, prouvant que « la victoire appartient à celui qui s''abandonne à Dieu ».',
  1,
  false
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
  '### Cheikh Mouhammadou Moustapha Mbacké (1888 - 1945)

**Cheikh Mouhammadou Moustapha Mbacké**, le "Preux Chevalier de l’Islam", est né en **1888** à Darou Salam. Fils aîné de Cheikh Ahmadou Bamba et de Sokhna Aminata Lô, il fut le premier Khalife Général des Mourides et le bâtisseur de la cité bénie de Touba.

### Une naissance sous le signe de la science

Son éducation fut confiée à des maîtres d''exception : son oncle Serigne Ndame Abdou Rahmane Lô pour le Coran, et Mame Thierno Birahim Mbacké pour les sciences théologiques. Enfin, c''est son père, le Cheikh en personne, qui guida ses pas dans les arcanes de la mystique. Jamais étudiant ne fut aussi doué ; son excellence et son dévouement firent de lui le légataire désigné pour porter le flambeau.

### L’acte de bravoure : Le transfert à Touba (1927)

En **1927**, lors de la disparition du Fondateur, le jeune successeur fit preuve d''un sang-froid légendaire. Dans un contexte colonial coercitif, il brava l''autorité pour exécuter les dernières volontés de son père. Sans autorisation administrative, il assura le transfert et la sépulture du Cheikh à Touba en toute discrétion, protégeant ainsi la dépouille sacrée.

### Le Rassembleur et l''Unificateur

Succéder à un géant comme Serigne Touba n''était pas sans défis. Cheikh Mouhammadou Moustapha sut éteindre les velléités de dissidence par le dialogue et la fraternité. Il choisit de vénérer ses frères et sœurs, voyant en chacun d’eux l''image de leur père, renforçant ainsi la cohésion de la communauté.

### Le Défi de la Grande Mosquée

La mission suprême confiée par son père fut l''édification de la Grande Mosquée de Touba. Face à un colonisateur qui multipliait les obstacles, il accomplit des prouesses :

*   **Le Rail Diourbel-Touba** : Pour acheminer le matériel lourd, il mobilisa les ressources des Mourides pour poser 50 km de chemin de fer en un temps record.
*   **La victoire sur l''escroquerie** : Il déjoua avec fermeté les manœuvres d''entrepreneurs malhonnêtes.

Sous son impulsion, Touba devint une métropole avec le premier forage à Ndame et de nombreux villages agricoles (Taïf, Bayla, Naïdé), érigeant le travail productif au rang de sacerdoce (*Ligéey*).

### Un modèle de sagesse et de générosité

Détourné des mondanités, "Amdy" était un travailleur infatigable. Sa sagesse s''étendait au-delà de la confrérie, entretenant des liens étroits avec toutes les familles religieuses. Il fit preuve d''une magnanimité extraordinaire en offrant 500 000 francs pour soutenir la monnaie française en crise.

### Un héritage éternel

Lorsqu''il s''éteignit le **13 juillet 1945**, il laissait une œuvre colossale : les fondations de la Grande Mosquée étaient achevées et le premier **Magal de Touba** (instauré dès 1928) était devenu une tradition indestructible.

> **Le Saviez-vous ?**
> Il a reçu la **Médaille du Mérite Agricole** pour avoir fait du Baol le premier producteur d''arachide du Sénégal.',
  2,
  false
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
  true
);

-- ============================================
-- ARTICLES
-- ============================================
INSERT INTO articles (title, slug, excerpt, content, cover_image, category_id, author, is_published, is_featured, published_at) VALUES
-- Articles Actualités
(
  'Le Grand Magal de Touba 2024 : Des millions de pelerins attendus',
  'grand-magal-touba-2024',
  'La communaute mouride se prepare pour le Grand Magal de Touba, evenement religieux majeur commemorant le depart en exil de Cheikh Ahmadou Bamba.',
  '# Le Grand Magal de Touba 2024

Le Grand Magal de Touba, l''un des plus grands rassemblements religieux d''Afrique, se tiendra cette annee avec des millions de pelerins attendus.

## Preparations en cours

Les autorites de Touba et le gouvernement senegalais travaillent de concert pour assurer le bon deroulement de cet evenement majeur :

- Renforcement des infrastructures sanitaires
- Amelioration des voies d''acces
- Dispositif de securite renforce
- Approvisionnement en eau et electricite

## Signification spirituelle

Le Magal commemore le depart en exil de Cheikh Ahmadou Bamba au Gabon en 1895. Cet evenement marquant de l''histoire mouride est celebre chaque annee le 18 Safar du calendrier islamique.

## Comment participer

Les fideles sont invites a :
- Reciter les Khassidas
- Participer aux ceremonies religieuses
- Visiter la Grande Mosquee
- Faire preuve de solidarite et de generosite',
  '/images/articles/magal-touba.jpg',
  (SELECT id FROM categories WHERE slug = 'actualites'),
  'Redaction Mouridisme.SN',
  true,
  true,
  NOW() - INTERVAL '1 day'
),
(
  'Inauguration d''une nouvelle bibliotheque islamique a Touba',
  'inauguration-bibliotheque-touba',
  'Une nouvelle bibliotheque dediee aux ecrits de Cheikh Ahmadou Bamba et aux sciences islamiques vient d''etre inauguree a Touba.',
  '# Nouvelle bibliotheque islamique a Touba

Une bibliotheque moderne dediee a la preservation et la diffusion des ecrits de Cheikh Ahmadou Bamba a ete inauguree cette semaine.

## Un tresor de connaissances

La bibliotheque abrite :
- Plus de 10 000 manuscrits
- Des copies originales de Khassidas
- Des ouvrages sur les sciences islamiques
- Des archives historiques du Mouridisme

## Acces numerique

Un effort de numerisation est en cours pour rendre ces ressources accessibles en ligne a la diaspora mouride mondiale.

## Horaires d''ouverture

La bibliotheque est ouverte tous les jours de 8h a 18h, sauf le vendredi ou elle ferme pour la priere.',
  '/images/articles/bibliotheque.jpg',
  (SELECT id FROM categories WHERE slug = 'actualites'),
  'Redaction Mouridisme.SN',
  true,
  false,
  NOW() - INTERVAL '3 days'
),
(
  'Conference internationale sur le Mouridisme a Dakar',
  'conference-internationale-mouridisme-dakar',
  'Des chercheurs et theologiens du monde entier se reunissent a Dakar pour une conference sur l''heritage spirituel du Mouridisme.',
  '# Conference internationale sur le Mouridisme

Dakar accueille cette semaine une conference internationale reunissant chercheurs, theologiens et dignitaires religieux autour de l''heritage du Mouridisme.

## Themes abordes

- L''impact du Mouridisme sur la societe senegalaise
- Les enseignements de Cheikh Ahmadou Bamba face aux defis modernes
- La diaspora mouride et son role dans la diffusion de l''Islam
- Preservation du patrimoine spirituel

## Intervenants de marque

Des universitaires de renom venus d''Europe, d''Amerique et du Moyen-Orient participent a cet evenement academique majeur.',
  '/images/articles/conference.jpg',
  (SELECT id FROM categories WHERE slug = 'actualites'),
  'Redaction Mouridisme.SN',
  true,
  false,
  NOW() - INTERVAL '5 days'
),
-- Articles Enseignements supplementaires
(
  'La patience (Sabr) dans les ecrits de Cheikh Ahmadou Bamba',
  'patience-sabr-cheikh-ahmadou-bamba',
  'Explorez le concept de patience (Sabr) tel qu''enseigne par Cheikh Ahmadou Bamba, pilier de la spiritualite mouride.',
  '# La patience (Sabr) dans les enseignements de Cheikh Ahmadou Bamba

La patience, ou Sabr en arabe, occupe une place centrale dans les enseignements de Cheikh Ahmadou Bamba.

## Definition du Sabr

Le Sabr n''est pas une resignation passive mais une endurance active face aux epreuves de la vie, accompagnee d''une confiance totale en Allah.

## Les trois formes de patience

Cheikh Ahmadou Bamba enseigne trois niveaux :

1. **Patience face aux epreuves** - Accepter les difficultes avec serenite
2. **Patience dans l''obeissance** - Perseverer dans les actes d''adoration
3. **Patience contre les peches** - Resister aux tentations

## L''exemple du fondateur

Cheikh Ahmadou Bamba a lui-meme incarne cette vertu durant ses exils au Gabon et en Mauritanie, transformant chaque epreuve en opportunite spirituelle.

## Versets et Khassidas

Ses poemes regorgent de references a la patience, notamment dans Massalik al-Jinan ou il ecrit sur l''importance de rester ferme dans la foi.',
  '/images/articles/patience-sabr.jpg',
  (SELECT id FROM categories WHERE slug = 'enseignements'),
  'Cheikh Ahmadou Bamba',
  true,
  false,
  NOW() - INTERVAL '2 days'
),
(
  'L''education dans la voie mouride : Former les ames',
  'education-voie-mouride',
  'L''importance de l''education et de la quete du savoir dans les enseignements du Mouridisme.',
  '# L''education dans la voie mouride

Cheikh Ahmadou Bamba accordait une importance capitale a l''education et a la quete du savoir.

## Le savoir comme pilier

> "Cherchez le savoir du berceau jusqu''a la tombe"

Cette injonction prophetique est au coeur de l''enseignement mouride.

## Les daaras

Les ecoles coraniques (daaras) mourides perpetuent cette tradition en formant des generations de disciples aux sciences islamiques.

## Sciences profanes et religieuses

Le Mouridisme encourage l''acquisition de tous les savoirs utiles a la communaute, qu''ils soient religieux ou profanes.

## L''education des femmes

Cheikh Ahmadou Bamba a egalement insiste sur l''education des femmes, leur permettant d''acceder aux sciences religieuses.',
  '/images/articles/education.jpg',
  (SELECT id FROM categories WHERE slug = 'enseignements'),
  'Cheikh Ahmadou Bamba',
  true,
  false,
  NOW() - INTERVAL '4 days'
),
-- Articles Histoire et Spiritualite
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
  '/images/articles/touba-mosquee.jpg',
  (SELECT id FROM categories WHERE slug = 'histoire'),
  'Redaction Mouridisme.SN',
  true,
  true,
  NOW() - INTERVAL '6 days'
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
  '/images/articles/khassidas.jpg',
  (SELECT id FROM categories WHERE slug = 'spiritualite'),
  'Redaction Mouridisme.SN',
  true,
  true,
  NOW() - INTERVAL '7 days'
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
  '/images/articles/ligeey.jpeg',
  (SELECT id FROM categories WHERE slug = 'enseignements'),
  'Cheikh Ahmadou Bamba',
  true,
  true,
  NOW() - INTERVAL '8 days'
);

-- ============================================
-- ARTICLE TAGS
-- ============================================
INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'histoire-de-touba-ville-sainte' AND t.slug IN ('touba', 'cheikh-ahmadou-bamba', 'histoire');

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'khassidas-tresors-poetiques' AND t.slug IN ('khassida', 'cheikh-ahmadou-bamba', 'spiritualite');

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'ligeey-travail-comme-adoration' AND t.slug IN ('enseignement', 'cheikh-ahmadou-bamba');

-- Tags pour articles Actualites
INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'grand-magal-touba-2024' AND t.slug IN ('magal', 'touba', 'cheikh-ahmadou-bamba');

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'inauguration-bibliotheque-touba' AND t.slug IN ('touba', 'histoire');

-- Tags pour articles Enseignements supplementaires
INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'patience-sabr-cheikh-ahmadou-bamba' AND t.slug IN ('enseignement', 'cheikh-ahmadou-bamba', 'spiritualite');

INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id FROM articles a, tags t
WHERE a.slug = 'education-voie-mouride' AND t.slug IN ('enseignement', 'cheikh-ahmadou-bamba');

-- ============================================
-- EVENTS (AGENDA MOURIDE)
-- ============================================
INSERT INTO events (title, slug, description, event_type, hijri_date, event_date, location, is_featured, is_recurring, is_published) VALUES
(
  'Kazu Rajab',
  'kazu-rajab-2026',
  'Celebration de la naissance de Serigne Fallou Mbacke, deuxieme Khalife General des Mourides.',
  'Celebration',
  '27 Rajab 1447',
  '2026-02-15',
  'Touba, Senegal',
  true,
  true,
  true
),
(
  'Magal de Darou Khoudoss',
  'magal-darou-khoudoss-2026',
  'Commemoration liee a l''histoire spirituelle de Cheikh Ahmadou Bamba a Darou Khoudoss.',
  'Magal',
  'Shawwal 1447',
  '2026-03-20',
  'Darou Khoudoss, Senegal',
  true,
  true,
  true
),
(
  'Grand Magal de Touba',
  'grand-magal-touba-2026',
  'Commemoration du depart en exil de Cheikh Ahmadou Bamba au Gabon en 1895. Le plus grand rassemblement religieux du Senegal.',
  'Magal',
  '18 Safar 1448',
  '2026-08-12',
  'Touba, Senegal',
  true,
  true,
  true
),
(
  'Magal de Porokhane',
  'magal-porokhane-2026',
  'Celebration de la vie et de l''heritage spirituel de Sokhna Mame Diarra Bousso, mere de Cheikh Ahmadou Bamba.',
  'Magal',
  'Rabi al-Thani 1448',
  '2026-10-05',
  'Porokhane, Senegal',
  true,
  true,
  true
);

-- ============================================
-- KHASSIDAS POPULAIRES
-- ============================================

INSERT INTO khassidas (title, slug, author, description, category, pdf_url, language, is_featured, order_index) VALUES
(
  'As-Sindidi',
  'as-sindidi',
  'Cheikh Ahmadou Bamba',
  'Une des khassidas les plus celebres de Serigne Touba celebrant le Prophete Muhammad (PSL).',
  'Eloges du Prophete',
  'https://khassidapdf.com/khassida-pdf/AS_SINDIDI.pdf',
  'Arabe',
  true,
  1
),
(
  'Mawahibou Nafih',
  'mawahibou-nafih',
  'Cheikh Ahmadou Bamba',
  'Khassida sur les dons divins et les graces spirituelles benefiques.',
  'Spiritualite',
  'https://khassidapdf.com/khassida-pdf/Mawahibou-Nafih.pdf',
  'Arabe',
  true,
  2
),
(
  'Matlabu Shiffah',
  'matlabu-shiffah',
  'Cheikh Ahmadou Bamba',
  'Khassida sur la recherche de la guerison et de l''intercession du Prophete.',
  'Invocations',
  'https://khassidapdf.com/khassida-pdf/Matlabu_shiffah.pdf',
  'Arabe',
  true,
  3
),
(
  'Jazbul Qulub',
  'jazbul-qulub',
  'Cheikh Ahmadou Bamba',
  'L''Attirance des Coeurs vers le service du Prophete (PSL). Un poeme majeur sur l''amour du Prophete.',
  'Amour du Prophete',
  'https://khassidapdf.com/khassida-pdf/jazbu_qulub.pdf',
  'Arabe',
  true,
  4
);

-- ============================================
-- BIBLIOTHEQUE
-- ============================================
INSERT INTO bibliotheque (title, slug, author, description, type, language, is_published) VALUES
(
  'Masalik al-Jinan',
  'masalik-al-jinan',
  'Cheikh Ahmadou Bamba',
  'Les Itinéraires du Paradis - Un guide spirituel majeur écrit par Cheikh Ahmadou Bamba traitant du cheminement vers Dieu.',
  'livre',
  'Arabe',
  true
),
(
  'Jazbul Qulub',
  'jazbul-qulub',
  'Cheikh Ahmadou Bamba',
  'L''Attraction des Cœurs - Célèbre poème de louange au Prophète Muhammad (PSL), récité lors des cérémonies religieuses.',
  'livre',
  'Arabe',
  true
),
(
  'Introduction au Mouridisme',
  'introduction-mouridisme',
  'Communauté Mouride',
  'Guide d''introduction aux enseignements et à l''histoire de la confrérie mouride pour les nouveaux venus.',
  'pdf',
  'Français',
  true
);
