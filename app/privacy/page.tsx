import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import logo from "../icon.png";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Kajio",
  description:
    "Comment Kajio collecte, utilise et partage les données : stockage local sur l’appareil, compte, budget, licence et droits des utilisateurs.",
};

const policyDate = "1er janvier 2027";
const whatsapp = "https://wa.me/261346055929";

const tocItems = [
  { href: "#donnees-collectees", label: "1. Données collectées" },
  { href: "#utilisation", label: "2. Utilisation" },
  { href: "#stockage", label: "3. Stockage et conservation" },
  { href: "#partage", label: "4. Partage des données" },
];

const dataGroups = [
  {
    title: "Données de compte (si vous vous inscrivez)",
    text: "Nom, adresse électronique (e-mail), numéro de téléphone (facultatif), photo de profil (facultative), mot de passe, stocké haché et salé, devise choisie, préférence de notifications.",
  },
  {
    title: "Données de budget que vous saisissez",
    text: "Comptes, catégories, transactions (revenus et dépenses), objectifs d’épargne, emprunts et leurs paiements, défis Carême, transferts entre comptes, résumés mensuels.",
  },
  {
    title: "Données de licence",
    text: "Date de début et de fin de l’essai, code d’activation de la version à vie (en cas d’activation), identifiant de l’appareil (généré localement pour lier l’activation Premium à cet appareil).",
  },
  {
    title: "Données de session",
    text: "Identifiant de session conservé sur l’appareil.",
  },
];

const usageBullets = [
  "créer et gérer votre compte (inscription, connexion, modification de profil, changement de mot de passe) ;",
  "enregistrer et afficher vos comptes, catégories, transactions, objectifs, emprunts, défis Carême et transferts ;",
  "calculer vos soldes, revenus, dépenses et résumés mensuels ;",
  "gérer l’essai gratuit de 14 jours et l’activation par code ;",
  "appliquer vos préférences (devise, notifications).",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="policy-page">
      <a className="skip" href="#contenu">Aller au contenu</a>

      <header className="wrap">
        <Link className="brand" href="/" aria-label="Kajio, retour à l’accueil">
          <Image src={logo} width={44} height={44} alt="" unoptimized />Kajio
        </Link>
        <nav aria-label="Navigation principale">
          <Link href="/">Accueil</Link>
          <Link href="/#fonctionnalites">Fonctionnalités</Link>
          <Link href="/privacy">Retour à la politique de confidentialité</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
      </header>

      <section className="policy-hero">
        <div className="wrap">
          <h1>Politique de confidentialité</h1>
          <p className="policy-updated">Dernière mise à jour : {policyDate}</p>
          <p className="policy-hero-statement">
            Vos données restent sur votre téléphone.<br />
            L’application ne transmet aucune donnée<br />
            à un serveur.
          </p>
        </div>
      </section>

      <main id="contenu" className="wrap policy-layout">
        <aside className="policy-toc">
          <h2>Sommaire</h2>
          <nav aria-label="Sommaire de la politique">
            {tocItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </aside>

        <div className="policy-content">
          <p className="policy-intro">
            Cette politique de confidentialité s’applique à l’application Kajio
            pour Android (« l’application ») et à ce site web. Elle décrit
            comment Kajio collecte, utilise et partage les données.
          </p>

          <section id="donnees-collectees">
            <h2>1. Données collectées</h2>
            <p>
              L’application ne transmet aucune donnée à un serveur. Elle traite
              uniquement les données suivantes, qui sont stockées sur votre
              appareil :
            </p>
            <div className="policy-card">
              {dataGroups.map((group) => (
                <div className="policy-card-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="utilisation">
            <h2>2. Comment les données sont utilisées</h2>
            <p>Elles servent à :</p>
            <ul className="policy-list">
              {usageBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>

          <section id="stockage">
            <h2>3. Stockage et durée de conservation</h2>
            <p>
              Les données sont stockées dans une base SQLite sur l’appareil.
              Elles ne sont pas synchronisées : elles restent sur le téléphone
              que vous utilisez. Elles sont conservées tant que l’application
              est installée ; elles sont supprimées à la suppression de votre
              compte (mot de passe requis) ou de l’appareil (désinstallation).
            </p>
            <p>
              Vous pouvez à tout moment consulter et modifier vos données dans
              l’application. La suppression de votre compte, confirmée avec
              votre mot de passe actuel, efface définitivement les données
              associées.
            </p>
            <p>
              Ces traitements respectent les lois de protection des données
              applicables dans les juridictions où l’application est proposée.
            </p>
          </section>

          <section id="partage">
            <h2>4. Partage des données</h2>
            <p>
              L’application ne partage vos données avec aucun tiers. Elle
              n’intègre aucun outil d’analyse d’audience, de publicité ou de
              suivi.
            </p>
            <p>
              Les sauvegardes que vous exportez depuis l’application restent
              des fichiers sous votre contrôle : elles ne sont envoyées nulle
              part automatiquement, et leur partage via la feuille de partage
              de l’appareil s’effectue uniquement vers les applications et les
              personnes que vous choisissez.
            </p>
            <p>
              <strong>Enfants :</strong> l’application n’est pas destinée aux
              enfants.
            </p>
            <p>
              <strong>Transferts internationaux :</strong> aucune donnée n’étant
              transmise à un serveur, aucun transfert international de données
              n’a lieu.
            </p>
            <p>
              <strong>Modifications :</strong> cette politique peut être mise à
              jour ; la date de dernière mise à jour indiquée en haut de page
              fait foi.
            </p>
            <p>
              <strong>Contact :</strong> pour toute question relative à vos
              données, écrivez-nous à{" "}
              <a href="mailto:nandry556@gmail.com">nandry556@gmail.com</a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="wrap">
        <div className="footer-links">
          <Link className="brand" href="/" aria-label="Kajio, retour à l’accueil">
            <Image src={logo} width={44} height={44} alt="" unoptimized />Kajio
          </Link>
          <nav aria-label="L’application Kajio">
            <strong>Application</strong>
            <Link href="/#accueil">Accueil</Link>
            <Link href="/#fonctionnalites">Fonctionnalités</Link>
            <Link href="/#telechargement">Télécharger pour Android</Link>
          </nav>
          <nav aria-label="Aide et contact">
            <strong>Aide et contact</strong>
            <Link href="/#faq">Questions fréquentes</Link>
            <Link href="/#contact">Contact et avis</Link>
            <Link href="/privacy">Politique de confidentialité</Link>
            <a href={whatsapp}>WhatsApp</a>
          </nav>
        </div>
        <div className="copyright">
          <span>© 2026 Kajio. Tous droits réservés.</span>
          <Link href="/privacy">Retour à la politique de confidentialité</Link>
          <Link href="/privacy">Politique de confidentialité</Link>
          <Link href="/#accueil">Retour en haut ↑</Link>
        </div>
      </footer>
    </div>
  );
}
