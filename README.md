This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Publication de Kajio

L’APK Android signé est versionné sous `public/kajio.apk` via Git LFS, car il dépasse la limite de 100 Mio de GitHub pour les fichiers classiques. Après un clone, récupérer le binaire réel avec `git lfs pull` (Git LFS installé) avant `pnpm build`. Le bouton de téléchargement choisit sa cible par priorité : variable `NEXT_PUBLIC_KAJIO_APK_URL` (URL en `https://`), puis fichier local réel, puis l’objet Git LFS servi par GitHub lorsque le build ne contient que le pointeur (~130 o, cas d’un hébergeur sans LFS activé). Voir [DEPLOYMENT.md](DEPLOYMENT.md).

Le formulaire ouvre un brouillon dans la messagerie du visiteur (`mailto:`) ; le site n’envoie ni ne stocke les messages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Déploiement

Le projet est configuré pour Vercel (`vercel.json`) et se déploie par
l’intégration Git. Activer Git LFS dans les réglages Git du projet Vercel
permet de servir l’APK depuis le domaine du site ; sans cela, le bouton
bascule sur l’objet LFS GitHub. Procédure
complète (première mise en ligne, source de l’APK, quotas, dépannage) :
[DEPLOYMENT.md](DEPLOYMENT.md).
