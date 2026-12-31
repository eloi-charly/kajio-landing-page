# Déploiement Netlify

Le site est déployé sur **Netlify** via l'intégration Git (build à chaque push).
C'est la voie adaptée ici : l'APK (~114 Mio) est versionné avec Git LFS et le
déploiement CLI direct n'est pas nécessaire.

Configuration versionnée dans `netlify.toml` : `pnpm build`, publication
`.next`, Node.js 20. Node.js >= 20.9 est aussi requis par
`package.json` (`engines`).

## Prérequis

- Un compte Netlify et un accès au dépôt GitHub du projet.
- Le commit de l'APK (Git LFS) poussé sur le dépôt distant :

  ```bash
  git lfs ls-files   # public/kajio.apk doit être listé
  git push origin master
  ```

## Première mise en ligne

1. Sur [app.netlify.com/start](https://app.netlify.com/start), importer le
   dépôt GitHub. Netlify détecte Next.js ; vérifier :
   - **Build command** : `pnpm build`
   - **Publish directory** : `.next` (géré par le runtime Next.js de Netlify)
2. **Nom du site** : dans *Site configuration → Site details → Change site
   name*, définir `kajio` pour obtenir `https://kajio.netlify.app` (si le nom
   est disponible).
3. **Git LFS** : l'APK est suivi par Git LFS. S'assurer que les fichiers LFS
   sont bien récupérés pendant le build. Si le build ne reçoit que le pointeur
   LFS (~130 o), le bouton bascule automatiquement sur l'objet LFS servi par
   GitHub (voir « Source de l'APK »), mais l'adresse `/kajio.apk` du site ne
   servira que le pointeur.
4. La branche `master` est la branche de production : chaque push déclenche un
   déploiement. Les autres branches/PR peuvent donner des Deploy Previews.

## Vérifications après déploiement

- La page se charge et le bouton « Télécharger pour Android » est actif.
- L'APK téléchargé est le binaire complet (pas le pointeur LFS) :

  ```bash
  curl -sI https://kajio.netlify.app/kajio.apk | grep -i content-length
  # attendu pour l'APK actuel : 119289265
  ```

  Si le bouton utilise le repli GitHub, vérifier aussi :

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
   utilisé automatiquement quand le build ne contient que le pointeur LFS.
   Cette URL suppose le dépôt public ; la variable ci-dessous permet de la
   remplacer.

Pour imposer une URL externe sans changer le code, définir dans
*Site configuration → Environment variables* :

```txt
NEXT_PUBLIC_KAJIO_APK_URL=https://<url-directe-de-l-apk>
```

Les variables `NEXT_PUBLIC_` sont figées au moment du build : après tout
changement, redéployer. Seules les URL en `https://` sont acceptées ; toute
autre valeur est ignorée au profit des sources suivantes.

## Mettre à jour l'APK

```bash
# remplacer public/kajio.apk par le nouveau binaire signé
git add public/kajio.apk
git commit -m "chore: mettre à jour l'APK"
git push origin master   # téléverse l'objet LFS et déclenche le déploiement
```

Vérifier ensuite la taille servie (commande ci-dessus) avec la nouvelle
valeur attendue.

## Quotas à surveiller

L'APK actuel (113,8 Mio, 119 289 265 octets) est un fichier lourd. Le servir
depuis le domaine Netlify consomme de la bande passante. Via une URL externe
ou le repli GitHub (sources 1 et 3), ces téléchargements ne consomment pas la
bande passante Netlify. Vérifier les limites du plan Netlify utilisé et
privilégier une source externe si le volume de téléchargements augmente.

## Dépannage

| Symptôme | Cause probable | Action |
|---|---|---|
| Bouton inactif (« APK bientôt disponible ») | Déploiement sans binaire APK réel ni repli fonctionnel | Vérifier que le code actuel est déployé ; le bouton doit pointer vers l'objet LFS GitHub en repli |
| L'adresse `/kajio.apk` du site renvoie un petit texte | Git LFS inactif au build : seul le pointeur est servi | Vérifier la récupération LFS au build ; sinon le repli GitHub couvre le téléchargement via le bouton |
| Changement de variable sans effet | `NEXT_PUBLIC_` est figé au build | Redéployer après modification |
| Build échoue sur la version Node | Node trop ancien | Vérifier `NODE_VERSION=20` (netlify.toml) et `engines` dans package.json |

En cas de déploiement défectueux, Netlify permet de republier un déploiement
précédent depuis *Deploys*.

## Références

- [Next.js sur Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
- [Configuration de build Netlify](https://docs.netlify.com/build/configure-builds/overview/)
- [Variables d'environnement Netlify](https://docs.netlify.com/build/environment-variables/overview/)
