import type { Metadata } from "next";
import "./globals.css";

const title = "Kajio – Application de gestion du budget familial sur Android";
const description = "Suivez vos dépenses en ariary, vos comptes Mobile Money et vos objectifs d’épargne avec Kajio. Vos données restent sur votre téléphone. Essai gratuit de 14 jours.";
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
