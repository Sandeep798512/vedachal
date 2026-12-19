import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Montserrat,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ClientProvidersShell } from "@/components/layout/ClientProvidersShell";
import { Footer } from "@/components/layout/Footer";
import { HeaderDock } from "@/components/layout/HeaderDock";
import { SplashGate } from "@/components/layout/SplashGate";
import { VedachalProvider } from "@/context/VedachalContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VEDACHAL™ — Premium Vegetarian Cuisine | Gwalior",
  description:
    "A culinary journey inspired by our roots. Pure vegetarian heritage dining, artisanal brass-cup coffee, and molecular craft mocktails in Gwalior.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${cinzel.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-black">
        <VedachalProvider>
          <ClientProvidersShell>
            <SplashGate />
            <HeaderDock />
            <main className="relative z-10 flex-1">{children}</main>
            <div className="relative z-10">
              <Footer />
            </div>
          </ClientProvidersShell>
        </VedachalProvider>
      </body>
    </html>
  );
}
