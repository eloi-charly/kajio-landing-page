import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import logo from "./icon.png";
import phones from "./telephones.webp";
import Contact from "./contact";

const features = [
  ["Revenus", "Salaire, vente, prime ou aide reçue : notez chaque entrée d’argent et retrouvez, en un coup d’œil, le total de vos revenus du mois.", "M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"],
  ["Dépenses", "Marché, transport, école, factures : notez chaque dépense en quelques secondes et repérez vos habitudes d’une semaine à l’autre.", "M3 4h3l3 12h10l2-8H7M11 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0"],
  ["Catégories", "Créez vos rubriques — nourriture, scolarité, santé, transport… — avec leur couleur et leur icône, pour reconnaître chaque opération immédiatement.", "M3 3h9l9 9-9 9-9-9zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0"],
  ["Historique", "Retrouvez une opération par date, libellé ou catégorie — et corrigez-la ou supprimez-la en quelques secondes si besoin.", "M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6"],
  ["Comptes et transferts", "Banque, espèces, épargne et Mobile Money réunis : gardez une vision complète de vos soldes. Un retrait devient un simple transfert, jamais compté deux fois comme une dépense.", "M3 7h16v14H3zM3 7l13-4v4m5 5h-6v5h6z"],
  ["Rapports et calendrier", "Comparez vos semaines, consultez une journée dans le calendrier et repérez les catégories qui pèsent le plus lourd sur votre budget du mois.", "M3 3v18h18M8 16v-5m5 5V5m5 11V8"],
  ["Objectifs d’épargne", "École, voyage, projet de maison… Fixez un montant et une échéance, puis suivez chaque dépôt : vous savez où vous en êtes et ce qu’il reste à réunir.", "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4"],
  ["Emprunts", "Ne laissez plus une échéance vous surprendre : consultez vos prochaines dates, enregistrez chaque remboursement — même partiel — et suivez le montant qu’il vous reste à rembourser.", "M3 6h18v15H3zM7 3v6m10-6v6M3 11h18m-13 5 3 2 5-5"],
  ["Défis Carême", "Pour ceux qui observent le Carême : choisissez une petite dépense à éviter chaque jour, cochez vos réussites et transformez la cagnotte en budget pour un projet qui compte.", "M8 3h8v7a4 4 0 0 1-8 0zM8 5H3q0 6 5 6m8-6h5q0 6-5 6m-4 3v7m-5 0h10"],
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
  ["Comment profiter de l’essai gratuit ?", "Dès la première ouverture, vous disposez de 14 jours pour découvrir Kajio au quotidien. À la fin de l’essai, un paiement unique par Mobile Money vous donne un code d’activation à vie pour cet appareil. Vos données restent sur votre téléphone."],
  ["Puis-je utiliser Kajio en ariary ?", "Oui. Huit devises sont proposées dans votre profil, dont l’ariary, l’euro et le franc CFA. L’interface est disponible en français et en anglais."],
  ["Kajio se connecte-t-il à ma banque ou à MVola ?", "Non, et c’est volontaire. Vous saisissez vos opérations vous-même : Kajio ne demande aucun identifiant bancaire, ne se connecte ni à votre banque ni à MVola, et ne déplace jamais votre argent."],
  ["Je change de téléphone : puis-je retrouver mon budget ?", "Non. Kajio fonctionne sur un seul appareil, sans synchronisation : vos données restent sur votre téléphone. Si vous désinstallez l’application ou effacez ses données, votre historique local est perdu."],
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
      Télécharger v0.4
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
            <h1>Sachez où part <br />votre argent. <br />Avancez vers <br /><span>vos projets.</span></h1>
            <p>Kajio réunit vos comptes bancaires, vos espèces et votre Mobile Money pour suivre, chaque jour, les entrées et les sorties du foyer. Vous voyez où passe l’argent — et combien il vous reste pour vos projets.</p>
            <div className="actions">
              <a className="button download" href={apkUrl} download={apkUrl === "/kajio.apk" ? "Kajio 0.4.apk" : undefined}>{download}</a>
              <span className="button outline playstore" aria-disabled="true">{playStore}Bientôt sur Google Play</span>
            </div>
          </div>
          <Image className="visual" src={phones} preload unoptimized
            alt="Deux écrans de Kajio : à gauche, l’historique des opérations ; à droite, les comptes, un objectif d’épargne et l’évolution sur six mois." />
        </section>
        <nav className="strip" aria-label="Accès rapide aux fonctionnalités">
          {features.slice(0, 4).map(([name,, path], i) => (
            <a href={`#fonction-${i}`} key={name}>
              <FeatureIcon path={path} />
              {name}
            </a>
          ))}
        </nav>
        <section className="block" id="fonctionnalites">
          <h2>De la dépense du quotidien <br />au projet qui vous tient à cœur.</h2>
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
          <h2>Votre budget vous appartient.</h2>
          <p>Vos comptes, vos dépenses, vos projets : ces informations sont personnelles. Kajio les enregistre sur votre téléphone et fonctionne sans connexion — rien n’est envoyé dans le cloud.</p>
          <p>La politique de confidentialité complète est disponible sur la <Link href="/privacy">page Politique de confidentialité</Link>.</p>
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
            <h2>Une question ? Parlons-en.</h2>
            <p>Installation, activation, première prise en main : écrivez-nous par e-mail ou sur WhatsApp.</p>
            <p>Vous utilisez déjà Kajio ? Votre retour compte : signalez un problème, partagez une idée ou dites-nous simplement ce qui vous aide au quotidien.</p>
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
            <a href="#telechargement">Télécharger pour Android</a>
          </nav>
          <nav aria-label="Aide et contact">
            <strong>Aide et contact</strong>
            <a href="#faq">Questions fréquentes</a>
            <a href="#contact">Contact et avis</a>
            <Link href="/privacy">Politique de confidentialité</Link>
            <a href={whatsapp}>WhatsApp</a>
          </nav>
        </div>
        <div className="copyright">
          <span>© 2026 Kajio. Tous droits réservés.</span>
          <a href="#confidentialite">Confidentialité</a>
          <Link href="/privacy">Politique de confidentialité</Link>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </div>
  );
}
