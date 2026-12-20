import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import logo from "./icon.png";
import phones from "./telephones.webp";
import Contact from "./contact";

const features = [
  ["Revenus", "Enregistrez votre salaire, une vente ou une prime. Consultez le total de vos rentrées d’argent pour le mois choisi.", "M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"],
  ["Dépenses", "Notez vos achats du jour et comparez vos dépenses d’une semaine à l’autre pour voir où va votre argent.", "M3 4h3l3 12h10l2-8H7M11 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0"],
  ["Catégories", "Créez vos propres catégories de revenus et de dépenses. Choisissez un nom, une couleur et une icône pour les reconnaître facilement.", "M3 3h9l9 9-9 9-9-9zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0"],
  ["Transactions", "Parcourez votre historique par date ou recherchez une opération par libellé ou catégorie. Vous pouvez la modifier ou la supprimer.", "M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6"],
  ["Comptes et transferts", "Regroupez banque, espèces, épargne et Mobile Money. Quand vous retirez de l’argent, notez le transfert sans le compter comme une dépense.", "M3 7h16v14H3zM3 7l13-4v4m5 5h-6v5h6z"],
  ["Rapports et calendrier", "Comparez vos semaines, consultez une journée dans le calendrier ou repérez les catégories qui pèsent le plus sur le mois.", "M3 3v18h18M8 16v-5m5 5V5m5 11V8"],
  ["Objectifs d’épargne", "Fixez un montant et une échéance. Chaque dépôt vous montre le chemin parcouru et la somme qu’il reste à réunir.", "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4"],
  ["Emprunts", "Consultez les prochaines échéances et enregistrez chaque paiement, même partiel, pour suivre le montant restant à rembourser.", "M3 6h18v15H3zM7 3v6m10-6v6M3 11h18m-13 5 3 2 5-5"],
  ["Défis Carême", "Choisissez une petite dépense à éviter chaque jour. Cochez les jours réussis, puis affectez la cagnotte à un projet.", "M8 3h8v7a4 4 0 0 1-8 0zM8 5H3q0 6 5 6m8-6h5q0 6-5 6m-4 3v7m-5 0h10"],
];

const whatsapp = "https://wa.me/261346055929";

function FeatureIcon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24"
      stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={path} />
    </svg>
  );
}

const questions = [
  ["Comment fonctionne l’essai gratuit ?", "Les 14 jours commencent à la première ouverture de Kajio. Ensuite, un paiement unique par Mobile Money permet d’obtenir un code d’activation à vie pour cet appareil. Vos données restent sur le téléphone à la fin de l’essai."],
  ["Puis-je utiliser l’ariary malgache ?", "Oui. Dans votre profil, choisissez parmi huit devises, dont l’ariary, l’euro et le franc CFA. L’interface est disponible en français et en anglais."],
  ["Kajio se connecte-t-il à ma banque ou à MVola ?", "Non. Vous saisissez les opérations vous-même. Kajio ne demande pas vos identifiants bancaires et ne déplace pas votre argent."],
  ["Puis-je retrouver mon budget sur un autre téléphone ?", "Non. Les données ne sont pas synchronisées entre appareils. Désinstaller Kajio ou effacer ses données supprime l’historique local."],
];

function Brand() {
  return (
    <a className="brand" href="#accueil" aria-label="Kajio, retour en haut">
      <Image src={logo} width={44} height={44} alt="" unoptimized />Kajio
    </a>
  );
}

export default function Home() {
  // Priorité : URL externe explicite, puis fichier local réel, puis objet
  // Git LFS servi par GitHub. Sans LFS activé côté hébergeur, public/kajio.apk
  // ne contient que le pointeur (~130 o) au lieu du binaire.
  const externalApkUrl = process.env.NEXT_PUBLIC_KAJIO_APK_URL?.trim();
  const apkPath = join(process.cwd(), "public", "kajio.apk");
  const localApkAvailable = existsSync(apkPath) && statSync(apkPath).size > 10_000;
  const apkUrl = externalApkUrl?.startsWith("https://")
    ? externalApkUrl
    : localApkAvailable
      ? "/kajio.apk"
      : "https://media.githubusercontent.com/media/eloi-charly/kajio-landing-page/master/public/kajio.apk";
  const download = (
    <>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
      </svg>
      Télécharger v0.2
    </>
  );
  const playStore = (
    <svg aria-hidden="true" focusable="false" width="18" height="20" viewBox="0 0 28.99 31.99">
      <path d="M13.54 15.28.12 29.34a3.66 3.66 0 0 0 5.33 2.16l15.1-8.6Z" fill="#EA4335" />
      <path d="m27.11 12.89-6.53-3.74-7.35 6.45 7.38 7.28 6.48-3.7a3.54 3.54 0 0 0 1.5-4.79 3.62 3.62 0 0 0-1.5-1.5Z" fill="#FBBC04" />
      <path d="M.12 2.66a3.57 3.57 0 0 0-.12.92v24.84a3.57 3.57 0 0 0 .12.92L14 15.64Z" fill="#4285F4" />
      <path d="m13.64 16 6.94-6.85L5.5.51A3.73 3.73 0 0 0 3.63 0 3.64 3.64 0 0 0 .12 2.65Z" fill="#34A853" />
    </svg>
  );
  return (
    <div className="wrap" id="accueil">
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header>
        <Brand />
        <nav aria-label="Navigation principale">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#confidentialite">Confidentialité</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="button" href="#contact"><span>Nous contacter</span><span>Contact</span></a>
      </header>
      <main id="contenu">
        <section className="hero" id="telechargement">
          <div>
            <h1>Maîtrisez vos <br />dépenses. <br />Donnez vie à <br /><span>vos projets.</span></h1>
            <p>Banque, espèces, Mobile Money : Kajio réunit vos soldes, détaille vos dépenses par catégorie et vous montre combien il vous reste à épargner pour chaque projet.</p>
            <div className="actions">
              <a className="button download" href={apkUrl} download={apkUrl === "/kajio.apk" ? "Kajio 0.2.apk" : undefined}>{download}</a>
              <span className="button outline playstore" aria-disabled="true">{playStore}Bientôt sur Google Play</span>
            </div>
            <small id="statut">Fichier APK v0.2 · Android · 14 jours d’essai gratuit</small>
          </div>
          <Image className="visual" src={phones} preload unoptimized
            alt="Deux écrans de Kajio : historique des transactions à gauche, comptes, objectif d’épargne et évolution sur six mois à droite." />
        </section>
        <nav className="strip" aria-label="Explorer les fonctionnalités">
          {features.slice(0, 4).map(([name,, path], i) => (
            <a href={`#fonction-${i}`} key={name}>
              <FeatureIcon path={path} />
              {name}
            </a>
          ))}
        </nav>
        <section className="block" id="fonctionnalites">
          <h2>Du marché du matin <br />aux projets de demain.</h2>
          <div className="features">
            {features.map(([name, text, path], i) => (
              <article id={`fonction-${i}`} key={name}>
                <h3><FeatureIcon path={path} />{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="privacy split" id="confidentialite">
          <h2>Votre budget reste sur votre téléphone.</h2>
          <p>Vous pouvez consulter vos comptes et noter vos dépenses même sans connexion. Kajio enregistre vos données sur votre appareil, sans les envoyer dans le cloud.</p>
        </section>
        <section className="block split" id="faq">
          <h2>Questions fréquentes</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
        <section className="block split contact" id="contact">
          <div>
            <h2>Parlons de Kajio.</h2>
            <p>Besoin d’aide pour l’installation ou l’activation ? Écrivez-nous par e-mail ou sur WhatsApp.</p>
            <p>Vous utilisez déjà Kajio ? Partagez votre avis, signalez un problème ou proposez une amélioration dans le formulaire.</p>
            <a className="button outline" href={whatsapp}>Discuter sur WhatsApp</a>
          </div>
          <Contact />
        </section>
      </main>
      <footer>
        <div className="footer-links">
          <Brand />
          <nav aria-label="L’application Kajio">
            <strong>Application</strong>
            <a href="#accueil">Accueil</a>
            <a href="#fonctionnalites">Fonctionnalités</a>
            <a href="#telechargement">Téléchargement Android</a>
          </nav>
          <nav aria-label="Aide et contact">
            <strong>Aide et contact</strong>
            <a href="#faq">Questions fréquentes</a>
            <a href="#contact">Contact et avis</a>
            <a href={whatsapp}>WhatsApp</a>
          </nav>
        </div>
        <div className="copyright">
          <span>© 2026 Kajio. Tous droits réservés.</span>
          <a href="#confidentialite">Confidentialité</a>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </div>
  );
}
