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

## Politique de confidentialité

La politique de confidentialité de l’application Kajio est une page web
standard (HTML, pas un PDF), accessible publiquement sur le site :

`https://kajio-landing-page.vercel.app/privacy`

La page est générée par la route `/privacy` (`app/privacy/page.tsx`) et est
liée depuis la page d’accueil (section « Confidentialité », pied de page).
L’application Android (`kajio/budget`) ouvre le même lien depuis le profil
(« Aide et contact »). À renseigner dans Play Console, dans la section
« App content » → « Politique ».

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Déploiement

Le projet est configuré pour Netlify (`netlify.toml`) et se déploie par
l’intégration Git (push sur `master`). Le nom de site visé est `kajio`
(`https://kajio.netlify.app`, à définir dans les réglages Netlify si
disponible). Si le build ne récupère que le pointeur Git LFS de l’APK, le
bouton de téléchargement bascule automatiquement sur l’objet LFS GitHub.
Procédure complète (première mise en ligne, source de l’APK, quotas,
dépannage) : [DEPLOYMENT.md](DEPLOYMENT.md).
