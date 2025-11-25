import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prewencja - Szkolenia BHP i Usługi P.poż | Bezpieczeństwo w Pracy",
  description: "Profesjonalne szkolenia BHP, usługi przeciwpożarowe i doradztwo w zakresie bezpieczeństwa pracy. Certyfikowani specjaliści, kompleksowa obsługa firm w całej Polsce.",
  keywords: "BHP, szkolenia BHP, p.poż, bezpieczeństwo pracy, szkolenia przeciwpożarowe, audyt BHP, instrukcja bezpieczeństwa pożarowego",
  authors: [{ name: "Prewencja" }],
  openGraph: {
    title: "Prewencja - Szkolenia BHP i Usługi P.poż",
    description: "Profesjonalne szkolenia BHP i usługi przeciwpożarowe dla firm",
    url: "https://prewencja.eu",
    siteName: "Prewencja",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
