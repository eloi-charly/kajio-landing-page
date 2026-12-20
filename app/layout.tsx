import type { Metadata } from "next";
import "./globals.css";

const title = "Kajio — Le budget familial, clair et simple sur Android";
const description = "Revenus, dépenses, Mobile Money, épargne : Kajio clarifie le budget du foyer et vous aide à avancer vers vos projets. Données sur votre téléphone, essai gratuit de 14 jours.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Kajio" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
