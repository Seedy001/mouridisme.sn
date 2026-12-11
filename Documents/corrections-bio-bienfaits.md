# Corrections de la biographie de Cheikh Ahmadou Bamba

**Comparaison** : biographie actuelle du site (`khalifes.bio_full`, telle que définie dans `supabase/update_bamba_bio.sql`) **vs** le livre *Les Bienfaits de l'Éternel* (*Minanoul Bâqil Khadîm*) de Serigne Mouhammad al-Bachir Mbacké, trad. Khadim Mbacké, 2ᵉ éd. en ligne révisée par Akke Fall.

> **Sources**
> - Bio actuelle : `supabase/update_bamba_bio.sql` (champ `bio_full`, slug `cheikh-ahmadou-bamba`). *À vérifier : la base en ligne pourrait différer de ce fichier.*
> - Livre : `Documents/Serigne-Bachir-MBACKE-les-bienfaits-de-l-eternel.pdf` (947 p.). Les numéros renvoient à la **pagination du PDF** ; les citations ont été relues sur le texte d'origine.

---

## 0. ⚠️ MISE À JOUR — vérification de la bio réellement en ligne (base Supabase)

Après vérification directe dans la base de production (projet Supabase `rxfyagizwcgimoyndlca`, table `khalifes`, slug `cheikh-ahmadou-bamba`), **le champ `bio_full` en ligne ne correspond PAS au fichier `update_bamba_bio.sql`.**

- La bio en ligne fait **18 325 caractères** : c'est un texte beaucoup plus riche, documenté et sourcé (repères chronologiques, généalogie, exils datés, succession, œuvre écrite, historiens, et une section « Note sur les dates »).
- Le fichier `update_bamba_bio.sql` (sur lequel porte la section 1 ci-dessous) est donc **périmé / non déployé**. **La section 1 ne s'applique pas à la version en ligne.**

**La bio en ligne contient déjà tous les « faits importants » listés en section 2**, souvent avec plus de précision, et sa « Note sur les dates » **cite déjà explicitement *Les Bienfaits de l'Éternel*** (vision 1311 H 1893/1894, retour du Gabon 20 Sha'ban 1320 / 8 nov. 1902, départ Mauritanie Rabi' I 1321 / 10 juil. 1903, Touba 1305 H / 1887, etc.). Elle **ne reproduit pas** l'erreur de chronologie Touba/vision : la vision y est placée « plusieurs années après la fondation de Touba ».

### Seuls détails du livre réellement ABSENTS de la bio en ligne (enrichissements optionnels mineurs)

1. **Matières enseignées par Samba Toucouleur Ka** — p. 285 : « Auprès de lui, notre Cheikh apprit les principes élémentaires de la science tel que la **Risala** […] et, je crois, le **Traité de Théologie musulmane d'Al-Sanoussi**. » (La bio en ligne cite Samba Toucouleur Ka comme maître, mais pas ces ouvrages.)
2. **Le commanditaire du *Djaza al-Shakûr*** — p. 99 : le récit fut « rédigé à la demande d'un homme appartenant aux **Al-Hâjj Mukhtâr, tribu blanche du Grand Désert [la Mauritanie]** ». (Absent de la bio en ligne.)
3. **Un maître supplémentaire** — p. 286 : « le très savant Cheikh Mbacké Bousso et le vieillard **Cheikh Mbacké Mane** ». (La bio en ligne liste d'autres maîtres mais pas Cheikh Mbacké Mane.)

Ces trois points sont des détails secondaires ; la bio en ligne est déjà plus complète que le livre sur l'essentiel (elle croise aussi les archives coloniales et plusieurs historiens). **Aucune modification n'a été appliquée à la base.**

---

## 1. (OBSOLÈTE — concerne `update_bamba_bio.sql`, pas la bio en ligne) Phrases que le livre contredit, précise ou complète

### ⚠️ 1.1 — Incohérence chronologique sur la vision et la fondation de Touba (à corriger)

**Bio actuelle :**
> « En l'an **1311 H (1894)**, durant le mois de Ramadan, il reçut une vision du Prophète Muhammad (PPSSL), marquant le début de son **engagement exclusif au service de l'Élu**. **C'est à cette époque qu'il fonda le village de Touba (1887)**, un lieu destiné uniquement à l'adoration de Dieu […] »

**Problème :** la phrase rattache la fondation de Touba (1887) à « cette époque », c'est-à-dire à la vision de 1311 H. Or le livre situe clairement la fondation de Touba **avant** l'engagement à l'Élu — environ 7 ans plus tôt.

**Le livre (fondation de Touba) — p. 84 :**
> « Ainsi fut-il amené à fonder en 1305 [1887], trois ans après la construction de la maison de Mbacké et de celle de Darou-Salam, le village de Touba situé au milieu d'un désert sans eau, donc sans culture […] »

**Le livre (engagement / vision, postérieurs) — p. 294 :**
> « Cette résipiscence, ce retour à Dieu, qui se produisit en l'an 1311 H / 1893 AD, marqua le début d'une nouvelle ère dans sa vie […] »

**À écrire à la place :** dissocier les deux événements et respecter l'ordre chronologique. Par ex. :
> « C'est en **1305 H (1887)**, trois ans après avoir bâti les maisons de Mbacké et de Darou-Salam, qu'il fonda le village de **Touba** […]. Plus tard, en **1311 H**, durant le mois de Ramadan, il reçut une vision du Prophète (PPSSL) qui marqua son engagement exclusif au service de l'Élu. »

---

### ◼ 1.2 — Date de la vision : 1894 vs 1893 (préciser / nuancer)

**Bio actuelle :** « En l'an **1311 H (1894)** […] il reçut une vision du Prophète ».

**Nuance :** le livre confirme bien **1311 H** et le **mois de Ramadan**, mais la conversion grégorienne varie dans l'ouvrage lui-même :
- **1894** dans la note — p. 315 :
  > « Or la vision du Prophète eut lieu au Ramadan de l'an 1311 H/1894]. »
- **1893** dans le texte principal — p. 311 :
  > « […] ses disciples, qui étaient alors avec lui à Touba en l'an 1311 H (1893 de l'ère chrétienne) après son attachement définitif à l'Élu, le Messager (PPSSL). »

**À écrire à la place :** garder l'Hégire comme repère fiable et signaler l'écart : « en **1311 H (1893-1894)** ». Le livre précise aussi que la vision eut lieu **« derrière un voile transparent »** (p. 312), détail absent de la bio.

---

### ◼ 1.3 — « né […] dans le Jolof » (imprécision de lieu)

**Bio actuelle :** « Cheikh Ahmadou Bamba Mbacké est né aux confins de l'an 1270 de l'Hégire (vers 1853) **dans le Jolof**. »

**Le livre — p. 41 :**
> « Ahmadou Bamba est le fils de Muhammad, fils de Habîb Allâh, fils de Muhammad Al-Khayr qui fut originaire du Jolof, la patrie des Wolof […] Il naquit aux confins de l'an 1270 de l'Hégire (vers 1853 de l'ère chrétienne). »

**Nuance :** le livre attribue le **Jolof** à l'**origine de la lignée** (l'ancêtre Muhammad Al-Khayr), et non au lieu de naissance du Cheikh. La date (1270 H / ~1853) est en revanche exacte.

**À écrire à la place :** « né aux confins de l'an 1270 de l'Hégire (vers 1853), **d'une lignée originaire du Jolof** » — ou retirer la localisation de la naissance, que le livre ne précise pas.

---

### ◼ 1.4 — Exil au Gabon : date de retour manquante (compléter)

**Bio actuelle :** « En 1895, il fut condamné à l'exil […] et déporté au Gabon **pendant plus de sept ans**. »

**Le livre confirme 1895 et le Gabon — p. 99 :**
> « Cela se passa en l'an 1313 H (1895) où fut exécuté l'ordre de l'expatriation […] [Ainsi partît-il] de Saint-Louis à Dakar d'où il embarqua vers la colonie du Gabon […] »

**Le livre donne la date de retour (absente de la bio) — p. 152 :**
> « retour du Cheikh (DSSL) au Sénégal, retour qui eut lieu le 20 Sha'ban 1320 »

et en note : *« Le retour eut lieu le **8 novembre 1902** qui correspond non pas au 20 mais plutôt au 16 Sha'ban 1320. »*

**À écrire à la place :** préciser « déporté au Gabon de **1895** à son retour le **8 novembre 1902** » (soit ~7 ans), au lieu de « plus de sept ans ».

---

### ◼ 1.5 — Exil en Mauritanie : date exacte et nom (préciser)

**Bio actuelle :** « En 1903, peu après son retour, il fut à nouveau exilé, cette fois en Mauritanie auprès de **Cheikh Sidiyya Baba**. »

**Le livre — p. 162 :**
> « Le Cheikh quitta donc sa maison centrale de Darou Salam un samedi du mois de Rabi' I en l'an 1321 de l'Hégire du Prophète (PPSSL) (10/7/1903 de l'ère chrétienne). »

**Nuance de nom :** le livre parle de **« cheikh Sidiya »** (p. 389 : « cheikh Sidiya, le cher ami du Cheikh »). Attention à ne pas le confondre avec **« cheikh Sidiya Al-Kabîr (1780-1869) »**, mentionné p. 285, qui est un personnage antérieur.

**À écrire à la place :** « En **Rabi' I 1321 H (10 juillet 1903)**, il partit de Darou-Salam pour la Mauritanie » ; vérifier l'orthographe du nom de l'hôte (Sidiya / Sïdïya Baba).

---

### ◼ 1.6 — Décès : « 1927 à Diourbel » (le livre ne donne que l'année)

**Bio actuelle :** « Cheikh Ahmadou Bamba s'est éteint en **1927 à Diourbel**, après avoir été placé en résidence surveillée pendant de nombreuses années. »

**Le livre confirme l'année 1927 — p. 305 :**
> « Cette période s'étend de 1884 à la mort du Cheikh en 1927. »

**Nuance :** le livre **ne donne ni jour ni mois** du décès, ni explicitement le **lieu** (Diourbel) comme lieu de mort, ni d'**année** pour l'installation à Diourbel (l'épisode de Diourbel est raconté pp. 164-170 sans date). « à Diourbel » et « résidence surveillée pendant de nombreuses années » sont donc **historiquement plausibles mais non datés/localisés par cet ouvrage**.

**À écrire à la place :** conserver « en **1927** » ; ne pas présenter le jour/mois ou le lieu de décès comme issus de ce livre (les sourcer ailleurs si on veut les garder).

---

### ✅ 1.7 — Affirmations de la bio confirmées par le livre

- **Père mort en 1883** → p. 41 : « Son père, Muhammad [mort en 1883] […] ».
- **Père = Momar Anta Sali** → p. 66, p. 339, p. 920 (« Momar Anta Saly, père de Cheikh A. Bamba »).
- **Mère = Diaratoullâh Maryam** → p. 22 : « Sa mère, Diaratoullâh, Maryam, était pieuse, chaste et fidèle. »
- **Maître Muhammad Bousso (oncle maternel)** → p. 50 : « notre Cheikh fut confié à son oncle maternel, Muhammad Bousso, l'imâm, le grand érudit […] ».
- **Maître Samba Toucouleur Ka** → p. 285 : « Auprès de lui, notre Cheikh apprit les principes élémentaires de la science tel que la Risala […] » (le livre le présente comme « un cousin de son père »).
- **Initié aux voies Qadiriyya, Tijaniyya, Shadhiliyya** → p. 285 (« il prit le wird kâdirite ») et p. 315, note : « le Cheikh fut d'abord initié au wird shâdilite qu'il pratiqua environ huit ans puis au wird tijanite qu'il pratiqua également huit ans. »

---

## 2. Faits importants du livre absents de la bio (à envisager d'ajouter)

1. **Généalogie complète** (p. 41) : fils de Muhammad (Momar Anta Sali), fils de **Habîb Allâh**, fils de **Muhammad Al-Khayr**, lignée originaire du Jolof ; filiation vérifiée par Mbacké, fils de Muhammad Bousso.

2. **Chronologie de Touba** (p. 84, p. 128) : Touba fondée **trois ans après** les maisons de Mbacké et de Darou-Salam ; les persécutions s'apaisent après « les années 1306 et 1307 H (1888 et 1889) » (p. 128).

3. **Date précise du retour du Gabon** (p. 152) : **8 novembre 1902** (16/20 Sha'ban 1320).

4. **Date précise du départ pour la Mauritanie et compagnons** (p. 162) : samedi de **Rabi' I 1321 H (10/7/1903)**, au départ de Darou-Salam ; parmi les compagnons, **Massamba Khari Diop** (oncle maternel de l'auteur) et, resté assiégé, **Balla Mbacké**.

5. **Bornage de la première période de sa vie** (p. 156, note) : « **La période qui se situe entre 1853 et 1907.** » (utile pour cadrer la fin des épreuves/exils vers 1907).

6. **La source autobiographique de l'exil** (p. 99) : le récit de voyage du Cheikh, **« Djaza al-Shakûr » (Tribut Rendu à Dieu par le Très Reconnaissant)**, rédigé au Gabon à la demande d'un homme de la tribu mauritanienne des **Al-Hâjj Mukhtâr**.

7. **Parcours initiatique détaillé** (p. 285, p. 315 note) : wird **kâdirite** d'abord (en débutant), puis **shâdilite** (~8 ans), puis **tijanite** (~8 ans), avant de recevoir les wird directement des fondateurs des confréries, puis la rencontre du Prophète qui le dispensa des wird.

8. **Nature de la vision du Prophète** (p. 312) : « il vit pour la première fois le Messager de Dieu (PPSSL) **derrière un voile transparent** » — témoignage rapporté par le scribe Hamzatou Diakhaté.

---

*Document d'analyse — aucune modification n'a été apportée au code ni à la base de données.*
