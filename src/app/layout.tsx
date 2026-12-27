import type { Metadata } from "next";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/identite";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { PageTransition } from "@/components/PageTransition";
import { Loader } from "@/components/Loader";
import { CommandPalette } from "@/components/CommandPalette";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const youngSerif = Young_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mouhamadou Diouf — AI Product Builder · Développeur web et IA · Dakar",
  description:
    "Mouhamadou Diouf, AI Product Builder à Dakar : je conçois et livre des produits web et IA — sites, applications, tableaux de bord, automatisations — pour entrepreneurs et PME. Créateur de Liggeyo Campus (Liggeyo Groupe).",
  openGraph: {
    title: "Mouhamadou Diouf — AI Product Builder · Développeur web et IA · Dakar",
    description:
      "Sites web, applications, tableaux de bord et automatisations IA conçus depuis Dakar.",
    url: SITE_URL,
    siteName: "Mouhamadou Diouf",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mouhamadou Diouf — AI Product Builder · Développeur web et IA · Dakar",
    description:
      "Sites web, applications, tableaux de bord et automatisations IA conçus depuis Dakar.",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="fr"
      className={`${instrument.variable} ${youngSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Loader />
        <SmoothScroll />
        <CustomCursor />
        <CommandPalette />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
