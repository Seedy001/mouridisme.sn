# 🚀 Guide Complet de Déploiement — mouridisme.info

## Architecture Cible

```
┌─────────────────────────────────────────────────────────────┐
│                        UTILISATEURS                         │
│                    (mouridisme.info)                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                   AWS AMPLIFY                                │
│          (Hébergement Next.js + SSR)                         │
│          ~3-5$/mois après Free Tier                          │
│          Auto-deploy sur git push                            │
└──────────┬───────────────────────┬───────────────────────────┘
           │                       │
           ▼                       ▼
┌─────────────────────┐  ┌─────────────────────────────────────┐
│   SUPABASE (FREE)   │  │      AWS S3 + CLOUDFRONT            │
│                     │  │                                     │
│ • PostgreSQL        │  │ • PDFs (khassidas, livres)          │
│ • Auth              │  │ • Images                            │
│ • API REST          │  │ • Fichiers téléchargeables          │
│ • RLS Policies      │  │                                     │
│                     │  │ CDN : cdn.mouridisme.info             │
│ 0$/mois             │  │ ~1$/mois                            │
└─────────────────────┘  └─────────────────────────────────────┘

        YouTube (vidéos embeddées — 0$)
```

**Coût total estimé : ~50-70$/an**

---

## PARTIE 1 : Préparer le Projet

### 1.1 Vérifier le build local

```bash
cd mouridisme-sn
npm run build
```

> Si le build échoue, corriger les erreurs avant de continuer.

### 1.2 Créer le fichier `amplify.yml` à la racine du projet

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

> Commit et push ce fichier sur GitHub avant le déploiement.

### 1.3 Préparer les variables d'environnement

Note les valeurs suivantes (tu en auras besoin) :

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
NEXT_PUBLIC_S3_BUCKET_URL=https://cdn.mouridisme.info  (à configurer plus tard)
```

---

## PARTIE 2 : Configurer AWS S3 (Stockage Fichiers)

### 2.1 Créer un Bucket S3

1. Aller sur **AWS Console** → **S3** → **Create bucket**
2. Configuration :
   - **Bucket name** : `mouridisme-sn-media`
   - **Region** : `eu-west-3` (Paris) — le plus proche du Sénégal en Europe
   - **Object Ownership** : ACLs disabled
   - **Block Public Access** : **Décocher** "Block all public access" (on va servir les fichiers publiquement via CloudFront)
   - Cocher la case de confirmation
3. Cliquer **Create bucket**

### 2.2 Politique du Bucket (Bucket Policy)

Aller dans le bucket → **Permissions** → **Bucket Policy** → coller :

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::mouridisme-sn-media/*"
    }
  ]
}
```

### 2.3 Organiser les dossiers dans S3

Créer cette structure dans le bucket :

```
mouridisme-sn-media/
├── images/
│   ├── khalifes/          # Photos des khalifes
│   ├── articles/          # Images des articles
│   ├── events/            # Images des événements
│   └── general/           # Autres images
├── khassidas/
│   └── pdf/               # PDFs des khassidas
├── bibliotheque/
│   └── pdf/               # Livres et documents
└── media/
    └── misc/              # Autres fichiers
```

### 2.4 Configurer CORS sur le Bucket

Aller dans **Permissions** → **CORS configuration** :

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedOrigins": [
      "https://mouridisme.info",
      "https://www.mouridisme.info",
      "http://localhost:3000"
    ],
    "ExposeHeaders": [],
    "MaxAgeSeconds": 3600
  }
]
```

---

## PARTIE 3 : Configurer CloudFront (CDN)

CloudFront va distribuer tes fichiers S3 rapidement partout dans le monde et te donne **100 GB de transfert gratuit/mois à vie**.

### 3.1 Créer une Distribution CloudFront

1. Aller sur **AWS Console** → **CloudFront** → **Create distribution**
2. Configuration :
   - **Origin domain** : Sélectionner ton bucket `mouridisme-sn-media.s3.eu-west-3.amazonaws.com`
   - **Origin access** : Public
   - **Viewer protocol policy** : Redirect HTTP to HTTPS
   - **Cache policy** : `CachingOptimized`
   - **Price class** : Use only North America and Europe (moins cher, suffisant)
   - **Alternate domain name (CNAME)** : `cdn.mouridisme.info`
   - **SSL Certificate** : Request a new certificate pour `cdn.mouridisme.info`
3. Cliquer **Create distribution**

### 3.2 Configurer le DNS

Chez ton registrar de domaine, ajouter un enregistrement CNAME :

```
cdn.mouridisme.info → dxxxxxxxx.cloudfront.net
```

### 3.3 Tester

Après propagation DNS (~10 min), tes fichiers seront accessibles via :

```
https://cdn.mouridisme.info/images/khalifes/photo.jpg
https://cdn.mouridisme.info/khassidas/pdf/khassida-1.pdf
```

---

## PARTIE 4 : Mettre à Jour le Code Next.js

### 4.1 Créer une constante pour l'URL CDN

Modifier `src/lib/constants.ts` :

```typescript
// URL du CDN pour les fichiers statiques (images, PDFs)
export const CDN_URL = process.env.NEXT_PUBLIC_S3_BUCKET_URL || 'https://cdn.mouridisme.info';

// Helper pour construire les URLs des fichiers
export const getMediaUrl = (path: string) => `${CDN_URL}/${path}`;

// Exemples d'utilisation :
// getMediaUrl('images/khalifes/cheikh-ahmadou-bamba.jpg')
// getMediaUrl('khassidas/pdf/midadi.pdf')
// getMediaUrl('bibliotheque/pdf/livre-1.pdf')
```

### 4.2 Mettre à jour next.config.ts pour les images distantes

```typescript
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.mouridisme.info',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
```

### 4.3 Utilisation dans les composants

```tsx
import { getMediaUrl } from '@/lib/constants';
import Image from 'next/image';

// Pour les images
<Image
  src={getMediaUrl('images/khalifes/cheikh-ahmadou-bamba.jpg')}
  alt="Cheikh Ahmadou Bamba"
  width={400}
  height={300}
/>

// Pour les PDFs (lien de téléchargement)
<a href={getMediaUrl('khassidas/pdf/midadi.pdf')} download>
  Télécharger le Khassida
</a>

// Pour les vidéos YouTube (pas de changement)
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  allowFullScreen
/>
```

---

## PARTIE 5 : Déployer sur AWS Amplify

### 5.1 Créer l'application Amplify

1. Aller sur **AWS Console** → **AWS Amplify** → **Create new app**
2. Choisir **GitHub** comme source
3. Autoriser AWS à accéder à ton compte GitHub
4. Sélectionner le repo **Seedy001/mouridisme.info**
5. Sélectionner la branche **main**

### 5.2 Configurer le Build

Amplify devrait détecter Next.js automatiquement. Vérifie que le build settings correspond au fichier `amplify.yml` créé en Partie 1.

### 5.3 Ajouter les Variables d'Environnement

Dans Amplify → **Environment variables** → ajouter :

| Variable | Valeur |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOi...` |
| `NEXT_PUBLIC_S3_BUCKET_URL` | `https://cdn.mouridisme.info` |

### 5.4 Lancer le déploiement

Cliquer **Save and deploy**. Le premier build prend généralement 3-5 minutes.

Tu obtiendras une URL temporaire :
```
https://main.xxxxxxxxxx.amplifyapp.com
```

### 5.5 Vérifier le déploiement

- [ ] La page d'accueil se charge
- [ ] Le mode sombre/clair fonctionne
- [ ] Les données Supabase s'affichent (khalifes, articles...)
- [ ] Les images du CDN se chargent
- [ ] Les PDFs sont téléchargeables
- [ ] Le formulaire de contact fonctionne
- [ ] La navigation entre pages est fluide

---

## PARTIE 6 : Domaine Personnalisé (mouridisme.info)

### 6.1 Ajouter le domaine dans Amplify

1. Amplify → **Domain management** → **Add domain**
2. Entrer : `mouridisme.info`
3. Configurer les sous-domaines :
   - `mouridisme.info` → branche `main`
   - `www.mouridisme.info` → redirect vers `mouridisme.info`

### 6.2 Configurer les DNS chez ton registrar

Amplify te donnera des enregistrements DNS à ajouter. Typiquement :

```
# Pour le domaine principal
Type: CNAME
Name: _xxxxxxxxxx.mouridisme.info
Value: _yyyyyyyyyy.acm-validations.aws

# Pour le site
Type: CNAME
Name: mouridisme.info (ou @)
Value: dxxxxxxxxxx.cloudfront.net

# Pour www
Type: CNAME
Name: www
Value: dxxxxxxxxxx.cloudfront.net
```

> ⚠️ Les valeurs exactes seront fournies par Amplify. Le certificat SSL est généré automatiquement.

### 6.3 Récapitulatif DNS complet

```
# Site principal (Amplify)
mouridisme.info      → CNAME → Amplify CloudFront
www.mouridisme.info   → CNAME → Amplify CloudFront (redirect)

# CDN fichiers (S3 + CloudFront)
cdn.mouridisme.info   → CNAME → CloudFront distribution

# Validation SSL
_xxxxx.mouridisme.info → CNAME → AWS ACM validation
```

---

## PARTIE 7 : Supabase — Optimisations

### 7.1 Migrer les fichiers de Supabase Storage vers S3

Si tu as déjà des fichiers dans Supabase Storage, les migrer vers S3 :

```bash
# Télécharger depuis Supabase
# (via le dashboard Supabase ou l'API)

# Uploader vers S3 via AWS CLI
aws s3 cp ./fichiers-locaux/ s3://mouridisme-sn-media/ --recursive
```

### 7.2 Mettre à jour les URLs en base

Mettre à jour les URLs des fichiers dans Supabase pour pointer vers le CDN :

```sql
-- Exemple : mettre à jour les URLs des images de khalifes
UPDATE khalifes
SET image_url = REPLACE(
  image_url,
  'https://xxxxxx.supabase.co/storage/v1/object/public/media/',
  'https://cdn.mouridisme.info/'
);

-- Même chose pour les khassidas
UPDATE khassidas
SET pdf_url = REPLACE(
  pdf_url,
  'https://xxxxxx.supabase.co/storage/v1/object/public/media/',
  'https://cdn.mouridisme.info/khassidas/pdf/'
);
```

### 7.3 Garder Supabase Free Tier actif

⚠️ **Important** : Les projets Supabase gratuits sont **pausés après 7 jours d'inactivité**.

Solutions :
1. **Ton site génère du trafic** → les requêtes API gardent le projet actif automatiquement
2. **Cron job de secours** — ajouter une API route dans Next.js qui ping Supabase :

```typescript
// src/app/api/keepalive/route.ts
import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { count } = await supabase
    .from('articles')
    .select('*', { count: 'exact', head: true });

  return NextResponse.json({ status: 'alive', articles: count });
}
```

Puis configurer un cron gratuit (ex: **cron-job.org**) pour appeler `https://mouridisme.info/api/keepalive` toutes les 48h.

---

## PARTIE 8 : CI/CD Automatique

### 8.1 Déploiement automatique (déjà configuré)

Avec Amplify + GitHub, chaque `git push` sur `main` déclenche un redéploiement automatique.

```bash
# Workflow quotidien :
git add .
git commit -m "Ajout nouvel article"
git push origin main
# → Amplify redéploie automatiquement en ~3-5 min
```

### 8.2 Upload de fichiers vers S3 via AWS CLI

```bash
# Installer AWS CLI
pip install awscli

# Configurer les credentials
aws configure
# → Access Key ID
# → Secret Access Key
# → Region: eu-west-3

# Uploader un nouveau PDF
aws s3 cp nouveau-khassida.pdf s3://mouridisme-sn-media/khassidas/pdf/

# Uploader un dossier d'images
aws s3 cp ./nouvelles-images/ s3://mouridisme-sn-media/images/articles/ --recursive

# Lister les fichiers
aws s3 ls s3://mouridisme-sn-media/khassidas/pdf/
```

---

## PARTIE 9 : Monitoring et Limites

### 9.1 Limites Free Tier à surveiller

| Service | Ressource | Limite | Alerte recommandée |
|---|---|---|---|
| **Amplify** | Build minutes | 1 000/mois | 800 minutes |
| **Amplify** | Données servies | 5 GB/mois | 4 GB |
| **Amplify** | SSR requests | 500 000/mois | 400 000 |
| **S3** | Stockage | 5 GB (12 mois) | 4 GB |
| **S3** | Requêtes GET | 20 000/mois | 15 000 |
| **CloudFront** | Transfert | 1 TB/mois (gratuit à vie) | — |
| **Supabase** | Base de données | 500 MB | 400 MB |
| **Supabase** | Bande passante | 2 GB/mois | — |

### 9.2 Configurer les alertes AWS

1. Aller sur **AWS Console** → **Billing** → **Budgets**
2. Créer un budget :
   - **Budget amount** : 5$ (par sécurité)
   - **Alert threshold** : 80% (tu seras alerté à 4$)
   - **Email** : ton email

> ⚠️ **Très important** : cette alerte te protège de factures surprises.

---

## PARTIE 10 : Checklist Finale

### Avant le lancement

- [ ] `npm run build` passe sans erreurs
- [ ] Fichier `amplify.yml` commité dans le repo
- [ ] Variables d'environnement configurées dans Amplify
- [ ] Bucket S3 créé avec la bonne politique
- [ ] CloudFront distribution créée et active
- [ ] Fichiers (images, PDFs) uploadés sur S3
- [ ] URLs en base Supabase pointent vers le CDN
- [ ] Code Next.js utilise `getMediaUrl()` pour les fichiers

### Après le déploiement

- [ ] Site accessible via l'URL Amplify temporaire
- [ ] Toutes les pages fonctionnent
- [ ] Images et PDFs se chargent depuis le CDN
- [ ] Formulaire de contact envoie les données à Supabase
- [ ] Mode sombre/clair fonctionne
- [ ] Site responsive (tester mobile)
- [ ] Domaine `mouridisme.info` configuré
- [ ] SSL actif (HTTPS)
- [ ] Alerte budget AWS configurée
- [ ] Cron keepalive Supabase configuré

### Coûts mensuels estimés après Free Tier

| Service | Coût estimé |
|---|---|
| AWS Amplify | ~3-5$ |
| AWS S3 | ~0.50$ |
| AWS CloudFront | 0$ (100 GB gratuit à vie) |
| Supabase | 0$ (Free Tier, pas de limite de temps) |
| Domaine mouridisme.info | ~10-15$/an |
| **Total mensuel** | **~4-6$/mois** |
| **Total annuel** | **~50-70$/an + domaine** |

---

## Commandes Rapides de Référence

```bash
# Développement local
npm run dev                                    # Lancer en local

# Déployer (automatique via git push)
git add . && git commit -m "update" && git push

# Upload fichiers vers S3
aws s3 cp fichier.pdf s3://mouridisme-sn-media/khassidas/pdf/
aws s3 sync ./images/ s3://mouridisme-sn-media/images/ --delete

# Vérifier le bucket S3
aws s3 ls s3://mouridisme-sn-media/ --recursive --human-readable

# Invalider le cache CloudFront (si fichier mis à jour)
aws cloudfront create-invalidation \
  --distribution-id EXXXXXXXX \
  --paths "/images/*"
```

---

*Guide créé pour le projet mouridisme.info — Sidy Moustapha*
*Architecture : AWS Amplify + Supabase Free + AWS S3/CloudFront*
