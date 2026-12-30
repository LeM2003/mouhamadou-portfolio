import type { Metadata } from "next";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/identite";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { PageTransition } from "@/components/PageTransition";
import { Loader } from "@/components/Loader";
import { CommandPalette } from "@/components/CommandPalette";
import { HorsVisite } from "@/components/HorsVisite";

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
  title: "Mouhamadou Diouf — Développeur web et IA · Dakar",
  description:
    "Mouhamadou Diouf (Diouf Builds), développeur web et IA à Dakar. Je pars d’un besoin réel et j’en fais une application. Créateur de Liggeyo Campus.",
  openGraph: {
    title: "Mouhamadou Diouf — Développeur web et IA · Dakar",
    description:
      "Vous avez un besoin. J’en fais une application.",
    url: SITE_URL,
    siteName: "Mouhamadou Diouf · Diouf Builds",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mouhamadou Diouf — Développeur web et IA · Dakar",
    description:
      "Vous avez un besoin. J’en fais une application.",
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
        <HorsVisite>
          <Loader />
          <SmoothScroll />
          <CustomCursor />
        </HorsVisite>
        <CommandPalette />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
