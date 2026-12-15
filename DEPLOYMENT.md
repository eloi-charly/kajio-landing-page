# Déploiement Vercel

Le site est déployé par **l'intégration Git de Vercel** (build distant à chaque
push) : c'est la voie adaptée ici, car le déploiement direct en CLI
(`vercel deploy`) est limité à 100 Mo de fichiers source sur le plan Hobby,
alors que l'APK seul fait ~112,6 Mio. Aucun pipeline CI supplémentaire n'est
nécessaire.

Configuration versionnée dans `vercel.json` : framework Next.js,
`pnpm install --frozen-lockfile`, `pnpm build`. Node.js >= 20.9 est requis
(champ `engines` de `package.json`).

## Prérequis

- Un compte Vercel et un accès au dépôt GitHub du projet.
- Le commit de l'APK (Git LFS) poussé sur le dépôt distant :

  ```bash
  git lfs ls-files   # public/kajio.apk doit être listé
  git push origin master
  ```

## Première mise en ligne

1. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt GitHub.
   Vercel détecte Next.js (conforme à `vercel.json`) : laisser le répertoire
   racine et les réglages par défaut.
2. **Activer Git LFS (recommandé)** : dans le projet Vercel, *Settings → Git →
   Git Large File Storage*, activer l'option. Sans cela, le build ne reçoit
   que le pointeur LFS (~130 o) : le bouton bascule alors automatiquement sur
   l'objet LFS servi par GitHub (voir « Source de l'APK »), mais l'adresse
   propre `/kajio.apk` du site ne sert que le pointeur.
3. **Redéployer** après l'activation de Git LFS : *Deployments → ⋯ → Redeploy*,
   en décochant l'utilisation du cache de build existant (le premier
   déploiement a pu mettre le pointeur en cache).
4. La branche par défaut du dépôt (`master`) devient la branche de
   production : chaque push y déclenche un déploiement de production, les
   autres branches donnent des URL de prévisualisation.

## Vérifications après déploiement

- La page se charge et le bouton « Télécharger pour Android » est actif
  (sinon, voir Dépannage).
- L'APK téléchargé par le bouton est le binaire complet et non le pointeur
  LFS. Si Git LFS est activé chez Vercel, il est servi depuis le domaine :

  ```bash
  curl -sI https://<votre-domaine>/kajio.apk | grep -i content-length
  # attendu pour l'APK actuel : 118082909
  ```

  Sinon, le bouton pointe vers l'objet LFS GitHub, à vérifier de même :

  ```bash
  curl -sI https://media.githubusercontent.com/media/eloi-charly/kajio-landing-page/master/public/kajio.apk | grep -i content-length
  ```

- Un téléchargement complet depuis un téléphone aboutit à un APK installable.

## Source de l'APK

Le bouton choisit sa cible par priorité :

1. la variable `NEXT_PUBLIC_KAJIO_APK_URL` (URL externe, par exemple une
   release GitHub) si elle est définie ;
2. le fichier local `public/kajio.apk` (versionné via Git LFS) s'il est
   présent au build sous sa forme binaire réelle ;
3. l'objet Git LFS servi par GitHub
   (`media.githubusercontent.com/media/eloi-charly/kajio-landing-page/master/public/kajio.apk`),
   utilisé automatiquement quand le build ne contient que le pointeur LFS —
   c'est le cas d'un déploiement Vercel sans LFS activé. Cette URL suppose
   le dépôt public ; la variable ci-dessous permet de la remplacer.

Pour imposer une URL externe sans changer le code, définir dans
*Settings → Environment Variables* (environnements Production et Preview) :

```txt
NEXT_PUBLIC_KAJIO_APK_URL=https://<url-directe-de-l-apk>
```

Les variables `NEXT_PUBLIC_` sont figées au moment du build : après tout
changement, redéployer. Seules les URL en `https://` sont acceptées ; toute
autre valeur est ignorée au profit des sources suivantes. Servir l'APK
depuis Vercel consomme le quota de transfert (voir ci-dessous) ; les sources
1 et 3 l'évitent.

## Mettre à jour l'APK

```bash
# remplacer public/kajio.apk par le nouveau binaire signé
git add public/kajio.apk
git commit -m "chore: mettre à jour l'APK"
git push origin master   # téléverse l'objet LFS et déclenche le déploiement
```

Vérifier ensuite la taille servie (commande ci-dessus) avec la nouvelle
valeur attendue.

## Quotas Hobby à surveiller

Sur le plan gratuit Hobby ([limites](https://vercel.com/docs/limits)) :

- **100 Gio** de transfert par mois, **1 000 000** de requêtes CDN ;
- dépassement atteint → le service est mis en pause jusqu'à 30 jours
  (pas d'achat de quota supplémentaire sur Hobby).

L'APK actuel (112,6 Mio, 118 082 909 octets) représente à lui seul
**~900 téléchargements complets** par mois lorsqu'il est servi depuis
Vercel (source 2). Via l'URL externe ou le repli GitHub (sources 1 et 3), ces
téléchargements ne consomment pas ce quota. Si le volume devait approcher
cette limite dans le premier cas, basculer sur une source externe (section
précédente) ou passer au plan Pro.

Rappel contractuel : les conditions Vercel réservent le plan Hobby à un
usage personnel ou **non commercial** ([Terms, §4](https://vercel.com/legal/terms)).
Ce site promeut une application avec activation payante : pour la production
commerciale, prévoir le plan Pro ou un hébergeur autorisant l'usage
commercial.

## Dépannage

| Symptôme | Cause probable | Action |
|---|---|---|
| Bouton inactif (« APK bientôt disponible », ancien déploiement) | Déploiement construit avant le repli GitHub, avec le seul pointeur LFS | Redéployer la version actuelle du code ; le bouton pointera alors vers l'objet LFS GitHub |
| L'adresse `/kajio.apk` du site renvoie un petit texte | Git LFS inactif dans le projet Vercel : seul le pointeur est servi sur le domaine | L'usage normal passe par le bouton (repli GitHub) ; pour servir le binaire depuis le domaine, activer Git LFS dans *Settings → Git* puis redéployer sans cache, et vérifier `content-length` |
| `vercel deploy` (CLI) échoue sur la taille | Limite d'upload source de 100 Mo (Hobby) dépassée par l'APK | Déployer via l'intégration Git, pas en CLI direct |
| Changement de variable sans effet | `NEXT_PUBLIC_` est figé au build | Redéployer après modification |
| Site mis en pause | Quota Hobby dépassé (souvent les téléchargements d'APK) | Attendre la remise à zéro, passer en Pro ou servir l'APK via URL externe |

En cas de déploiement défectueux, le rollback instantané de Vercel permet de
repointer le domaine de production sur un déploiement précédent, sans
rebuild.

## Références

- [Tarifs et plan Hobby](https://vercel.com/pricing) ·
  [Documentation du plan Hobby](https://vercel.com/docs/plans/hobby)
- [Git LFS chez Vercel](https://vercel.com/docs/project-configuration/git-settings)
- [Limites des plans](https://vercel.com/docs/limits)
