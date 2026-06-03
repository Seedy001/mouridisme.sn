# 🚀 Guide Complet de Déploiement — mouridisme.sn

Ce guide vous accompagne pas à pas pour déployer le portail **Mouridisme.SN** en utilisant les services les plus performants, sécurisés et économiques.

---

## 📐 Architecture Cible

```
┌─────────────────────────────────────────────────────────────┐
│                        UTILISATEURS                         │
│                    (https://mouridisme.sn)                  │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                    VERCEL (HÉBERGEMENT)                      │
│            (Next.js SSR + CDN Edge mondial)                  │
│            • Hébergement gratuit (Hobby Plan)                │
│            • SSL automatique & Protection DDoS               │
│            • Déploiement automatique sur git push            │
└──────────┬───────────────────────┬───────────────────────────┘
           │                       │
           ▼                       ▼
┌─────────────────────┐  ┌─────────────────────────────────────┐
│   SUPABASE (FREE)   │  │           CLOUDFLARE R2             │
│                     │  │        (Stockage Médias)            │
│ • Base de données   │  │ • PDFs (khassidas, livres)          │
│ • Authentification  │  │ • Images & Photos                   │
│ • API REST + RLS    │  │ • 10 Go de stockage gratuit à vie   │
│                     │  │ • ZÉRO frais de bande passante      │
│ 0$/mois             │  │ 0$/mois (puis 0.015$/Go)            │
└─────────────────────┘  └─────────────────────────────────────┘
```

**Coût total estimé : ~10-15$/an (uniquement le coût d'achat du nom de domaine chez OVHcloud)**. Tout le reste tourne sur les offres gratuites à vie (Free Tier).

---

## PARTIE 1 : Déploiement de l'Application sur Vercel

Vercel est la plateforme officielle des créateurs de Next.js. C'est l'hébergement le plus rapide, le plus sécurisé et le plus optimisé pour le référencement (SEO).

### 1.1 Connecter votre Projet à Vercel
1. Rendez-vous sur [Vercel](https://vercel.com) et créez un compte gratuit (si ce n'est pas déjà fait), idéalement en vous connectant avec votre compte **GitHub**.
2. Cliquez sur **Add New...** → **Project**.
3. Importez votre dépôt GitHub correspondant au projet `mouridisme.sn`.

### 1.2 Configurer les Variables d'Environnement
Dans la section **Environment Variables** lors de la configuration du projet sur Vercel, ajoutez les clés suivantes :

| Clé | Valeur | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` | URL de votre instance Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGci...` | Clé publique anonyme Supabase |
| `NEXT_PUBLIC_CDN_URL` | `https://cdn.mouridisme.sn` | URL de votre CDN médias (Cloudflare R2) |

> ⚠️ *Note : Si vous n'avez pas encore lié votre domaine personnalisé pour le CDN, vous pouvez temporairement utiliser l'URL publique fournie par Cloudflare (ex: `https://pub-xxxxxx.r2.dev`). Vous la remplacerez par `https://cdn.mouridisme.sn` une fois la Partie 3 complétée.*

### 1.3 Lancer le Déploiement
* Cliquez sur **Deploy**. Le build prend environ 2 à 3 minutes.
* Vercel vous attribue une URL temporaire sous le format `https://mouridisme-sn-xxxx.vercel.app`.

---

## PARTIE 2 : Configuration de Cloudflare R2 (Stockage Médias)

Vous avez créé le bucket `mouridismesn` sur Cloudflare. Voici comment le configurer pour qu'il serve publiquement vos fichiers.

### 2.1 Configurer le CORS (Autorisations d'accès)
Le CORS indique à Cloudflare que votre site Next.js (et votre environnement de développement local) ont le droit de charger des polices, images et fichiers depuis R2.

1. Allez sur votre console **Cloudflare** → **R2** → **mouridismesn**.
2. Cliquez sur l'onglet **Settings**.
3. Faites défiler jusqu'à **CORS Policy** et cliquez sur **Add CORS policy** (ou Edit).
4. Collez la configuration JSON suivante :
```json
[
  {
    "AllowedOrigins": [
      "https://mouridisme.sn",
      "https://www.mouridisme.sn",
      "http://localhost:3000"
    ],
    "AllowedMethods": [
      "GET",
      "HEAD"
    ],
    "AllowedHeaders": [
      "*"
    ],
    "MaxAgeSeconds": 3600
  }
]
```
5. Enregistrez.

### 2.2 Activer l'accès public et Domaine personnalisé
Pour que vos fichiers soient accessibles sur le web via des URLs simples :
1. Toujours dans l'onglet **Settings** de votre bucket R2, faites défiler jusqu'à **Public Access**.
2. Dans la section **Custom Domains**, cliquez sur **Connect Domain**.
3. Saisissez votre sous-domaine dédié aux médias : `cdn.mouridisme.sn` (ou `cdn.mouridisme.info`).
4. Suivez les instructions pour valider la configuration (voir Partie 3 pour l'ajout du DNS chez OVH).
5. *(Optionnel)* Vous pouvez également activer le **R2.dev Subdomain** en cliquant sur **Allow** pour avoir une adresse publique instantanée de développement.

---

## PARTIE 3 : Configuration du Domaine et DNS sur OVHcloud

Pour lier votre nom de domaine acheté chez OVHcloud à Vercel (pour le site) et à Cloudflare R2 (pour le CDN des médias).

### 3.1 Pointer le site principal (`mouridisme.sn`) vers Vercel
1. Connectez-vous à votre espace client **OVHcloud**.
2. Allez dans **Noms de domaine** → Cliquez sur `mouridisme.sn` → Onglet **Zone DNS**.
3. Ajoutez ou modifiez les enregistrements suivants :

```dns
# Pour rediriger le domaine racine (sans www) vers Vercel
Type : A
Sous-domaine : (laisser vide ou mettre @)
Cible : 76.76.21.21

# Pour rediriger le sous-domaine www vers Vercel
Type : CNAME
Sous-domaine : www
Cible : cname.vercel-dns.com.
```

4. Dans votre console **Vercel** → Allez dans votre projet → **Settings** → **Domains** :
   * Ajoutez `mouridisme.sn` et `www.mouridisme.sn`. Vercel configurera automatiquement le certificat SSL (HTTPS) une fois la propagation DNS effectuée (~10-30 min).

### 3.2 Pointer le CDN (`cdn.mouridisme.sn`) vers Cloudflare R2
Lors de l'étape de connexion de domaine personnalisé sur Cloudflare R2 (Partie 2.2), Cloudflare vous fournit une cible CNAME.
1. Dans la **Zone DNS** de votre domaine chez **OVHcloud**, cliquez sur **Ajouter un enregistrement**.
2. Configurez ainsi :
```dns
Type : CNAME
Sous-domaine : cdn
Cible : [Cible fournie par Cloudflare, ex: mouridismesn.07420e161b162c2ba3fb84c14eb2e668.r2.cloudflarestorage.com.]
```
*N'oubliez pas le point final `.` à la fin de la cible si l'interface d'OVH le requiert.*

---

## PARTIE 4 : Empêcher la mise en veille de Supabase (Keepalive)

Les projets Supabase gratuits se mettent en veille après 7 jours d'inactivité. Pour éviter cela, nous avons créé une API de Keepalive sur votre site à l'adresse : `https://mouridisme.sn/api/keepalive`.

1. Créez un compte gratuit sur un outil de planification de tâches comme **[cron-job.org](https://cron-job.org)**.
2. Créez un nouveau Cron Job :
   * **URL** : `https://mouridisme.sn/api/keepalive`
   * **Fréquence** : Toutes les 48 heures (tous les 2 jours).
3. L'outil appellera automatiquement cette adresse, ce qui effectuera une requête de base de données rapide et maintiendra votre instance Supabase active en permanence.

---

## PARTIE 5 : Guide d'organisation des fichiers dans Cloudflare R2

Pour que l'application retrouve les fichiers sans problème, vous devez respecter la structure suivante à la racine de votre bucket `mouridismesn` :

```
mouridismesn/ (racine du bucket)
├── images/
│   ├── khalifes/          # Ex: cheikh-ahmadou-bamba.jpg
│   ├── articles/          # Images illustrant les articles
│   ├── events/            # Images pour l'agenda
│   └── general/           # Logo, icônes, illustrations globales
├── khassidas/
│   └── pdf/               # Les fichiers PDF des Khassidas (ex: as-sindidi.pdf)
└── bibliotheque/
    └── pdf/               # Livres numériques et documents divers
```

### 💡 Utilisation pratique dans la Base de Données
Dans votre base Supabase, enregistrez les chemins d'accès sous forme **relative** (sans le domaine).
* Pour l'image d'un khalife : `images/khalifes/cheikh-ahmadou-bamba.jpg`
* Pour un PDF de khassida : `khassidas/pdf/as-sindidi.pdf`

L'application Next.js se chargera d'ajouter l'URL de votre CDN automatiquement. Si vous devez changer de fournisseur de stockage un jour, vous n'aurez qu'à modifier la variable `NEXT_PUBLIC_CDN_URL` sur Vercel !

---

## 🏁 Checklist de validation finale

- [ ] L'application compile sans erreur en local (`npm run build`).
- [ ] Le bucket R2 a la politique CORS correctement enregistrée.
- [ ] Le domaine personnalisé `cdn.mouridisme.sn` est relié et actif sur Cloudflare R2.
- [ ] Les DNS OVHcloud (A pour le domaine racine, CNAME pour `www` et `cdn`) sont propagés.
- [ ] Les variables d'environnement sont renseignées sur Vercel.
- [ ] Le cron de keepalive de Supabase est actif sur cron-job.org.
