# Mouridisme.SN

Portail officiel dédié au Mouridisme, une confrérie islamique fondée par Cheikh Ahmadou Bamba Mbacké. Ce site offre une ressource complète pour découvrir l'histoire, les enseignements, la spiritualité et la culture de la confrérie mouride au Sénégal.

## Technologies

- **Framework** : Next.js 16 (App Router)
- **UI** : React 19, Tailwind CSS 4, shadcn/ui, Framer Motion
- **Base de données** : Supabase (PostgreSQL)
- **Formulaires** : React Hook Form + Zod
- **État serveur** : TanStack React Query
- **Langages** : TypeScript, CSS

## Prérequis

- Node.js 18.17 ou supérieur
- npm, yarn ou pnpm
- Un compte [Supabase](https://supabase.com)

## Installation

1. **Cloner le repository**

```bash
git clone https://github.com/votre-username/mouridisme-sn.git
cd mouridisme-sn
```

2. **Installer les dépendances**

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Configurer les variables d'environnement**

Créer un fichier `.env.local` à la racine du projet :

```env
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anon_supabase
```

4. **Configurer la base de données Supabase**

Exécuter les scripts SQL dans l'ordre suivant via l'éditeur SQL de Supabase :

```bash
# 1. Créer le schéma
supabase/schema.sql

# 2. Configurer les politiques de sécurité (RLS)
supabase/policies.sql

# 3. Insérer les données initiales
supabase/seed.sql
```

5. **Lancer le serveur de développement**

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run start` | Lance le serveur de production |
| `npm run lint` | Vérifie le code avec ESLint |

## Structure du projet

```
mouridisme-sn/
├── src/
│   ├── app/                    # Routes Next.js (App Router)
│   │   ├── api/                # Routes API
│   │   ├── layout.tsx          # Layout racine
│   │   ├── page.tsx            # Page d'accueil
│   │   └── globals.css         # Styles globaux
│   ├── components/
│   │   ├── home/               # Composants de la page d'accueil
│   │   ├── layout/             # Header et Footer
│   │   ├── ui/                 # Composants UI (shadcn/ui)
│   │   └── shared/             # Providers globaux
│   ├── hooks/                  # Hooks React personnalisés
│   ├── lib/
│   │   ├── supabase/           # Configuration Supabase
│   │   ├── constants.ts        # Constantes et navigation
│   │   └── utils.ts            # Fonctions utilitaires
│   ├── services/               # Services d'accès aux données
│   ├── types/                  # Types TypeScript
│   └── validations/            # Schémas de validation Zod
├── supabase/
│   ├── schema.sql              # Schéma de la base de données
│   ├── seed.sql                # Données initiales
│   └── policies.sql            # Politiques de sécurité RLS
├── public/
│   └── images/                 # Images statiques
└── package.json
```

## Fonctionnalités

### Pages publiques

- **Accueil** - Présentation du mouridisme avec les sections Hero, Khalifes, Articles, Khassidas et Événements
- **Khalifes** (`/khalifes`) - Histoire et biographies des guides spirituels
- **Articles** (`/articles`) - Blog avec catégories, recherche et pagination
- **Khassidas** (`/khassidas`) - Poèmes et hymnes islamiques avec support PDF et audio
- **Bibliothèque** (`/bibliotheque`) - Livres, PDF et interprétations téléchargeables
- **Calendrier** (`/calendrier`) - Calendrier Hégirien avec conversion de dates et compte à rebours des événements mourides
- **À propos** (`/a-propos`) - Présentation de la confrérie
- **Contact** (`/contact`) - Formulaire de contact

### Fonctionnalités techniques

- Mode sombre/clair
- Design responsive (mobile-first)
- Compteur de vues pour les articles
- Suivi des téléchargements pour la bibliothèque
- Validation des formulaires côté client
- Gestion d'état serveur avec React Query
- Animations fluides avec Framer Motion
- **Calculs de dates Hégiriennes** basés sur `Intl.DateTimeFormat` (Umm al-Qura)
- **Gestionnaire d'événements dynamique** avec compte à rebours en temps réel

## Base de données

### Tables principales

| Table | Description |
|-------|-------------|
| `khalifes` | Guides spirituels et successeurs |
| `articles` | Articles et actualités |
| `categories` | Catégories d'articles |
| `tags` | Tags pour les articles |
| `khassidas` | Poèmes et hymnes islamiques |
| `events` | Événements et célébrations |
| `bibliotheque` | Livres et documents |
| `contacts` | Messages du formulaire de contact |
| `media` | Fichiers médias uploadés |

## Services

Les services (`src/services/`) fournissent l'accès aux données :

- `articles.service.ts` - CRUD articles avec pagination et filtres
- `khalifes.service.ts` - Gestion des khalifes
- `khassidas.service.ts` - Gestion des khassidas
- `events.service.ts` - Gestion des événements
- `bibliotheque.service.ts` - Gestion de la bibliothèque
- `categories.service.ts` - Catégories et tags
- `contact.service.ts` - Soumission et gestion des contacts
- `media.service.ts` - Upload et gestion des fichiers

## Hooks personnalisés

Les hooks (`src/hooks/`) utilisent React Query :

- `useArticles` - Requêtes et mutations pour les articles
- `useKhalifes` - Requêtes et mutations pour les khalifes
- `useKhassidas` - Requêtes et mutations pour les khassidas
- `useEvents` - Requêtes et mutations pour les événements
- `useCategories` - Requêtes pour catégories et tags
- `useAuth` - Contexte d'authentification

## Thème et couleurs

Le design utilise une palette inspirée de l'Afrique et de l'Islam :

| Couleur | Code | Usage |
|---------|------|-------|
| Mouride Green | `#0D5C4C` | Couleur principale |
| Mouride Teal | `#14B8A6` | Accents |
| Mouride Gold | `#C9A227` | Éléments dorés |
| Mouride Sand | `#D4A574` | Tons terre |
| Mouride Cream | `#F5F0E8` | Arrière-plans clairs |

## Polices

- **Outfit** - Police sans-serif principale
- **Amiri** - Police serif pour le contenu arabe/spirituel

## Déploiement

### Vercel (recommandé)

1. Connecter le repository à [Vercel](https://vercel.com)
2. Configurer les variables d'environnement
3. Déployer

### Autres plateformes

```bash
npm run build
npm run start
```

## Configuration Supabase

### Storage

Créer un bucket `media` pour les fichiers uploadés avec les permissions appropriées.

### Row Level Security (RLS)

Les politiques RLS sont définies dans `supabase/policies.sql` pour sécuriser l'accès aux données :

- Lecture publique pour le contenu publié
- Écriture restreinte aux utilisateurs authentifiés (admin)

## Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push sur la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## Contact

Pour toute question ou suggestion, utilisez le formulaire de contact sur le site ou ouvrez une issue sur GitHub.

---

Développé avec amour pour la communauté mouride.
