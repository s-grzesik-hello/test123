import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jan Kowalski - Wizytówka",
  description: "Web Developer & Designer - kontakt i portfolio.",
  authors: [{ name: "Jan Kowalski" }],
  openGraph: {
    title: "Jan Kowalski - Wizytówka",
    description: "Web Developer & Designer - kontakt i portfolio.",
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
