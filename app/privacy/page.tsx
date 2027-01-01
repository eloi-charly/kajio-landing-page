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

const dataGroups = [
  {
    lead: "Données de compte (si vous vous inscrivez)",
    items: [
      "nom",
      "adresse électronique (e-mail)",
      "numéro de téléphone (facultatif)",
      "photo de profil (facultative)",
      "mot de passe, stocké haché et salé",
      "devise choisie",
      "préférence de notifications",
    ],
  },
  {
    lead: "Données de budget que vous saisissez",
    items: [
      "comptes",
      "catégories",
      "transactions (revenus et dépenses)",
      "objectifs d’épargne",
      "emprunts et leurs paiements",
      "défis Carême",
      "transferts entre comptes",
      "résumés mensuels",
    ],
  },
  {
    lead: "Données de licence",
    items: [
      "date de début et de fin de l’essai",
      "code d’activation de la version à vie (en cas d’activation)",
      "identifiant de l’appareil (généré localement pour lier l’activation Premium à cet appareil)",
    ],
  },
  {
    lead: "Données de session",
    items: ["identifiant de session conservé sur l’appareil"],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap" id="politique">
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header>
        <Link className="brand" href="/" aria-label="Kajio, retour à l’accueil">
          <Image src={logo} width={44} height={44} alt="" unoptimized />Kajio
        </Link>
        <nav aria-label="Navigation principale">
          <Link href="/">Accueil</Link>
          <Link href="/#fonctionnalites">Fonctionnalités</Link>
          <Link href="/#confidentialite">Confidentialité</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
      </header>
      <main id="contenu" className="block">
        <h1>Politique de confidentialité</h1>
        <p>Dernière mise à jour : {policyDate}</p>
        <p>
          Cette politique de confidentialité s’applique à l’application Kajio
          pour Android (« l’application ») et à ce site web. Elle décrit
          comment Kajio collecte, utilise et partage les données.
        </p>

        <h2>1. Données collectées</h2>
        <p>
          L’application ne transmet aucune donnée à un serveur. Elle traite
          uniquement les données suivantes, qui sont stockées sur votre
          appareil :
        </p>
        {dataGroups.map((group) => (
          <p key={group.lead}>
            <strong>{group.lead}</strong> : {group.items.join(", ")}.
          </p>
        ))}

        <h2>2. Comment les données sont utilisées</h2>
        <p>
          Elles servent à créer et gérer votre compte (inscription, connexion,
          modification de profil, changement de mot de passe), à enregistrer
          et afficher vos comptes, catégories, transactions, objectifs,
          emprunts, défis Carême et transferts, à calculer vos soldes,
          revenus, dépenses et résumés mensuels, à gérer l’essai gratuit de
          14 jours et l’activation par code, et à appliquer vos préférences
          (devise, notifications).
        </p>

        <h2>3. Stockage et durée de conservation</h2>
        <p>
          Les données sont stockées dans une base SQLite sur l’appareil.
          Elles ne sont pas synchronisées : elles restent sur le téléphone que
          vous utilisez. Elles sont conservées tant que l’application est
          installée ; elles sont supprimées à la suppression de votre compte
          (mot de passe requis) ou de l’appareil (désinstallation).
        </p>

        <h2>4. Partage des données</h2>
        <p>
          L’application ne partage vos données avec des tiers. Elle n’utilise
          pas d’outils d’analyse, de publicité ou de suivi. Les fichiers de
          sauvegarde, que vous pouvez exporter depuis l’application, restent
          sous votre contrôle : ils ne sont envoyés nulle part sans votre
          action.
        </p>

        <h2>5. Vos droits</h2>
        <p>
          Vous pouvez consulter et modifier vos données dans l’application.
          La suppression de votre compte, confirmée avec votre mot de passe
          actuel, supprime définitivement vos données. Désinstaller
          l’application supprime également les données.
        </p>
        <p>
          Ces traitements respectent les lois de protection des données
          applicables dans les juridictions où l’application est offerte.
        </p>

        <h2>6. Enfants</h2>
        <p>L’application n’est pas destinée aux enfants.</p>

        <h2>7. International</h2>
        <p>Aucune donnée n’est transmise hors du pays.</p>

        <h2>8. Modifications de la politique</h2>
        <p>
          La présente politique peut être mise à jour. La date de mise à
          jour indiquée ci-dessus correspond à la version la plus récente.
        </p>

        <h2>9. Contact</h2>
        <p>
          Pour toute question, écrivez-nous à{" "}
          <a href="mailto:nandry556@gmail.com">nandry556@gmail.com</a>.
        </p>
      </main>
      <footer>
        <div className="footer-links">
          <Link href="/">Accueil</Link>
          <Link href="/#fonctionnalites">Fonctionnalités</Link>
          <Link href="/#confidentialite">Confidentialité</Link>
          <Link href="/privacy">Politique de confidentialité</Link>
        </div>
        <div className="copyright">
          <span>© 2026 Kajio. Tous droits réservés.</span>
          <Link href="/">Retour en haut ↑</Link>
        </div>
      </footer>
    </div>
  );
}
